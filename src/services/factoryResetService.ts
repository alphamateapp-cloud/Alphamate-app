import {
  collection,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  setDoc,
  startAfter,
  writeBatch,
  type DocumentData,
  type Query,
  type QueryDocumentSnapshot,
  type QuerySnapshot,
} from 'firebase/firestore';
import { auth, db } from './firebase';
import { toLeaderboardStorageMonthKey } from './leaderboardService';

/**
 * STRICT SINGLE-OPERATOR MASTER ACCESS ALLOWLIST FOR "SET TO ZERO" FACTORY RESET.
 * ONLY `saifkhokhar657@gmail.com` (verified Firebase Auth account) is permitted to view
 * or execute the app-wide Set to Zero reset.
 * Enforced simultaneously in:
 *   1. Frontend UI navigation & module visibility (SuperAdminScreen.tsx + FactoryResetModule.tsx)
 *   2. Client-side execution preflight check (verifyFactoryResetMasterOperator())
 *   3. Firestore Security Rules (isFactoryResetMasterAdmin() in /firestore.rules)
 */
export const FACTORY_RESET_MASTER_EMAIL = 'saifkhokhar657@gmail.com';
export const FACTORY_RESET_CONFIRM_PHRASE = 'SET TO ZERO';

export interface FactoryResetProgress {
  phase:
    | 'verifying'
    | 'users'
    | 'badges'
    | 'leaderboards'
    | 'agencies'
    | 'audit_log'
    | 'completed';
  message: string;
  usersReset: number;
  badgeStatsReset: number;
  leaderboardsCleared: number;
  agenciesReset: number;
  percent: number;
}

export interface FactoryResetOptions {
  resetAgencyCoinStores?: boolean;
  reason?: string;
}

export interface FactoryResetResult {
  success: boolean;
  logId: string;
  executedAt: string;
  operatorEmail: string;
  usersReset: number;
  badgeStatsReset: number;
  leaderboardsCleared: number;
  agenciesReset: number;
  preservedFields: string[];
}

export interface FactoryResetLogEntry {
  id: string;
  operatorUid: string;
  operatorEmail: string;
  reason: string;
  usersReset: number;
  badgeStatsReset: number;
  leaderboardsCleared: number;
  agenciesReset: number;
  status: 'completed' | 'partial_error';
  createdAt: string;
  createdAtMs: number;
}

export function isFactoryResetMasterEmail(email?: string | null): boolean {
  return String(email || '').trim().toLowerCase() === FACTORY_RESET_MASTER_EMAIL;
}

export function isCurrentAuthFactoryResetMaster(fallbackEmail?: string | null): boolean {
  const fbUser = auth.currentUser;
  if (fbUser?.email) {
    return isFactoryResetMasterEmail(fbUser.email);
  }
  return isFactoryResetMasterEmail(fallbackEmail);
}

function assertMasterOperator(): { uid: string; email: string } {
  const user = auth.currentUser;
  if (!user || !user.email) {
    throw new Error('Authentication required. Please sign in with the authorized master account.');
  }
  const normalized = user.email.trim().toLowerCase();
  if (normalized !== FACTORY_RESET_MASTER_EMAIL) {
    throw new Error('Access denied. Set to Zero is strictly restricted to the authorized master admin.');
  }
  if (!user.emailVerified) {
    throw new Error('Verified email required to execute Set to Zero.');
  }
  return { uid: user.uid, email: normalized };
}

function getMonthKeyForOffset(monthOffset: number): string {
  const now = new Date();
  const target = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + monthOffset, 1));
  return `${target.getUTCFullYear()}-${String(target.getUTCMonth() + 1).padStart(2, '0')}`;
}

/**
 * Resets ALL users' wallets (gifting coins, earnings diamonds, held diamonds, store coins/items),
 * levels/XP, VIP, Super VIP, badges, badgeStats, active leaderboards, and (optionally) Coin Store
 * agency balances to ZERO while strictly preserving every user's profile identity (name, username,
 * uniqueId, email, avatar, bio, gender, DOB, follow graph, and authentication account).
 */
