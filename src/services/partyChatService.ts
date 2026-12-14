import {
  auth,
  db,
  handleBackgroundWriteError,
  handleSnapshotListenerError,
  isFirestoreQuotaExceeded,
  isFirestoreQuotaExceededError,
  notifyFirestoreQuotaExceeded,
  OperationType,
} from './firebase';
import { sanitizeAvatarString } from '../utils/imageCompressor';
import { addDoc, collection, deleteDoc, doc, getDocs, limit, onSnapshot, orderBy, query, serverTimestamp, setDoc, where, writeBatch } from 'firebase/firestore';

import type { PartyChatReplyTo } from '../types';

export type PartyRoomMessage = {
  id: string;
  sender: { id: string; displayName: string; avatar: string; vipTier?: number; level?: number; isHost?: boolean };
  text: string;
  type: 'room' | 'host' | 'gift' | 'system';
  giftId?: string;
  giftName?: string;
  giftIcon?: string;
  giftCoins?: number;
  quantity?: number;
  recipientId?: string;
  recipientName?: string;
  replyTo?: PartyChatReplyTo;
  createdAt?: any;
};

const VALID_MSG_ID_RE = /^[a-zA-Z0-9_-]{1,128}$/;
const VALID_MSG_TYPES = new Set(['room', 'host', 'gift', 'system']);

function sanitizeObject<T extends Record<string, any>>(input: T): T {
  const result: Record<string, any> = {};
  for (const [key, val] of Object.entries(input)) {
    if (val === undefined) continue;
    if (val !== null && typeof val === 'object' && Object.getPrototypeOf(val) === Object.prototype) {
      result[key] = sanitizeObject(val);
    } else {
      result[key] = val;
    }
  }
  return result as T;
}

function getMessagesCollectionRef(roomId: string, sessionId?: string) {
  const cleanSession = typeof sessionId === 'string' && VALID_MSG_ID_RE.test(sessionId.trim()) ? sessionId.trim() : '';
  if (cleanSession) {
    return {
      colRef: collection(db, 'partyRooms', roomId, 'sessions', cleanSession, 'messages'),
      path: `partyRooms/${roomId}/sessions/${cleanSession}/messages`,
    };
  }
  return {
    colRef: collection(db, 'partyRooms', roomId, 'messages'),
    path: `partyRooms/${roomId}/messages`,
  };
}

export function subscribeToPartyRoomMessages(
  roomId: string,
  callback: (messages: PartyRoomMessage[]) => void,
  onError?: (error: Error) => void,
  sessionId?: string
) {
  if (!roomId) {
    callback([]);
    return () => {};
  }
  const { colRef, path } = getMessagesCollectionRef(roomId, sessionId);
  const messagesQuery = query(colRef, orderBy('createdAt', 'asc'), limit(150));

  let disposed = false;
  let activeUnsub: (() => void) | null = null;
  let retriedAfterTokenRefresh = false;

  const attachListener = () => {
    if (disposed) return;
    activeUnsub = onSnapshot(
      messagesQuery,
      (snapshot) => {
        if (disposed) return;
        callback(snapshot.docs.map((item) => ({ id: item.id, ...(item.data() as Omit<PartyRoomMessage, 'id'>) })));
      },
      (error) => {
        if (disposed) return;
        if (isFirestoreQuotaExceededError(error)) {
          notifyFirestoreQuotaExceeded();
          return;
        }
        if ((error as any)?.code === 'permission-denied') {
          const currentUser = auth.currentUser;
          if (!currentUser) {
            console.warn(`Party chat listener detached while unauthenticated (${path}).`);
            return;
          }
          if (!retriedAfterTokenRefresh) {
            retriedAfterTokenRefresh = true;
            currentUser
              .getIdToken(true)
              .then(() => {
                if (!disposed) {
                  activeUnsub?.();
                  attachListener();
                }
              })
              .catch(() => {
                if (!disposed) {
                  handleSnapshotListenerError(error, OperationType.LIST, path);
                }
              });
            return;
          }
          handleSnapshotListenerError(error, OperationType.LIST, path);
          return;
        }
        onError?.(error);
      }
    );
  };

  attachListener();

  return () => {
    disposed = true;
    activeUnsub?.();
    activeUnsub = null;
  };
}

