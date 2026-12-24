import {
  collection,
  doc,
  limit,
  onSnapshot,
  orderBy,
  query,
  runTransaction,
} from 'firebase/firestore';
import { auth, db, handleSnapshotListenerError, OperationType } from './firebase';
import { calculateGiftProgression } from '../data/levelData';
import { sanitizeStoredAvatarUrl } from '../utils/imageHd';

export interface PartyGiftBoxClaim {
  userId: string;
  displayName: string;
  avatar?: string;
  amount: number;
  claimedAtMs: number;
}

export interface PartyGiftBox {
  id: string;
  roomId: string;
  creatorId: string;
  creatorName: string;
  creatorAvatar?: string;
  totalCoins: number;
  remainingCoins: number;
  maxWinners: number;
  claimedCount: number;
  claimedByUids: string[];
  claims: PartyGiftBoxClaim[];
  message?: string;
  status: 'active' | 'finished';
  createdAtMs: number;
  expiresAtMs: number;
}

/**
 * Create a real-time coin-funded Gift Box inside a Party Room.
 * Atomically deducts coins from creator's wallet AND advances their Gifting Level & VIP!
 */
export async function createPartyGiftBoxFirestore(params: {
  roomId: string;
  creatorName: string;
  creatorAvatar?: string;
  totalCoins: number;
  maxWinners: number;
  durationSec?: number;
  message?: string;
}): Promise<{
  box: PartyGiftBox;
  senderNextCoins: number;
  senderNextLevel: number;
  senderNextVipTier: number;
  senderNextTotalCoinsSpent: number;
}> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Please sign in to drop a Gift Box.');

  const safeCoins = Math.max(50, Math.round(Number(params.totalCoins) || 0));
  const safeWinners = Math.min(25, Math.max(2, Math.round(Number(params.maxWinners) || 5)));
  const durationSec = Math.min(180, Math.max(15, Math.round(Number(params.durationSec) || 60)));
  const nowMs = Date.now();
  const boxId = `gbox_${nowMs}_${Math.random().toString(36).slice(2, 7)}`;

  const userRef = doc(db, 'users', uid);
  const boxRef = doc(db, 'partyRooms', params.roomId, 'giftBoxes', boxId);

  let senderNextCoins = 0;
  let senderNextLevel = 0;
  let senderNextVipTier = 0;
  let senderNextTotalCoinsSpent = 0;

  const box: PartyGiftBox = {
    id: boxId,
    roomId: params.roomId,
    creatorId: uid,
    creatorName: String(params.creatorName || 'Alpha Host').slice(0, 64),
    creatorAvatar: sanitizeStoredAvatarUrl(params.creatorAvatar || '', 60000, ''),
    totalCoins: safeCoins,
    remainingCoins: safeCoins,
    maxWinners: safeWinners,
    claimedCount: 0,
    claimedByUids: [],
    claims: [],
    message: String(params.message || 'Tap fast to win lucky coins! 🎁').slice(0, 120),
    status: 'active',
    createdAtMs: nowMs,
    expiresAtMs: nowMs + durationSec * 1000,
  };

  await runTransaction(db, async (tx) => {
    const userSnap = await tx.get(userRef);
    const uData = (userSnap.exists() ? userSnap.data() : {}) as Record<string, any>;
    const currentCoins = Number(uData.coins || 0);
    if (currentCoins < safeCoins) {
      throw new Error(`Insufficient coins (${currentCoins.toLocaleString()} available).`);
    }

    senderNextCoins = currentCoins - safeCoins;
    const prevSpent = Math.max(0, Number(uData.totalCoinsSpent ?? uData.xp ?? 0));
    const prevLevel = Math.max(0, Number(uData.level ?? 0));
    const prevVipTier = Math.max(0, Number(uData.vipTier ?? 0));
    const prog = calculateGiftProgression({
      currentTotalCoinsSpent: prevSpent,
      currentXp: Number(uData.xp ?? prevSpent),
      currentLevel: prevLevel,
      currentVipTier: prevVipTier,
      coinsAdded: safeCoins,
    });
    senderNextTotalCoinsSpent = prog.nextTotalCoinsSpent;
    senderNextLevel = prog.nextLevel;
    senderNextVipTier = prog.nextVipTier;

    if (userSnap.exists()) {
      tx.update(userRef, {
        coins: senderNextCoins,
        totalCoinsSpent: prog.nextTotalCoinsSpent,
        xp: prog.nextXp,
        level: prog.nextLevel,
        vipTier: prog.nextVipTier,
        nextLevelXp: prog.nextLevelXp,
        updatedAt: new Date(nowMs).toISOString(),
      });
    }

    tx.set(boxRef, box);
  });

  return {
    box,
    senderNextCoins,
    senderNextLevel,
    senderNextVipTier,
    senderNextTotalCoinsSpent,
  };
}