export async function executeAppSetToZero(
  options: FactoryResetOptions = {},
  onProgress?: (progress: FactoryResetProgress) => void
): Promise<FactoryResetResult> {
  const operator = assertMasterOperator();
  const resetAgencyCoinStores = options.resetAgencyCoinStores !== false;
  const nowIso = new Date().toISOString();
  const nowMs = Date.now();
  const reason = String(options.reason || 'Full Economy & Progression Reset to Zero').trim().slice(0, 300);

  let usersReset = 0;
  let badgeStatsReset = 0;
  let leaderboardsCleared = 0;
  let agenciesReset = 0;

  onProgress?.({
    phase: 'verifying',
    message: 'Verifying master administrator authorization...',
    usersReset: 0,
    badgeStatsReset: 0,
    leaderboardsCleared: 0,
    agenciesReset: 0,
    percent: 5,
  });

  // --------------------------------------------------------------------------
  // 1. Reset ALL Users (economic, progression, VIP, SVIP, store cosmetics & badges)
  //    Strictly PRESERVES: displayName, username, uniqueId, email, avatar, bio,
  //    coverImage, dob, gender, country, accountStatus, authProvider, agency metadata.
  // --------------------------------------------------------------------------
  const userIds: string[] = [];
  let lastUserDoc: QueryDocumentSnapshot<DocumentData> | null = null;
  const PAGE_SIZE = 200;

  while (true) {
    const usersQuery: Query<DocumentData> = lastUserDoc
      ? query(collection(db, 'users'), orderBy('__name__'), startAfter(lastUserDoc), limit(PAGE_SIZE))
      : query(collection(db, 'users'), orderBy('__name__'), limit(PAGE_SIZE));

    const snap: QuerySnapshot<DocumentData> = await getDocs(usersQuery);
    if (snap.empty) break;

    const batch = writeBatch(db);
    for (const userDoc of snap.docs) {
      userIds.push(userDoc.id);
      batch.set(
        userDoc.ref,
        {
          // Wallets & Store Balance -> ZERO
          coins: 0,
          diamonds: 0,
          heldDiamonds: 0,
          storeCoins: 0,
          earningsBalance: 0,
          // Level & XP -> ZERO
          level: 0,
          xp: 0,
          totalXp: 0,
          totalCoinsSpent: 0,
          nextLevelXp: 1000,
          wealthLevel: 0,
          charmLevel: 0,
          // VIP & Super VIP -> ZERO
          vipTier: 0,
          vipLevel: 0,
          svipTier: 0,
          svipLevel: 0,
          isVip: false,
          isSvip: false,
          vipExpiresAt: null,
          svipExpiresAt: null,
          // Store Cosmetics & Equipped Items -> CLEARED
          vipFrame: '',
          entranceAnimation: '',
          chatBubble: '',
          activeFrame: '',
          activeHonorTitle: '',
          ownedItems: [],
          ownedItemIds: [],
          // Badges -> CLEARED
          equippedBadgeIds: [],
          badges: [],
          // Timestamp
          updatedAt: nowIso,
          lastFactoryResetAt: nowIso,
        },
        { merge: true }
      );
    }

    await batch.commit();
    usersReset += snap.docs.length;
    lastUserDoc = snap.docs[snap.docs.length - 1];

    onProgress?.({
      phase: 'users',
      message: `Resetting user wallets, levels, VIP/SVIP & store items (${usersReset} accounts)...`,
      usersReset,
      badgeStatsReset,
      leaderboardsCleared,
      agenciesReset,
      percent: Math.min(48, 10 + Math.round((usersReset / Math.max(usersReset + 50, 100)) * 38)),
    });

    if (snap.docs.length < PAGE_SIZE) break;
  }

  // --------------------------------------------------------------------------
  // 2. Reset ALL User Badge Stats (`/users/{uid}/badgeStats/summary`)
  // --------------------------------------------------------------------------
  const BADGE_BATCH_SIZE = 200;
  for (let i = 0; i < userIds.length; i += BADGE_BATCH_SIZE) {
    const chunk = userIds.slice(i, i + BADGE_BATCH_SIZE);
    const batch = writeBatch(db);
    for (const uid of chunk) {
      const badgeStatsRef = doc(db, 'users', uid, 'badgeStats', 'summary');
      batch.set(
        badgeStatsRef,
        {
          uid,
          totalGiftCoinsSent: 0,
          totalGiftsSentCount: 0,
          totalGiftCoinsReceived: 0,
          totalDiamondsEarned: 0,
          totalActiveMinutes: 0,
          partyRoomMinutes: 0,
          liveStreamMinutes: 0,
          longestPartySessionMinutes: 0,
          bestLeaderboardRank: 0,
          checkInDaysCount: 0,
          maxDailyStreak: 0,
          postsCreatedCount: 0,
          equippedBadgeIds: [],
          earnedBadges: {},
          updatedAt: nowIso,
          updatedAtMs: nowMs,
        },
        { merge: false }
      );
    }
    await batch.commit();
    badgeStatsReset += chunk.length;

    onProgress?.({
      phase: 'badges',
      message: `Resetting user badge progress & unlocked badges (${badgeStatsReset}/${userIds.length})...`,
      usersReset,
      badgeStatsReset,
      leaderboardsCleared,
      agenciesReset,
      percent: Math.min(72, 50 + Math.round((badgeStatsReset / Math.max(1, userIds.length)) * 22)),
    });
  }

  // --------------------------------------------------------------------------
  // 3. Clear ALL Global Leaderboard Rankings (Hourly / Daily / Weekly / Monthly)
  //    Clears UTC current + previous 2 months AND resets active Party/Live gift totals
  // --------------------------------------------------------------------------
  const localNow = new Date();
  const localMonthKey = `${localNow.getFullYear()}-${String(localNow.getMonth() + 1).padStart(2, '0')}`;
  const baseMonthKeys = [
    getMonthKeyForOffset(0),
    getMonthKeyForOffset(-1),
    getMonthKeyForOffset(-2),
    localMonthKey,
  ];
  const monthKeysToClear = Array.from(
    new Set([
      ...baseMonthKeys,
      ...baseMonthKeys.map((k) => toLeaderboardStorageMonthKey(k)),
    ])
  );
  for (const monthKey of monthKeysToClear) {
    let lastLbDoc: QueryDocumentSnapshot<DocumentData> | null = null;
    while (true) {
      const lbCol = collection(db, 'leaderboardMonths', monthKey, 'entries');
      const lbQuery: Query<DocumentData> = lastLbDoc
        ? query(lbCol, orderBy('__name__'), startAfter(lastLbDoc), limit(250))
        : query(lbCol, orderBy('__name__'), limit(250));
      const snap: QuerySnapshot<DocumentData> = await getDocs(lbQuery);
      if (snap.empty) break;

      const batch = writeBatch(db);
      for (const entryDoc of snap.docs) {
        batch.delete(entryDoc.ref);
      }
      await batch.commit();
      leaderboardsCleared += snap.docs.length;
      lastLbDoc = snap.docs[snap.docs.length - 1];

      onProgress?.({
        phase: 'leaderboards',
        message: `Clearing global rankings (${leaderboardsCleared} entries cleared)...`,
        usersReset,
        badgeStatsReset,
        leaderboardsCleared,
        agenciesReset,
        percent: 82,
      });

      if (snap.docs.length < 250) break;
    }
  }

  // Also reset gift totals on active Party Rooms & Live Streams so room-level rankings start at 0
  try {
    const [partySnap, liveSnap] = await Promise.all([
      getDocs(query(collection(db, 'partyRooms'), limit(150))),
      getDocs(query(collection(db, 'liveStreams'), limit(150))),
    ]);
    if (!partySnap.empty) {
      const partyBatch = writeBatch(db);
      for (const pDoc of partySnap.docs) {
        const d = pDoc.data() as Record<string, any>;
        const zeroedSeats = Array.isArray(d.seats)
          ? d.seats.map((s: any) => ({ ...s, receivedCoins: 0 }))
          : undefined;
        partyBatch.set(
          pDoc.ref,
          {
            totalGiftCoins: 0,
            participantGiftCoins: {},
            ...(zeroedSeats ? { seats: zeroedSeats } : {}),
            updatedAt: nowIso,
          },
          { merge: true }
        );
      }
      await partyBatch.commit();
    }
    if (!liveSnap.empty) {
      const liveBatch = writeBatch(db);
      for (const lDoc of liveSnap.docs) {
        liveBatch.set(
          lDoc.ref,
          {
            totalGiftCoins: 0,
            updatedAt: nowIso,
          },
          { merge: true }
        );
      }
      await liveBatch.commit();
    }
  } catch (err) {
    console.warn('Active room/stream gift total reset warning:', err);
  }

  // --------------------------------------------------------------------------
  // 4. Optional: Reset Coin Seller / Store Agency Coin Balances to 0
  // --------------------------------------------------------------------------
  if (resetAgencyCoinStores) {
    let lastAgencyDoc: QueryDocumentSnapshot<DocumentData> | null = null;
    while (true) {
      const agencyQuery: Query<DocumentData> = lastAgencyDoc
        ? query(collection(db, 'agencies'), orderBy('__name__'), startAfter(lastAgencyDoc), limit(200))
        : query(collection(db, 'agencies'), orderBy('__name__'), limit(200));
      const snap: QuerySnapshot<DocumentData> = await getDocs(agencyQuery);
      if (snap.empty) break;

      const batch = writeBatch(db);
      for (const agencyDoc of snap.docs) {
        batch.set(
          agencyDoc.ref,
          {
            agencyBalance: 0,
            coinBalance: 0,
            coins: 0,
            coinStock: 0,
            stock: 0,
            updatedAt: nowIso,
          },
          { merge: true }
        );
      }
      await batch.commit();
      agenciesReset += snap.docs.length;
      lastAgencyDoc = snap.docs[snap.docs.length - 1];

      onProgress?.({
        phase: 'agencies',
        message: `Resetting coin store / agency stock balances (${agenciesReset} stores)...`,
        usersReset,
        badgeStatsReset,
        leaderboardsCleared,
        agenciesReset,
        percent: 92,
      });

      if (snap.docs.length < 200) break;
    }
  }

  // --------------------------------------------------------------------------
  // 5. Write Immutable Audit Log (`/factoryResetLogs/{logId}`)
  // --------------------------------------------------------------------------
  const logId = `reset_${nowMs}_${Math.random().toString(36).slice(2, 8)}`;
  onProgress?.({
    phase: 'audit_log',
    message: 'Recording factory reset audit trail...',
    usersReset,
    badgeStatsReset,
    leaderboardsCleared,
    agenciesReset,
    percent: 96,
  });

  await setDoc(doc(db, 'factoryResetLogs', logId), {
    id: logId,
    operatorUid: operator.uid,
    operatorEmail: operator.email,
    reason,
    usersReset,
    badgeStatsReset,
    leaderboardsCleared,
    agenciesReset,
    status: 'completed',
    createdAt: nowIso,
    createdAtMs: nowMs,
  });

  // Also clear local cached leaderboard/store caches for this device
  try {
    if (typeof localStorage !== 'undefined') {
      const keysToRemove: string[] = [];
      for (let i = 0; i < localStorage.length; i += 1) {
        const k = localStorage.key(i);
        if (k && (k.startsWith('alphamate_leaderboard_') || k.startsWith('alphamate_badge_'))) {
          keysToRemove.push(k);
        }
      }
      keysToRemove.forEach((k) => localStorage.removeItem(k));
    }
  } catch {
    // ignore storage cleanup errors
  }

  onProgress?.({
    phase: 'completed',
    message: `Set to Zero completed successfully across ${usersReset} user accounts.`,
    usersReset,
    badgeStatsReset,
    leaderboardsCleared,
    agenciesReset,
    percent: 100,
  });

  return {
    success: true,
    logId,
    executedAt: nowIso,
    operatorEmail: operator.email,
    usersReset,
    badgeStatsReset,
    leaderboardsCleared,
    agenciesReset,
    preservedFields: [
      'Display Name',
      'Username & Unique ID',
      'Bio & Profile Details',
      'Avatar & Cover Image',
      'Email & Login Credentials',
      'Follow Graph & Account Status',
    ],
  };
}

export async function fetchFactoryResetLogs(maxLogs = 15): Promise<FactoryResetLogEntry[]> {
  assertMasterOperator();
  const q = query(
    collection(db, 'factoryResetLogs'),
    orderBy('createdAtMs', 'desc'),
    limit(Math.max(1, Math.min(50, maxLogs)))
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => {
    const data = d.data() as Record<string, any>;
    return {
      id: String(data.id || d.id),
      operatorUid: String(data.operatorUid || ''),
      operatorEmail: String(data.operatorEmail || ''),
      reason: String(data.reason || ''),
      usersReset: Math.max(0, Number(data.usersReset || 0)),
      badgeStatsReset: Math.max(0, Number(data.badgeStatsReset || 0)),
      leaderboardsCleared: Math.max(0, Number(data.leaderboardsCleared || 0)),
      agenciesReset: Math.max(0, Number(data.agenciesReset || 0)),
      status: data.status === 'partial_error' ? 'partial_error' : 'completed',
      createdAt: String(data.createdAt || ''),
      createdAtMs: Math.max(0, Number(data.createdAtMs || 0)),
    };
  });
}