export async function sendPartyRoomMessage(
  roomId: string,
  message: Omit<PartyRoomMessage, 'id' | 'createdAt'> & { id?: string },
  sessionId?: string
) {
  const uid = auth.currentUser?.uid;
  if (!roomId || !uid || isFirestoreQuotaExceeded()) return;

  const { colRef, path } = getMessagesCollectionRef(roomId, sessionId);
  const { id: customId } = message;
  const rawAvatar = sanitizeAvatarString(message.sender?.avatar || auth.currentUser?.photoURL || undefined);
  const safeAvatar =
    rawAvatar.length <= 65000
      ? rawAvatar
      : 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80';
  const safeType = VALID_MSG_TYPES.has(message.type) ? message.type : 'room';

  const senderPayload = sanitizeObject({
    id: uid,
    displayName:
      String(message.sender?.displayName || auth.currentUser?.displayName || 'Alpha Mate User')
        .trim()
        .slice(0, 100) || 'Alpha Mate User',
    avatar: safeAvatar,
    vipTier: typeof message.sender?.vipTier === 'number' ? message.sender.vipTier : undefined,
    level: typeof message.sender?.level === 'number' ? message.sender.level : undefined,
    isHost: typeof message.sender?.isHost === 'boolean' ? message.sender.isHost : undefined,
  });

  const basePayload = sanitizeObject({
    senderId: uid,
    sender: senderPayload,
    text: String(message.text || '').slice(0, 1500),
    type: safeType,
    giftId: typeof message.giftId === 'string' && message.giftId.trim() ? message.giftId.trim().slice(0, 64) : undefined,
    giftName: typeof message.giftName === 'string' && message.giftName.trim() ? message.giftName.trim().slice(0, 128) : undefined,
    giftIcon: typeof message.giftIcon === 'string' && message.giftIcon.trim() ? message.giftIcon.trim().slice(0, 512) : undefined,
    giftCoins:
      typeof message.giftCoins === 'number' && Number.isFinite(message.giftCoins)
        ? Math.max(0, Math.min(50000000, Math.floor(message.giftCoins)))
        : undefined,
    quantity:
      typeof message.quantity === 'number' && Number.isFinite(message.quantity)
        ? Math.max(1, Math.min(9999, Math.floor(message.quantity)))
        : undefined,
    recipientId:
      typeof message.recipientId === 'string' && message.recipientId.trim()
        ? message.recipientId.trim().slice(0, 128)
        : undefined,
    recipientName:
      typeof message.recipientName === 'string' && message.recipientName.trim()
        ? message.recipientName.trim().slice(0, 128)
        : undefined,
    replyTo:
      message.replyTo &&
      typeof message.replyTo === 'object' &&
      typeof message.replyTo.messageId === 'string' &&
      message.replyTo.messageId.trim()
        ? sanitizeObject({
            messageId: message.replyTo.messageId.trim().slice(0, 128),
            senderId:
              typeof message.replyTo.senderId === 'string' && message.replyTo.senderId.trim()
                ? message.replyTo.senderId.trim().slice(0, 128)
                : undefined,
            senderName:
              String(message.replyTo.senderName || 'User')
                .trim()
                .slice(0, 100) || 'User',
            text: String(message.replyTo.text || '').slice(0, 300),
            type:
              message.replyTo.type && VALID_MSG_TYPES.has(message.replyTo.type)
                ? message.replyTo.type
                : 'room',
          })
        : undefined,
  });

  const payload = {
    ...basePayload,
    createdAt: serverTimestamp(),
  };

  const hasCustomId = Boolean(customId && VALID_MSG_ID_RE.test(customId));
  const docPath = hasCustomId ? `${path}/${customId}` : path;

  try {
    if (hasCustomId && customId) {
      await setDoc(doc(colRef, customId), payload);
    } else {
      await addDoc(colRef, payload);
    }
  } catch (error: any) {
    if (error?.code === 'not-found') return;
    handleBackgroundWriteError(error, OperationType.CREATE, docPath);
  }
}


/**
 * Permanently clears the current party-session comment history for everyone in the room.
 * Caller must be the host or an authorized moderator; Firestore rules must enforce the same role check.
 * Gift/system records are retained to avoid deleting gift accounting/animation history.
 */
export async function clearPartyRoomCommentHistory(roomId: string, sessionId?: string): Promise<void> {
  const currentUid = auth.currentUser?.uid;
  if (!currentUid) throw new Error('Please sign in to manage room comments.');
  if (!roomId) throw new Error('Party room not found.');

  const roomRef = doc(db, 'partyRooms', roomId);
  const roomSnap = await import('firebase/firestore').then(({ getDoc }) => getDoc(roomRef));
  if (!roomSnap.exists()) throw new Error('Party room is no longer available.');
  const room = roomSnap.data() as any;
  const isHost = room.host?.id === currentUid || room.hostId === currentUid || room.ownerId === currentUid;
  const isModerator = Array.isArray(room.moderatorIds) && room.moderatorIds.includes(currentUid);
  const currentEmail = auth.currentUser?.email?.toLowerCase() || '';
  const isOfficialAdmin =
    (currentEmail === 'alphamateapp@gmail.com' || currentEmail === 'faiziromeo102@gmail.com') &&
    auth.currentUser?.emailVerified === true;
  if (!isHost && !isModerator && !isOfficialAdmin) {
    throw new Error('Only the host or an authorized moderator can clear comments.');
  }

  const { colRef } = getMessagesCollectionRef(roomId, sessionId);
  // Drain the entire live session in pages. A single limit(450) silently left older
  // comments behind in busy rooms, making "Clear Chat" look incomplete to viewers.
  while (true) {
    const snapshot = await getDocs(query(colRef, where('type', 'in', ['room', 'host']), limit(450)));
    if (snapshot.empty) break;
    const batch = writeBatch(db);
    snapshot.docs.forEach((item) => batch.delete(item.ref));
    await batch.commit();
  }
}