/**
 * Atomically claim a random coin share from an active Party Room Gift Box
 * and credit the claimed coins directly into the claimant's Firestore wallet.
 */
export async function claimPartyGiftBoxFirestore(params: {
  roomId: string;
  boxId: string;
  claimerName: string;
  claimerAvatar?: string;
}): Promise<{ wonCoins: number; nextBalance: number }> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Please sign in to claim Gift Box coins.');

  const boxRef = doc(db, 'partyRooms', params.roomId, 'giftBoxes', params.boxId);
  const userRef = doc(db, 'users', uid);

  let wonCoins = 0;
  let nextBalance = 0;

  await runTransaction(db, async (tx) => {
    const [boxSnap, userSnap] = await Promise.all([tx.get(boxRef), tx.get(userRef)]);
    if (!boxSnap.exists()) {
      throw new Error('This Gift Box is no longer available.');
    }
    const data = boxSnap.data() as PartyGiftBox;
    const nowMs = Date.now();
    const claimedUids = Array.isArray(data.claimedByUids) ? data.claimedByUids : [];
    const existingClaims = Array.isArray(data.claims) ? data.claims : [];

    if (claimedUids.includes(uid)) {
      throw new Error('You already claimed coins from this Gift Box!');
    }
    if (
      data.status !== 'active' ||
      data.remainingCoins <= 0 ||
      data.claimedCount >= data.maxWinners ||
      nowMs > data.expiresAtMs
    ) {
      throw new Error('All coins from this Gift Box have already been claimed!');
    }

    const slotsLeft = Math.max(1, data.maxWinners - data.claimedCount);
    if (slotsLeft === 1) {
      wonCoins = data.remainingCoins;
    } else {
      const avg = data.remainingCoins / slotsLeft;
      const minShare = Math.max(1, Math.floor(avg * 0.4));
      const maxShare = Math.max(
        minShare,
        Math.min(data.remainingCoins - (slotsLeft - 1), Math.ceil(avg * 1.6))
      );
      wonCoins = minShare + Math.floor(Math.random() * (maxShare - minShare + 1));
    }

    const nextRemaining = Math.max(0, data.remainingCoins - wonCoins);
    const nextClaimedCount = data.claimedCount + 1;
    const nextStatus: 'active' | 'finished' =
      nextRemaining <= 0 || nextClaimedCount >= data.maxWinners ? 'finished' : 'active';

    const newClaim: PartyGiftBoxClaim = {
      userId: uid,
      displayName: String(params.claimerName || 'Alpha User').slice(0, 64),
      avatar: sanitizeStoredAvatarUrl(params.claimerAvatar || '', 60000, ''),
      amount: wonCoins,
      claimedAtMs: nowMs,
    };

    tx.update(boxRef, {
      remainingCoins: nextRemaining,
      claimedCount: nextClaimedCount,
      claimedByUids: [...claimedUids, uid],
      claims: [...existingClaims, newClaim].slice(-25),
      status: nextStatus,
    });

    const uData = (userSnap.exists() ? userSnap.data() : {}) as Record<string, any>;
    nextBalance = Number(uData.coins || 0) + wonCoins;
    if (userSnap.exists()) {
      tx.update(userRef, {
        coins: nextBalance,
        updatedAt: new Date(nowMs).toISOString(),
      });
    }
  });

  return { wonCoins, nextBalance };
}

export function subscribeToPartyGiftBoxes(
  roomId: string,
  onUpdate: (boxes: PartyGiftBox[]) => void
): () => void {
  if (!roomId || !auth.currentUser?.uid) {
    onUpdate([]);
    return () => {};
  }
  const path = `partyRooms/${roomId}/giftBoxes`;
  const q = query(
    collection(db, 'partyRooms', roomId, 'giftBoxes'),
    orderBy('createdAtMs', 'desc'),
    limit(10)
  );
  return onSnapshot(
    q,
    (snap) => {
      const list = snap.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<PartyGiftBox, 'id'>),
      }));
      onUpdate(list);
    },
    (err) => {
      handleSnapshotListenerError(err, OperationType.LIST, path);
    }
  );
}
