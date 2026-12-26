import { initializeApp, getApps, getApp, deleteApp } from 'firebase/app';
import { Capacitor, registerPlugin } from '@capacitor/core';
import { FirebaseAuthentication } from '@capacitor-firebase/authentication';
import {
  getAuth,
  initializeAuth,
  indexedDBLocalPersistence,
  browserLocalPersistence,
  signInWithCredential,
  signInWithCustomToken,
  GoogleAuthProvider,
  EmailAuthProvider,
  linkWithCredential,
  updatePassword,
  updateCurrentUser,
  signInWithPopup,
  signInWithRedirect,
  getRedirectResult,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendEmailVerification,
  sendPasswordResetEmail,
  reload,
  signOut,
  onAuthStateChanged,
  onIdTokenChanged,
  User as FirebaseUser,
} from 'firebase/auth';
import { getFunctions } from 'firebase/functions';
import {
  getFirestore,
  initializeFirestore,
  memoryLocalCache,
  persistentLocalCache,
  persistentMultipleTabManager,
  persistentSingleTabManager,
  doc,
  getDoc,
  getDocFromCache,
  getDocFromServer,
  setDoc,
  updateDoc,
  collection,
  onSnapshot,
  query,
  where,
  orderBy,
  limit,
  runTransaction,
  addDoc,
  deleteDoc,
  serverTimestamp,
  writeBatch,
  getDocs,
  increment,
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';
import { sanitizeAvatarString } from '../utils/imageCompressor';
import { DEFAULT_AVATAR_URL, sanitizeStoredAvatarUrl } from '../utils/imageHd';
import {
  normalizeNotificationDocument,
  stripAdminProtectedUserFields,
} from './adminModerationService';
import {
  buildIdempotentTxId,
  buildSynchronizedAgencyBalanceUpdate,
  calculateSixtyFortyGiftSplit,
  resolveCanonicalAgencyBalance,
  validateAgencyTransfer,
} from './financialLedgerService';
import { calculateGiftProgression } from '../data/levelData';

interface NativeGoogleAuthPluginContract {
  signIn(options: {
    serverClientId?: string;
    forceAccountPicker?: boolean;
    useCredentialManager?: boolean;
  }): Promise<{
    idToken?: string;
    email?: string | null;
    displayName?: string | null;
    photoUrl?: string | null;
  }>;
  signOut(): Promise<void>;
}

const NativeGoogleAuth = registerPlugin<NativeGoogleAuthPluginContract>('NativeGoogleAuth');

// Initialize Firebase App
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

export const FIRESTORE_PROJECT_ID = firebaseConfig.projectId;
export const FIRESTORE_DATABASE_ID = firebaseConfig.firestoreDatabaseId;

// CRITICAL: The app will break without passing firestoreDatabaseId
function isEmbeddedIframeContext(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.self !== window.top;
  } catch {
    return true;
  }
}

function createFirestoreInstance() {
  // Force WebChannel long-polling with a 10s idle rotation window in browser/iframe/WebView
  // contexts. Auto-detection tries streaming XHR first and waits ~10s+ to detect buffering
  // proxies (AI Studio preview iframe, VPNs, mobile ISP NATs), which races and triggers
  // Firestore's hardcoded 10s OnlineStateTracker offline error. Long-polling closes each
  // response immediately after data arrives (~200ms handshake) and avoids proxy stalls.
  const isBrowser = typeof window !== 'undefined';
  const isIframe = isEmbeddedIframeContext();
  const baseSettings = {
    ...(isBrowser
      ? {
          experimentalForceLongPolling: true,
          experimentalLongPollingOptions: {
            timeoutSeconds: 10,
          },
        }
      : {}),
    ignoreUndefinedProperties: true,
  };

  const canUseIndexedDb =
    !isIframe &&
    isBrowser &&
    typeof window.indexedDB !== 'undefined';

  if (canUseIndexedDb) {
    try {
      const isNativeApp = Capacitor.isNativePlatform();
      return initializeFirestore(
        app,
        {
          ...baseSettings,
          localCache: persistentLocalCache({
            cacheSizeBytes: 50 * 1024 * 1024, // 50 MB bounded offline disk cache
            tabManager: isNativeApp
              ? persistentSingleTabManager({})
              : persistentMultipleTabManager(),
          }),
        },
        firebaseConfig.firestoreDatabaseId
      );
    } catch {
      // Fall through to memory cache if IndexedDB is restricted
    }
  }

  try {
    return initializeFirestore(
      app,
      {
        ...baseSettings,
        localCache: memoryLocalCache(),
      },
      firebaseConfig.firestoreDatabaseId
    );
  } catch {
    return getFirestore(app, firebaseConfig.firestoreDatabaseId);
  }
}

// Use durable IndexedDB persistence in Capacitor Android so the Firebase JS SDK
// keeps the same session after native Google Sign-In returns an ID token.
// Initialize Auth BEFORE Firestore so `auth-internal` is registered on `app`
// before `initializeFirestore` binds its auth credentials provider.
function createFirebaseAuth() {
  if (Capacitor.isNativePlatform()) {
    try {
      return initializeAuth(app, {
        persistence: [indexedDBLocalPersistence, browserLocalPersistence],
      });
    } catch (error) {
      // Another module may already have initialized Auth.
      console.warn('Firebase Auth already initialized; using existing instance.', error);
      return getAuth(app);
    }
  }
  return getAuth(app);
}
export const auth = createFirebaseAuth();
export const db = createFirestoreInstance();
export const functions = getFunctions(app, 'us-central1');

export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({
  prompt: 'select_account',
});

// =========================================================================
// ERROR HANDLER CONFORMING TO FirestoreErrorInfo
// =========================================================================
async function withFirestoreTimeout<T>(promise: Promise<T>, timeoutMs: number = 9000, label: string = 'Firestore operation'): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeoutPromise = new Promise<never>((_, reject) => {
    timer = setTimeout(() => {
      reject(new Error(`${label} timed out after ${Math.round(timeoutMs / 1000)}s. Please check your internet connection.`));
    }, timeoutMs);
  });
  try {
    return await Promise.race([promise, timeoutPromise]);
  } finally {
    if (timer) clearTimeout(timer);
  }
}

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function isFirestoreQuotaExceededError(error: unknown): boolean {
  if (!error) return false;
  const code = String((error as any)?.code || '').toLowerCase();
  const message = String(error instanceof Error ? error.message : error).toLowerCase();
  return (
    code === 'resource-exhausted' ||
    code === 'firestore/resource-exhausted' ||
    message.includes('quota exceeded') ||
    message.includes('resource-exhausted') ||
    message.includes('resource exhausted')
  );
}

export function isAuthNetworkError(error: unknown): boolean {
  if (!error) return false;
  const code = String((error as any)?.code || '').toLowerCase();
  const message = String(error instanceof Error ? error.message : error).toLowerCase();
  return (
    code === 'auth/network-request-failed' ||
    message.includes('auth/network-request-failed') ||
    message.includes('fetching auth token failed') ||
    message.includes('network-request-failed') ||
    message.includes('failed to fetch') ||
    message.includes('load failed') ||
    message.includes('networkerror')
  );
}

export function isTransientFirestoreNetworkError(error: unknown): boolean {
  if (!error) return false;
  if (isAuthNetworkError(error)) return true;
  const code = String((error as any)?.code || '').toLowerCase();
  const message = String(error instanceof Error ? error.message : error).toLowerCase();
  return (
    code === 'unavailable' ||
    code === 'deadline-exceeded' ||
    code === 'aborted' ||
    code === 'cancelled' ||
    message.includes('timed out') ||
    message.includes('deadline-exceeded') ||
    message.includes('the client is offline') ||
    message.includes('could not reach cloud firestore backend') ||
    message.includes('unavailable') ||
    message.includes('network error') ||
    message.includes('failed to get document because the client is offline') ||
    message.includes('target id already exists')
  );
}

const inflightAuthTokenRefreshes = new Map<string, Promise<string | null>>();
const lastValidAuthTokenAtByUid = new Map<string, number>();

/**
 * Deduplicated, retry-safe Firebase Auth ID token readiness helper.
 * Prevents multiple startup listeners (testConnection, AppContext, giftCatalog, rtcEngineManager)
 * from simultaneously hitting Firestore while an expired token is failing with
 * `auth/network-request-failed`.
 */
export async function ensureFreshFirebaseAuthToken(
  user: FirebaseUser | null | undefined,
  options?: { forceRefresh?: boolean; maxAttempts?: number }
): Promise<string | null> {
  if (!user) return null;
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    return null;
  }

  const uid = user.uid;
  const forceRefresh = Boolean(options?.forceRefresh);
  const maxAttempts = Math.max(1, Math.min(4, options?.maxAttempts ?? 3));

  if (!forceRefresh) {
    const inflight = inflightAuthTokenRefreshes.get(uid);
    if (inflight) return inflight;
  }

  const task = (async (): Promise<string | null> => {
    for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
      if (typeof navigator !== 'undefined' && navigator.onLine === false) {
        return null;
      }
      try {
        const token = await withFirestoreTimeout(
          user.getIdToken(forceRefresh && attempt === 1),
          8000,
          'Firebase Auth token check'
        );
        if (token) {
          lastValidAuthTokenAtByUid.set(uid, Date.now());
          return token;
        }
        return null;
      } catch (err) {
        const retryable = isAuthNetworkError(err) || isTransientFirestoreNetworkError(err);
        if (!retryable || attempt >= maxAttempts) {
          if (retryable) {
            console.warn(
              `[FirebaseAuth] Transient token refresh network delay for ${uid} (attempt ${attempt}/${maxAttempts}); deferring Firestore sync until network recovers.`
            );
          }
          return null;
        }
        const delayMs = attempt === 1 ? 650 : 1500;
        await new Promise((resolve) => setTimeout(resolve, delayMs));
      }
    }
    return null;
  })().finally(() => {
    if (inflightAuthTokenRefreshes.get(uid) === task) {
      inflightAuthTokenRefreshes.delete(uid);
    }
  });

  if (!forceRefresh) {
    inflightAuthTokenRefreshes.set(uid, task);
  }
  return task;
}

export function hasRecentValidAuthToken(uid: string | null | undefined): boolean {
  if (!uid) return false;
  const ts = lastValidAuthTokenAtByUid.get(uid) || 0;
  return ts > 0 && Date.now() - ts < 45 * 60 * 1000;
}

/**
 * Detects Firestore optimistic-concurrency / transaction contention errors
 * (e.g. Enterprise Edition "the stored version does not match the required base version"
 * or "aborted" when concurrent writers update the same partyRooms/{roomId} doc).
 */
export function isFirestoreContentionError(error: unknown): boolean {
  const code = String((error as any)?.code || '').toLowerCase();
  const message = String((error as any)?.message || error || '').toLowerCase();
  if (
    message.includes('stored version does not match') ||
    message.includes('required base version') ||
    message.includes('too much contention') ||
    message.includes('transaction lock timeout') ||
    message.includes('contention on these documents')
  ) {
    return true;
  }
  return (
    code === 'aborted' ||
    code === 'firestore/aborted' ||
    ((code === 'failed-precondition' || code === 'firestore/failed-precondition') &&
      (message.includes('version') || message.includes('base') || message.includes('contention')))
  );
}

const serializedTxQueue = new Map<string, Promise<unknown>>();
const activeSerializedTxCount = new Map<string, number>();

/**
 * Serializes concurrent Firestore transactions targeting the same document key on this client
 * and automatically retries with jittered backoff on Firestore Enterprise Edition optimistic
 * concurrency errors ("the stored version does not match the required base version" / aborted).
 */
export async function runSerializedTransactionWithRetry<T>(
  queueKey: string,
  txFn: (transaction: Parameters<Parameters<typeof runTransaction>[1]>[0]) => Promise<T>,
  maxAttempts = 10
): Promise<T> {
  const prev = serializedTxQueue.get(queueKey) || Promise.resolve();
  let releaseQueue!: () => void;
  const currentGate = new Promise<void>((resolve) => {
    releaseQueue = resolve;
  });
  const chained = prev.catch(() => {}).then(() => currentGate);
  serializedTxQueue.set(queueKey, chained);

  await prev.catch(() => {});
  activeSerializedTxCount.set(queueKey, (activeSerializedTxCount.get(queueKey) || 0) + 1);
  try {
    let lastError: unknown;
    for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
      try {
        return await runTransaction(db, txFn);
      } catch (err) {
        lastError = err;
        const retryable =
          isFirestoreContentionError(err) || isTransientFirestoreNetworkError(err);
        if (!retryable || attempt >= maxAttempts) {
          throw err;
        }
        const baseDelayMs = Math.min(1100, 90 * Math.pow(1.85, attempt - 1));
        const jitterMs = Math.floor(Math.random() * 85);
        await new Promise((resolve) => setTimeout(resolve, Math.round(baseDelayMs + jitterMs)));
      }
    }
    throw lastError;
  } finally {
    const nextCount = (activeSerializedTxCount.get(queueKey) || 1) - 1;
    if (nextCount <= 0) {
      activeSerializedTxCount.delete(queueKey);
    } else {
      activeSerializedTxCount.set(queueKey, nextCount);
    }
    releaseQueue();
    if (serializedTxQueue.get(queueKey) === chained) {
      serializedTxQueue.delete(queueKey);
    }
  }
}

async function runPartyRoomTransactionWithRetry<T>(
  roomId: string,
  txFn: (transaction: Parameters<Parameters<typeof runTransaction>[1]>[0]) => Promise<T>,
  maxAttempts = 10
): Promise<T> {
  return runSerializedTransactionWithRetry(`party_room_${roomId}`, txFn, maxAttempts);
}

let firestoreQuotaExceededState = false;
const firestoreQuotaListeners = new Set<(exceeded: boolean) => void>();

export function isFirestoreQuotaExceeded(): boolean {
  return firestoreQuotaExceededState;
}

export function notifyFirestoreQuotaExceeded(): void {
  if (firestoreQuotaExceededState) return;
  firestoreQuotaExceededState = true;
  firestoreQuotaListeners.forEach((cb) => {
    try {
      cb(true);
    } catch {
      // ignore subscriber errors
    }
  });
}

export function clearFirestoreQuotaExceeded(): void {
  if (!firestoreQuotaExceededState) return;
  firestoreQuotaExceededState = false;
  firestoreQuotaListeners.forEach((cb) => {
    try {
      cb(false);
    } catch {
      // ignore subscriber errors
    }
  });
}

export function subscribeToFirestoreQuotaExceeded(
  callback: (exceeded: boolean) => void
): () => void {
  firestoreQuotaListeners.add(callback);
  try {
    callback(firestoreQuotaExceededState);
  } catch {
    // ignore
  }
  return () => {
    firestoreQuotaListeners.delete(callback);
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  if (isFirestoreQuotaExceededError(error)) {
    notifyFirestoreQuotaExceeded();
  }
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

function isPermissionDeniedError(error: unknown): boolean {
  const code = String((error as any)?.code || '').toLowerCase();
  const msg = String((error as any)?.message || error || '').toLowerCase();
  return (
    code === 'permission-denied' ||
    code === 'firestore/permission-denied' ||
    msg.includes('missing or insufficient permissions') ||
    msg.includes('permission-denied')
  );
}

export function handleSnapshotListenerError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): void {
  if (isFirestoreQuotaExceededError(error)) {
    notifyFirestoreQuotaExceeded();
    console.warn(`Firestore Quota Exceeded on listener (${path || 'unknown'}); keeping cached data active.`);
    return;
  }
  if (isTransientFirestoreNetworkError(error)) {
    const msg = error instanceof Error ? error.message : String(error);
    console.warn(`Transient Firestore listener delay (${path || 'unknown'}): ${msg}`);
    return;
  }
  // Expected teardown when auth.currentUser becomes null during logout or account switching
  if (!auth.currentUser && isPermissionDeniedError(error)) {
    console.warn(`Firestore listener detached after sign-out (${path || 'unknown'}).`);
    return;
  }
  handleFirestoreError(error, operationType, path);
}

export function handleBackgroundWriteError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): void {
  if (isFirestoreQuotaExceededError(error)) {
    notifyFirestoreQuotaExceeded();
    console.warn(`Firestore Quota Exceeded on background write (${path || 'unknown'}); pausing non-essential syncs.`);
    return;
  }
  if (isFirestoreContentionError(error)) {
    const msg = error instanceof Error ? error.message : String(error);
    console.warn(`Firestore concurrent write contention (${path || 'unknown'}): ${msg}`);
    return;
  }
  if (isTransientFirestoreNetworkError(error)) {
    const msg = error instanceof Error ? error.message : String(error);
    console.warn(`Transient Firestore background write delay (${path || 'unknown'}): ${msg}`);
    return;
  }
  // Expected teardown when auth.currentUser becomes null during logout or account switching
  if (!auth.currentUser && isPermissionDeniedError(error)) {
    console.warn(`Firestore background write skipped after sign-out (${path || 'unknown'}).`);
    return;
  }
  handleFirestoreError(error, operationType, path);
}

// =========================================================================
// CONNECTION TEST ON APP BOOT
// =========================================================================
async function verifyFirestoreRestReachability(): Promise<boolean> {
  if (typeof fetch !== 'function' || !FIRESTORE_PROJECT_ID || !FIRESTORE_DATABASE_ID) {
    return false;
  }
  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timer = setTimeout(() => controller?.abort(), 5000);
  try {
    const endpoint =
      `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(FIRESTORE_PROJECT_ID)}` +
      `/databases/${encodeURIComponent(FIRESTORE_DATABASE_ID)}/documents/test/connection` +
      (firebaseConfig.apiKey ? `?key=${encodeURIComponent(firebaseConfig.apiKey)}` : '');
    const res = await fetch(endpoint, {
      method: 'GET',
      cache: 'no-store',
      signal: controller?.signal,
    });
    // 200 (doc exists), 404 (doc missing), or 403 (rules evaluated) all confirm the DB endpoint & config are valid
    return res.status === 200 || res.status === 404 || res.status === 403;
  } catch {
    return false;
  } finally {
    clearTimeout(timer);
  }
}

export async function testConnection(): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    return false;
  }

  // If a user is signed in, ensure a fresh ID token BEFORE touching Firestore's WatchStream.
  // Calling getDocFromServer while securetoken.googleapis.com is unreachable causes Firestore
  // to emit `Fetching auth token failed: Firebase: Error (auth/network-request-failed)`.
  if (auth.currentUser) {
    const freshToken = await ensureFreshFirebaseAuthToken(auth.currentUser, { maxAttempts: 2 });
    if (!freshToken) {
      return false;
    }
  }

  for (let attempt = 1; attempt <= 2; attempt += 1) {
    try {
      await withFirestoreTimeout(
        getDocFromServer(doc(db, 'test', 'connection')),
        15000,
        'Firestore connection check'
      );
      clearFirestoreQuotaExceeded();
      console.log('Firebase Firestore connection verified.');
      return true;
    } catch (error) {
      if (isFirestoreQuotaExceededError(error)) {
        notifyFirestoreQuotaExceeded();
        console.warn('Firestore daily quota currently reached:', (error as Error)?.message || error);
        return false;
      }
      const message = error instanceof Error ? error.message : String(error || '');
      const isAuthNetErr = isAuthNetworkError(error);
      const isOfflineOrTimeout =
        isAuthNetErr ||
        message.includes('the client is offline') ||
        message.includes('timed out') ||
        message.includes('unavailable');

      if (isOfflineOrTimeout && attempt === 1) {
        // Do NOT call enableNetwork(db) when network was never disabled; redundant calls
        // while WatchStream/WriteStream are active can trigger Target ID collisions or c050.
        await new Promise((resolve) => setTimeout(resolve, 2500));
        if (auth.currentUser) {
          const retryToken = await ensureFreshFirebaseAuthToken(auth.currentUser, { maxAttempts: 2 });
          if (!retryToken) return false;
        }
        continue;
      }

      if (isAuthNetErr) {
        console.warn(
          'Firestore connection check deferred during transient auth token network delay; sync will resume automatically once online.'
        );
      } else if (message.includes('the client is offline')) {
        const restReachable = await verifyFirestoreRestReachability();
        if (restReachable) {
          console.warn(
            'Firestore WatchStream experienced a transient delay; configuration is valid and network sync will resume automatically.'
          );
        } else if (typeof navigator === 'undefined' || navigator.onLine !== false) {
          console.error('Please check your Firebase configuration: client is offline.');
        }
      } else {
        console.log('Firestore initialized:', message);
      }
      return false;
    }
  }
  return false;
}

// Trigger initial verification after Firebase Auth resolves its initial state AND its ID token
// is confirmed fresh so we never race an unrefreshable token against WatchStream/getDocFromServer.
if (typeof window !== 'undefined') {
  let bootConnectionVerified = false;
  let bootConnectionInFlight = false;
  let bootRetryTimer: ReturnType<typeof setTimeout> | null = null;

  const scheduleBootRetry = () => {
    if (bootConnectionVerified || bootRetryTimer) return;
    bootRetryTimer = setTimeout(() => {
      bootRetryTimer = null;
      runBootConnectionTest();
    }, 10_000);
  };

  const runBootConnectionTest = () => {
    if (bootConnectionVerified || bootConnectionInFlight) return;
    if (typeof navigator !== 'undefined' && navigator.onLine === false) return;
    if (typeof document !== 'undefined' && document.visibilityState === 'hidden') return;
    bootConnectionInFlight = true;
    testConnection()
      .then((ok) => {
        if (ok) {
          bootConnectionVerified = true;
          if (bootRetryTimer) {
            clearTimeout(bootRetryTimer);
            bootRetryTimer = null;
          }
        } else if (typeof navigator === 'undefined' || navigator.onLine !== false) {
          scheduleBootRetry();
        }
      })
      .catch(() => {
        scheduleBootRetry();
      })
      .finally(() => {
        bootConnectionInFlight = false;
      });
  };

  const waitForAuthReady =
    typeof (auth as any)?.authStateReady === 'function'
      ? Promise.race([
          (auth as any).authStateReady().catch(() => {}),
          new Promise<void>((resolve) => setTimeout(resolve, 2500)),
        ])
      : new Promise<void>((resolve) => setTimeout(resolve, 400));

  waitForAuthReady.then(() => {
    runBootConnectionTest();
  });

  // Re-run boot check when internet recovers or tab returns to foreground
  window.addEventListener('online', () => {
    if (!bootConnectionVerified) {
      if (bootRetryTimer) {
        clearTimeout(bootRetryTimer);
        bootRetryTimer = null;
      }
      runBootConnectionTest();
    }
  });
  if (typeof document !== 'undefined') {
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible' && navigator.onLine !== false) {
        if (!bootConnectionVerified) {
          runBootConnectionTest();
        }
      }
    });
  }
} else {
  testConnection().catch(() => {});
}

// =========================================================================
// AUTHENTICATION HELPER METHODS
// =========================================================================

export function isFirebaseUserVerified(fbUser: FirebaseUser | null | undefined): boolean {
  if (!fbUser) return false;
  const isGoogle = fbUser.providerData?.some((p) => p.providerId === 'google.com');
  return Boolean(fbUser.emailVerified || isGoogle);
}

export function hasFirebasePasswordProvider(fbUser: FirebaseUser | null | undefined): boolean {
  if (!fbUser) return false;
  return Boolean(fbUser.providerData?.some((p) => p.providerId === 'password'));
}

/**
 * Sign In with Google Popup (with automatic Redirect fallback if popups are blocked)
 */
export function isGoogleSignInCancelledError(error: any): boolean {
  const msg = String(error?.message || '').toLowerCase();
  const code = String(error?.code || '').toLowerCase();
  return (
    code === 'auth/popup-closed-by-user' ||
    code === 'auth/cancelled-popup-request' ||
    code === 'auth/user-cancelled' ||
    msg.includes('popup-closed-by-user') ||
    msg.includes('cancelled-popup-request') ||
    msg.includes('cancel') ||
    code.includes('cancel') ||
    code === '16' ||
    code === '12501'
  );
}

let activeGoogleSignInPromise: Promise<FirebaseUser | null> | null = null;

function isPluginNotImplementedError(error: any): boolean {
  const msg = String(error?.message || '').toLowerCase();
  const code = String(error?.code || '').toLowerCase();
  return (
    code === 'unimplemented' ||
    msg.includes('not implemented') ||
    msg.includes('not loaded') ||
    msg.includes('unable to find plugin')
  );
}

async function withAuthTimeout<T>(promise: Promise<T>, timeoutMs: number, errorMessage: string): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeoutPromise = new Promise<never>((_, reject) => {
    timer = setTimeout(() => {
      reject(new Error(errorMessage));
    }, timeoutMs);
  });
  try {
    return await Promise.race([promise, timeoutPromise]);
  } finally {
    if (timer) clearTimeout(timer);
  }
}

export async function signInWithGoogle(options?: { forceAccountPicker?: boolean }): Promise<FirebaseUser | null> {
  if (activeGoogleSignInPromise) {
    return activeGoogleSignInPromise;
  }

  const runSignIn = async (): Promise<FirebaseUser | null> => {
  try {
    if (Capacitor.isNativePlatform()) {
      let idToken: string | undefined;
      let lastNativeError: any = null;
      const forceAccountPicker = options?.forceAccountPicker !== false;

      // 1. Prefer our Activity-bound NativeGoogleAuth plugin with classic GoogleSignInClient
      // account picker first so it opens reliably on all Android devices without stalling
      // inside @capacitor-firebase/authentication's CredentialManager context lookup.
      if (Capacitor.isPluginAvailable('NativeGoogleAuth')) {
        try {
          const builtInResult = await withAuthTimeout(
            NativeGoogleAuth.signIn({
              serverClientId: firebaseConfig.oAuthClientId,
              forceAccountPicker,
              useCredentialManager: false,
            }),
            65_000,
            'Google account picker timed out. Please try again.'
          );
          idToken = builtInResult?.idToken;
        } catch (nativeAuthErr: any) {
          if (isGoogleSignInCancelledError(nativeAuthErr)) {
            throw nativeAuthErr;
          }
          lastNativeError = nativeAuthErr;
        }

        // Optional Credential Manager attempt if classic chooser failed with non-cancellation error
        if (!idToken) {
          try {
            const cmBuiltInResult = await withAuthTimeout(
              NativeGoogleAuth.signIn({
                serverClientId: firebaseConfig.oAuthClientId,
                forceAccountPicker,
                useCredentialManager: true,
              }),
              45_000,
              'Google Sign-In timed out. Please try again.'
            );
            idToken = cmBuiltInResult?.idToken;
          } catch (cmBuiltInErr: any) {
            if (isGoogleSignInCancelledError(cmBuiltInErr)) {
              throw cmBuiltInErr;
            }
            lastNativeError = cmBuiltInErr;
          }
        }
      }

      // 2. Fallback to @capacitor-firebase/authentication with bounded timeouts
      if (!idToken && Capacitor.isPluginAvailable('FirebaseAuthentication')) {
        try {
          if (forceAccountPicker) {
            await withAuthTimeout(
              FirebaseAuthentication.signOut(),
              2500,
              'Native Google sign-out timed out'
            ).catch(() => {});
          }

          let nativeResult: Awaited<ReturnType<typeof FirebaseAuthentication.signInWithGoogle>>;
          try {
            nativeResult = await withAuthTimeout(
              FirebaseAuthentication.signInWithGoogle({
                useCredentialManager: false,
              }),
              45_000,
              'Google Sign-In timed out. Please try again.'
            );
          } catch (legacyPluginErr: any) {
            if (isGoogleSignInCancelledError(legacyPluginErr)) {
              throw legacyPluginErr;
            }
            nativeResult = await withAuthTimeout(
              FirebaseAuthentication.signInWithGoogle({
                useCredentialManager: true,
              }),
              35_000,
              'Google Sign-In timed out. Please try again.'
            );
          }
          idToken = nativeResult.credential?.idToken;
        } catch (fbPluginErr: any) {
          if (isGoogleSignInCancelledError(fbPluginErr)) {
            throw fbPluginErr;
          }
          lastNativeError = fbPluginErr;
        }
      } else if (!idToken && !Capacitor.isPluginAvailable('NativeGoogleAuth')) {
        throw new Error(
          'Native Google Sign-In plugin is not loaded in this Android APK build. Rebuild and sync Android (npx cap sync android && ./gradlew assembleRelease).'
        );
      }

      if (!idToken) {
        if (lastNativeError && !isPluginNotImplementedError(lastNativeError)) {
          throw lastNativeError;
        }
        throw new Error(
          'Google Sign-In did not return an ID token. Verify the APK signing SHA-1/SHA-256 and Firebase Google provider configuration.'
        );
      }
      const credential = GoogleAuthProvider.credential(idToken);
      const webResult = await withAuthTimeout(
        signInWithCredential(auth, credential),
        15_000,
        'Firebase Google authentication timed out. Please check your internet connection and retry.'
      );
      return webResult.user;
    }

    const result = await signInWithPopup(auth, googleProvider);
    return result.user;
  } catch (error: any) {
    const code = error?.code || '';
    if (isGoogleSignInCancelledError(error)) {
      // User dismissed or superseded the Google sign-in popup — treat as a clean cancellation.
      return null;
    }
    if (
      !Capacitor.isNativePlatform() &&
      (code === 'auth/popup-blocked' ||
       code === 'auth/operation-not-supported-in-this-environment')
    ) {
      try {
        sessionStorage.setItem('alphamate_google_redirect_pending', '1');
      } catch {}
      await signInWithRedirect(auth, googleProvider);
      return null;
    }
    // Never log OAuth tokens or credentials.
    console.error('Google Sign-In Error:', {
      code: error?.code,
      message: error?.message,
    });
    throw error;
  }
  };

  activeGoogleSignInPromise = runSignIn().finally(() => {
    activeGoogleSignInPromise = null;
  });
  return activeGoogleSignInPromise;
}

/**
 * Resolve any pending Google redirect sign-in on boot
 */
export async function consumeGoogleRedirectResult(): Promise<FirebaseUser | null> {
  // Native Capacitor Google Sign-In does not use browser redirect handling.
  if (Capacitor.isNativePlatform()) return null;
  try {
    const result = await getRedirectResult(auth);
    try {
      sessionStorage.removeItem('alphamate_google_redirect_pending');
    } catch {}
    return result?.user || null;
  } catch (error) {
    try {
      sessionStorage.removeItem('alphamate_google_redirect_pending');
    } catch {}
    console.warn('Google Redirect Result Error:', error);
    return null;
  }
}

/**
 * Sign In with Email & Password
 */
export async function signInWithEmail(email: string, pass: string) {
  try {
    const result = await signInWithEmailAndPassword(auth, email, pass);
    return result.user;
  } catch (error: any) {
    console.error('Email Sign-In Error:', error);
    throw error;
  }
}

/**
 * Register with Email & Password (optionally skip Firebase verification link when using Resend Email OTP)
 */
export async function registerWithEmail(
  email: string,
  pass: string,
  options?: { skipVerificationEmail?: boolean }
) {
  try {
    const result = await createUserWithEmailAndPassword(auth, email, pass);
    if (!options?.skipVerificationEmail && result.user && !result.user.emailVerified) {
      await sendEmailVerification(result.user).catch((err) => {
        console.warn('Could not send verification email:', err);
      });
    }
    return result.user;
  } catch (error: any) {
    console.error('Email Registration Error:', error);
    throw error;
  }
}

export async function resendVerificationEmail() {
  if (!auth.currentUser) {
    throw new Error('No active account found to verify.');
  }
  await sendEmailVerification(auth.currentUser);
}

export async function reloadCurrentFirebaseUser(): Promise<FirebaseUser | null> {
  if (!auth.currentUser) return null;
  await reload(auth.currentUser);
  return auth.currentUser;
}

export async function sendPasswordReset(email: string) {
  await sendPasswordResetEmail(auth, email.trim());
}

/**
 * Sign in with a server-minted Firebase Custom Token (used after server-side Email OTP login validation)
 */
export async function signInWithFirebaseCustomToken(customToken: string): Promise<FirebaseUser> {
  const result = await signInWithCustomToken(auth, customToken);
  return result.user;
}

/**
 * Attach or update an Email/Password credential on the currently signed-in Firebase user
 * (e.g., when a Google user sets their password during in-app registration so both Google and
 * Email+Password open the exact same UID).
 */
export async function linkOrSetUserPassword(email: string, password: string): Promise<FirebaseUser> {
  const activeUser = auth.currentUser;
  if (!activeUser) {
    throw new Error('No active authenticated session found to attach password.');
  }
  const cleanEmail = (email || activeUser.email || '').trim().toLowerCase();
  if (!cleanEmail) {
    throw new Error('No email address is associated with this account.');
  }

  const alreadyHasPassword = hasFirebasePasswordProvider(activeUser);
  if (alreadyHasPassword) {
    await updatePassword(activeUser, password);
    await reload(activeUser).catch(() => {});
    return auth.currentUser || activeUser;
  }

  try {
    const cred = EmailAuthProvider.credential(cleanEmail, password);
    const linked = await linkWithCredential(activeUser, cred);
    return linked.user;
  } catch (err: any) {
    if (err?.code === 'auth/provider-already-linked') {
      await updatePassword(activeUser, password);
      await reload(activeUser).catch(() => {});
      return auth.currentUser || activeUser;
    }
    throw err;
  }
}

/**
 * Serialize a FirebaseUser (including stsTokenManager refresh token) for instant multi-account switching on this device.
 */
export function serializeFirebaseUserBlob(
  fbUser: FirebaseUser | null | undefined
): Record<string, any> | null {
  if (!fbUser || typeof (fbUser as any).toJSON !== 'function') return null;
  try {
    const raw = (fbUser as any).toJSON();
    if (!raw || typeof raw !== 'object' || !raw.uid || !raw.stsTokenManager?.refreshToken) {
      return null;
    }
    return JSON.parse(JSON.stringify(raw));
  } catch {
    return null;
  }
}

/**
 * Reconstruct and activate a previously authenticated FirebaseUser on the default Auth instance
 * without prompting for password or OTP.
 */
export async function hydrateFirebaseUserOnDefaultAuth(
  persistedBlob: Record<string, any> | null | undefined
): Promise<FirebaseUser | null> {
  if (!persistedBlob?.uid || !persistedBlob?.stsTokenManager?.refreshToken) {
    return null;
  }

  const existingUser = auth.currentUser;
  if (existingUser && existingUser.uid === persistedBlob.uid) {
    await existingUser.getIdToken().catch(() => {});
    return existingUser;
  }

  const normalizedBlob = {
    ...persistedBlob,
    apiKey: firebaseConfig.apiKey,
    appName: auth.name,
  };

  let userCtor: any = (auth.currentUser as any)?.constructor;
  let tempApp: ReturnType<typeof initializeApp> | null = null;
  const tempName = `alphamate_hydrator_${Date.now()}`;
  const storageKey = `firebase:authUser:${firebaseConfig.apiKey}:${tempName}`;

  try {
    if (!userCtor || typeof userCtor._fromJSON !== 'function') {
      localStorage.setItem(storageKey, JSON.stringify({ ...normalizedBlob, appName: tempName }));
      tempApp = initializeApp(firebaseConfig, tempName);
      const tempAuth = initializeAuth(tempApp, { persistence: browserLocalPersistence });
      if (typeof (tempAuth as any).authStateReady === 'function') {
        await (tempAuth as any).authStateReady();
      }
      userCtor = (tempAuth.currentUser as any)?.constructor;
    }

    if (!userCtor || typeof userCtor._fromJSON !== 'function') {
      return null;
    }

    const hydratedUser: FirebaseUser = userCtor._fromJSON(auth as any, normalizedBlob);
    await updateCurrentUser(auth, hydratedUser);
    await hydratedUser.getIdToken(true);
    return auth.currentUser || hydratedUser;
  } catch (err) {
    console.warn('Multi-account local token hydration warning:', err);
    return null;
  } finally {
    try {
      localStorage.removeItem(storageKey);
    } catch {}
    if (tempApp) {
      await deleteApp(tempApp).catch(() => {});
    }
  }
}

/**
 * Detach the active user from default Auth without revoking saved refresh tokens on other slots
 * (used when starting the "Add New Account" flow).
 */
export async function clearDefaultAuthCurrentUser(): Promise<void> {
  detachAllSharedUserDocListeners();
  try {
    await updateCurrentUser(auth, null);
  } catch {
    await signOut(auth).catch(() => {});
  }
}

/**
 * Check if a username is available across Firestore users (excluding the caller's own UID).
 */
export async function checkUsernameAvailabilityFirestore(
  username: string,
  excludeUid?: string
): Promise<boolean> {
  const clean = String(username || '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9_]/g, '');
  if (clean.length < 3) return false;
  if (isFirestoreQuotaExceeded()) return true;

  try {
    const snap = await getDocs(
      query(collection(db, 'users'), where('usernameLower', '==', clean), limit(5))
    );
    for (const d of snap.docs) {
      if (!excludeUid || d.id !== excludeUid) {
        return false;
      }
    }
    return true;
  } catch (err) {
    if (isFirestoreQuotaExceededError(err)) {
      notifyFirestoreQuotaExceeded();
    }
    return true;
  }
}

/**
 * Log Out
 */
export async function logoutUser() {
  try {
    detachAllSharedUserDocListeners();
    invalidateUserProfileCache();
    if (Capacitor.isNativePlatform()) {
      if (Capacitor.isPluginAvailable('FirebaseAuthentication')) {
        await withAuthTimeout(FirebaseAuthentication.signOut(), 2500, 'Sign out timeout').catch(() => {});
      }
      if (Capacitor.isPluginAvailable('NativeGoogleAuth')) {
        await withAuthTimeout(NativeGoogleAuth.signOut(), 2500, 'Sign out timeout').catch(() => {});
      }
    }
    await signOut(auth);
  } catch (error: any) {
    console.error('Sign-Out Error:', error);
    throw error;
  }
}

export { onAuthStateChanged, onIdTokenChanged };
export type { FirebaseUser };

// =========================================================================
// FIRESTORE REAL-TIME DATA HELPERS
// =========================================================================

function stripUndefinedFields<T>(value: T): T {
  if (Array.isArray(value)) {
    return value
      .filter((item) => item !== undefined)
      .map((item) => stripUndefinedFields(item)) as unknown as T;
  }
  if (value && typeof value === 'object' && Object.getPrototypeOf(value) === Object.prototype) {
    const out: Record<string, any> = {};
    for (const [k, v] of Object.entries(value as Record<string, any>)) {
      if (v !== undefined) {
        out[k] = stripUndefinedFields(v);
      }
    }
    return out as T;
  }
  return value;
}

/**
 * Save / Update User Profile in Firestore
 */
export async function syncUserProfileToFirestore(
  userData: any,
  options?: {
    background?: boolean;
    isNewUserDoc?: boolean;
    allowWalletWrite?: boolean;
    retries?: number;
  }
): Promise<boolean> {
  if (!userData?.id) return false;
  if (options?.background && isFirestoreQuotaExceeded()) return false;
  const path = `users/${userData.id}`;
  const maxAttempts = Math.max(1, Math.min(4, options?.retries ?? (options?.isNewUserDoc ? 3 : 2)));
  const nowIso = new Date().toISOString();
  const nowMs = Date.now();

  const {
    password: _omitPassword,
    coverImage,
    coins,
    diamonds,
    heldDiamonds,
    lastAgencyCreditTxId: _omitAgencyTx,
    lastGiftCreditTxId: _omitGiftTx,
    ...restUser
  } = userData;

  const normalizedEmail = String(userData.email || auth.currentUser?.email || '').trim().toLowerCase();
  const rawProfile: Record<string, any> = {
    ...restUser,
    id: userData.id,
    email: normalizedEmail,
    emailLower: normalizedEmail,
    usernameLower: String(userData.username || '').trim().toLowerCase(),
    displayNameLower: String(userData.displayName || '').trim().toLowerCase(),
    uniqueIdLower: String(userData.uniqueId || '').trim().toLowerCase(),
    avatar: sanitizeAvatarString(userData.avatar),
    updatedAt: nowIso,
    updatedAtMs: nowMs,
  };

  if (options?.isNewUserDoc === true) {
    if (!rawProfile.createdAt) rawProfile.createdAt = nowIso;
    if (!rawProfile.createdAtMs) rawProfile.createdAtMs = nowMs;
  }

  // Never allow background profile syncs to overwrite authoritative Firestore wallet balances
  // (coins / diamonds / heldDiamonds are mutated exclusively by atomic financial transactions
  // or explicit wallet operations that pass allowWalletWrite: true or initial account creation).
  if (options?.isNewUserDoc === true || options?.allowWalletWrite === true) {
    if (coins !== undefined) rawProfile.coins = coins;
    if (diamonds !== undefined) rawProfile.diamonds = diamonds;
    if (heldDiamonds !== undefined) rawProfile.heldDiamonds = heldDiamonds;
  }

  // Prevent oversized base64 cover images (>80KB) or undefined values from breaking setDoc
  if (typeof coverImage === 'string' && coverImage.length > 0 && coverImage.length <= 80000) {
    rawProfile.coverImage = coverImage;
  }

  const roleProtectedProfile = stripAdminProtectedUserFields(rawProfile, {
    isNewUserDoc: options?.isNewUserDoc,
  });
  const sanitizedProfile = stripUndefinedFields(roleProtectedProfile);

  let lastError: unknown = null;
  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    try {
      if (auth.currentUser && auth.currentUser.uid === userData.id) {
        await ensureFreshFirebaseAuthToken(auth.currentUser, {
          forceRefresh: attempt > 1,
          maxAttempts: 2,
        }).catch(() => null);
      }

      const timeoutMs = options?.isNewUserDoc ? 14000 : 10000;
      await withFirestoreTimeout(
        setDoc(doc(db, 'users', userData.id), sanitizedProfile, { merge: true }),
        timeoutMs,
        'User profile sync'
      );
      cacheUserProfile(userData.id, {
        ...(userProfileMemoryCache.get(userData.id)?.data || {}),
        ...sanitizedProfile,
      });
      return true;
    } catch (error) {
      lastError = error;
      const shouldRetry =
        attempt < maxAttempts &&
        (isTransientFirestoreNetworkError(error) || isAuthNetworkError(error));
      if (shouldRetry) {
        await new Promise((resolve) => setTimeout(resolve, attempt * 850));
        continue;
      }
      // If an update hit PERMISSION_DENIED because an older doc didn't exist yet or had a protected
      // field mismatch, retry once with a minimal safe profile strip (strictly non-admin fields).
      if (attempt < maxAttempts && isPermissionDeniedError(error) && options?.isNewUserDoc) {
        const ultraSafe = stripUndefinedFields(
          stripAdminProtectedUserFields(rawProfile, { isNewUserDoc: false })
        );
        try {
          await withFirestoreTimeout(
            setDoc(doc(db, 'users', userData.id), ultraSafe, { merge: true }),
            12000,
            'User profile safe retry sync'
          );
          cacheUserProfile(userData.id, {
            ...(userProfileMemoryCache.get(userData.id)?.data || {}),
            ...ultraSafe,
          });
          return true;
        } catch (fallbackErr) {
          lastError = fallbackErr;
        }
      }
      break;
    }
  }

  if (options?.background) {
    handleBackgroundWriteError(lastError, OperationType.WRITE, path);
    return false;
  }
  handleFirestoreError(lastError, OperationType.WRITE, path);
  return false;
}

// =========================================================================
// SHARED USER PROFILE CACHE + REF-COUNTED LISTENER DEDUPLICATION
// Eliminates redundant getDoc(users/{uid}) reads and duplicate onSnapshot streams.
// =========================================================================
const USER_PROFILE_CACHE_TTL_MS = 60_000;
const USER_PROFILE_CACHE_MAX = 250;
const userProfileMemoryCache = new Map<string, { data: any; expiresAt: number }>();
const inflightUserProfileFetches = new Map<string, Promise<any>>();
const sharedUserDocListeners = new Map<
  string,
  {
    unsub: () => void;
    subscribers: Set<(data: Record<string, any> | null) => void>;
    lastSnapshot?: Record<string, any> | null;
    hasSnapshot: boolean;
    retryTimer?: ReturnType<typeof setTimeout> | null;
  }
>();

const firestoreReadStats = {
  userProfileCacheHits: 0,
  userProfileNetworkReads: 0,
  dedupedListenerSubscriptions: 0,
};

export function getFirestoreOptimizationStats() {
  return {
    ...firestoreReadStats,
    cachedProfiles: userProfileMemoryCache.size,
    activeSharedUserListeners: sharedUserDocListeners.size,
  };
}

function cacheUserProfile(userId: string, data: any): void {
  if (!userId || !data) return;
  if (userProfileMemoryCache.size >= USER_PROFILE_CACHE_MAX && !userProfileMemoryCache.has(userId)) {
    const oldest = userProfileMemoryCache.keys().next().value;
    if (oldest !== undefined) userProfileMemoryCache.delete(oldest);
  }
  userProfileMemoryCache.set(userId, {
    data,
    expiresAt: Date.now() + USER_PROFILE_CACHE_TTL_MS,
  });
}

export function invalidateUserProfileCache(userId?: string): void {
  if (!userId) {
    userProfileMemoryCache.clear();
    return;
  }
  userProfileMemoryCache.delete(userId);
}

export function detachAllSharedUserDocListeners(): void {
  sharedUserDocListeners.forEach((entry) => {
    try {
      entry.unsub();
    } catch {
      // ignore cleanup error
    }
  });
  sharedUserDocListeners.clear();
}

/**
 * Fetch User Profile from Firestore (with 60s TTL cache + in-flight deduplication).
 */
export async function getUserProfileFromFirestore(
  userId: string,
  options?: { forceRefresh?: boolean }
) {
  const cleanId = String(userId || '').trim();
  if (!cleanId) return null;
  const path = `users/${cleanId}`;
  // Firestore rules require an authenticated user to read /users/{userId}
  if (!auth.currentUser) {
    const cached = userProfileMemoryCache.get(cleanId);
    return cached ? cached.data : null;
  }
  if (!options?.forceRefresh) {
    const cached = userProfileMemoryCache.get(cleanId);
    if (cached && Date.now() < cached.expiresAt) {
      firestoreReadStats.userProfileCacheHits += 1;
      return cached.data;
    }
    const inflight = inflightUserProfileFetches.get(cleanId);
    if (inflight) {
      firestoreReadStats.userProfileCacheHits += 1;
      return inflight;
    }
  }

  const userRef = doc(db, 'users', cleanId);
  const fetchTask = (async () => {
    try {
      firestoreReadStats.userProfileNetworkReads += 1;
      const snap = await withFirestoreTimeout(
        getDoc(userRef),
        15000,
        'Loading user profile'
      );
      const data = snap.exists() ? snap.data() : null;
      if (data) cacheUserProfile(userId, data);
      return data;
    } catch (error) {
      if (isFirestoreQuotaExceededError(error)) {
        notifyFirestoreQuotaExceeded();
        console.warn(`Firestore quota reached loading profile (${path}); falling back to local cache.`);
        throw error;
      }
      if (isTransientFirestoreNetworkError(error)) {
        // Try Firestore IndexedDB local cache first before falling back to AppContext local/SW cache
        try {
          const cachedSnap = await getDocFromCache(userRef);
          if (cachedSnap.exists()) {
            const cachedData = cachedSnap.data();
            cacheUserProfile(userId, cachedData);
            return cachedData;
          }
        } catch {
          // Not in Firestore local cache yet; let AppContext hydrate from localStorage/SW cache
        }
        const msg = error instanceof Error ? error.message : String(error);
        console.warn(`Transient network delay loading profile (${path}): ${msg}; falling back to local cache.`);
        throw error;
      }
      if (!auth.currentUser && isPermissionDeniedError(error)) {
        return null;
      }
      handleFirestoreError(error, OperationType.GET, path);
    } finally {
      inflightUserProfileFetches.delete(cleanId);
    }
  })();

  inflightUserProfileFetches.set(cleanId, fetchTask);
  return fetchTask;
}

function attachSharedUserDocListener(
  userId: string,
  onUpdate: (data: Record<string, any> | null) => void,
  onError: (error: any) => void
): () => void {
  let entry = sharedUserDocListeners.get(userId);
  if (entry) {
    firestoreReadStats.dedupedListenerSubscriptions += 1;
    entry.subscribers.add(onUpdate);
    if (entry.hasSnapshot) {
      try {
        onUpdate(entry.lastSnapshot ?? null);
      } catch {
        // ignore subscriber callback error
      }
    }
  } else {
    const subscribers = new Set<(data: Record<string, any> | null) => void>([onUpdate]);
    entry = {
      subscribers,
      hasSnapshot: false,
      lastSnapshot: null,
      unsub: () => {},
      retryTimer: null,
    };
    const currentEntry = entry;
    let transientRetries = 0;

    const bindSnapshot = () => {
      if (sharedUserDocListeners.get(userId) !== currentEntry) return;
      if (currentEntry.subscribers.size === 0 || !auth.currentUser) return;
      currentEntry.unsub = onSnapshot(
        doc(db, 'users', userId),
        (snap) => {
          transientRetries = 0;
          const payload = snap.exists()
            ? ({ id: snap.id, ...snap.data() } as Record<string, any>)
            : null;
          if (payload) cacheUserProfile(userId, payload);
          currentEntry.lastSnapshot = payload;
          currentEntry.hasSnapshot = true;
          currentEntry.subscribers.forEach((cb) => {
            try {
              cb(payload);
            } catch {
              // ignore subscriber error
            }
          });
        },
        (error) => {
          // Auto-recover from transient WatchStream races (e.g. Target ID already exists)
          if (
            isTransientFirestoreNetworkError(error) &&
            sharedUserDocListeners.get(userId) === currentEntry &&
            currentEntry.subscribers.size > 0 &&
            auth.currentUser &&
            transientRetries < 3
          ) {
            transientRetries += 1;
            const delayMs = 1200 * transientRetries;
            console.warn(
              `Transient user listener reset for users/${userId}; reattaching in ${delayMs}ms.`
            );
            currentEntry.retryTimer = setTimeout(() => {
              currentEntry.retryTimer = null;
              bindSnapshot();
            }, delayMs);
            return;
          }
          if (sharedUserDocListeners.get(userId) === currentEntry) {
            sharedUserDocListeners.delete(userId);
          }
          onError(error);
        }
      );
    };

    sharedUserDocListeners.set(userId, currentEntry);
    bindSnapshot();
  }

  let unsubscribed = false;
  return () => {
    if (unsubscribed) return;
    unsubscribed = true;
    const active = sharedUserDocListeners.get(userId);
    if (!active) return;
    active.subscribers.delete(onUpdate);
    if (active.subscribers.size === 0) {
      if (active.retryTimer) {
        clearTimeout(active.retryTimer);
        active.retryTimer = null;
      }
      sharedUserDocListeners.delete(userId);
      try {
        active.unsub();
      } catch {
        // ignore cleanup error
      }
    }
  };
}

/**
 * Real-time Listener for User Profile (deduplicated per UID via ref-counted registry).
 */
export function subscribeToUserProfile(userId: string, onUpdate: (data: any) => void) {
  const cleanId = String(userId || '').trim();
  if (!cleanId || !auth.currentUser) {
    return () => {};
  }
  const path = `users/${cleanId}`;
  return attachSharedUserDocListener(
    cleanId,
    (data) => {
      if (data) onUpdate(data);
    },
    (error) => {
      handleSnapshotListenerError(error, OperationType.GET, path);
    }
  );
}

/**
 * Safe real-time Listener for viewing another user's public Firestore profile (deduplicated per UID).
 */
export function subscribeToPublicUserProfile(
  userId: string,
  onUpdate: (data: Record<string, any> | null) => void
): () => void {
  const cleanId = String(userId || '').trim();
  if (
    !cleanId ||
    !auth.currentUser ||
    !FIRESTORE_VALID_ID_RE.test(cleanId) ||
    cleanId.startsWith('user_') ||
    isFirestoreQuotaExceeded()
  ) {
    return () => {};
  }
  return attachSharedUserDocListener(
    cleanId,
    onUpdate,
    (error) => {
      if (isFirestoreQuotaExceededError(error)) {
        notifyFirestoreQuotaExceeded();
      }
      if (!auth.currentUser && isPermissionDeniedError(error)) {
        return;
      }
      console.warn('Public user profile listener warning:', error);
    }
  );
}

export function getCanonicalPartyRoomId(hostUid: string): string {
  return `party_host_${String(hostUid || '').trim()}`;
}

export function getCanonicalLiveStreamId(hostUid: string): string {
  return `live_host_${String(hostUid || '').trim()}`;
}

export function isLegacyErrorCardId(id: string): boolean {
  return /^party_\d+$/.test(id) || /^live_my_\d+$/.test(id);
}

/**
 * Purge legacy, duplicate, or stuck Party Room & Solo Live cards owned by the signed-in host.
 */
export async function purgeStaleHostCardsInFirestore(
  hostUid: string,
  options?: { keepPartyId?: string | null; keepLiveId?: string | null }
): Promise<void> {
  if (!hostUid || auth.currentUser?.uid !== hostUid || isFirestoreQuotaExceeded()) return;

  try {
    const myRoomsSnap = await getDocs(
      query(collection(db, 'partyRooms'), where('host.id', '==', hostUid), limit(25))
    );
    const canonicalPartyId = getCanonicalPartyRoomId(hostUid);
    const keepPartyId = options?.keepPartyId ?? canonicalPartyId;
    await Promise.all(
      myRoomsSnap.docs.map(async (d) => {
        const data = d.data() as any;
        const shouldRemove =
          isLegacyErrorCardId(d.id) ||
          data?.isActive === false ||
          data?.roomStatus === 'ended' ||
          !Array.isArray(data?.seats) ||
          (keepPartyId ? d.id !== keepPartyId : true);
        if (shouldRemove) {
          await deletePartyRoomFromFirestore(d.id, typeof data?.sessionId === 'string' ? data.sessionId : undefined).catch(() => {});
        }
      })
    );
  } catch (err) {
    if (isFirestoreQuotaExceededError(err)) {
      notifyFirestoreQuotaExceeded();
      return;
    }
  }

  try {
    const myStreamsSnap = await getDocs(
      query(collection(db, 'liveStreams'), where('host.id', '==', hostUid), limit(25))
    );
    const keepLiveId = options?.keepLiveId || null;
    await Promise.all(
      myStreamsSnap.docs.map(async (d) => {
        if (!keepLiveId || d.id !== keepLiveId || isLegacyErrorCardId(d.id)) {
          await deleteDoc(doc(db, 'liveStreams', d.id)).catch(() => {});
        }
      })
    );
  } catch (err) {
    if (isFirestoreQuotaExceededError(err)) {
      notifyFirestoreQuotaExceeded();
    }
  }
}

/**
 * Save Party Room to Firestore with Payload Sanitization
 * Strips unbounded sub-objects, large base64 photos, and cover images to stay well below 1MB.
 */
export async function syncPartyRoomToFirestore(room: any, options?: { overwrite?: boolean }) {
  if (!room?.id || isLegacyErrorCardId(room.id) || isFirestoreQuotaExceeded() || !auth.currentUser?.uid) return;
  const path = `partyRooms/${room.id}`;
  try {
    const parsedViewers =
      typeof room.activeViewers === 'number' && Number.isFinite(room.activeViewers)
        ? Math.max(0, Math.floor(room.activeViewers))
        : 0;
    const sanitizedRoom = {
      id: room.id,
      sessionId: typeof room.sessionId === 'string' ? room.sessionId.slice(0, 128) : '',
      ...(room.rtcEngine === 'agora' ||
      room.rtcEngine === 'cloudflare_sfu' ||
      room.rtcEngine === 'builtin_webrtc'
        ? { rtcEngine: room.rtcEngine }
        : {}),
      title: (room.title || '').slice(0, 100),
      category: room.category || 'Chat',
      announcement: (room.announcement || '').slice(0, 200),
      activeViewers: parsedViewers,
      isHostPresent: room.isHostPresent !== false,
      level: Number(room.level) || 1,
      totalGiftCoins: Number(room.totalGiftCoins) || 0,
      participantGiftCoins: (() => {
        if (options?.overwrite && (!room.participantGiftCoins || typeof room.participantGiftCoins !== 'object')) {
          return {};
        }
        if (room.participantGiftCoins && typeof room.participantGiftCoins === 'object') {
          const cleanMap: Record<string, number> = {};
          for (const [uidKey, val] of Object.entries(room.participantGiftCoins)) {
            const num = Math.max(0, Math.floor(Number(val) || 0));
            if (uidKey && num > 0) cleanMap[String(uidKey).slice(0, 128)] = num;
          }
          return cleanMap;
        }
        return {};
      })(),
      isActive: room.isActive !== false,
      roomStatus: room.isActive !== false ? 'ready' : 'ended',
      coverImageUrl: typeof room.coverImageUrl === 'string' && room.coverImageUrl.startsWith('https://') ? room.coverImageUrl : '',
      backgroundTheme: room.backgroundTheme || 'moon_express',
      customBackgroundUrl:
        typeof room.customBackgroundUrl === 'string' &&
        (room.customBackgroundUrl.startsWith('https://') ||
          room.customBackgroundUrl.startsWith('/uploads/party-backgrounds/'))
          ? room.customBackgroundUrl.slice(0, 2048)
          : '',
      ...(typeof room.backgroundUpdatedAtMs === 'number' && Number.isFinite(room.backgroundUpdatedAtMs)
        ? { backgroundUpdatedAtMs: room.backgroundUpdatedAtMs }
        : { backgroundUpdatedAtMs: Date.now() }),
      seatTheme: room.seatTheme || 'royal_gold_diya',
      nowPlaying: room.nowPlaying || '',
      isMusicPlaying: typeof room.isMusicPlaying === 'boolean' ? room.isMusicPlaying : false,
      musicTrackIndex: typeof room.musicTrackIndex === 'number' && Number.isFinite(room.musicTrackIndex) ? Math.max(0, Math.floor(room.musicTrackIndex)) : 0,
      ...(room.musicTrack !== undefined ? { musicTrack: room.musicTrack } : {}),
      ...(typeof room.musicStartedAtMs === 'number' ? { musicStartedAtMs: room.musicStartedAtMs } : {}),
      ...(typeof room.musicPositionSec === 'number' ? { musicPositionSec: room.musicPositionSec } : {}),
      ...(Array.isArray(room.musicQueue) ? { musicQueue: room.musicQueue.slice(0, 15) } : {}),
      ...(typeof room.musicLoop === 'boolean' ? { musicLoop: room.musicLoop } : {}),
      ...(typeof room.musicUpdatedBy === 'string' ? { musicUpdatedBy: room.musicUpdatedBy.slice(0, 64) } : {}),
      isPrivate: Boolean(room.isPrivate),
      ...(typeof room.passwordVersion === 'number' && Number.isFinite(room.passwordVersion)
        ? { passwordVersion: Math.max(0, Math.floor(room.passwordVersion)) }
        : {}),
      ...(typeof room.allSeatsLocked === 'boolean' ? { allSeatsLocked: room.allSeatsLocked } : {}),
      moderatorIds: (room.moderatorIds || []).slice(0, 10),
      kickedUserIds: (room.kickedUserIds || []).slice(0, 100),
      blockedUserIds: (room.blockedUserIds || []).slice(0, 100),
      host: {
        id: room.host?.id || '',
        uniqueId: room.host?.uniqueId || room.host?.id || '',
        displayName: room.host?.displayName || 'Host',
        username: room.host?.username || '',
        avatar: sanitizeAvatarString(room.host?.avatar),
        level: Number(room.host?.level ?? 0),
        vipTier: Number(room.host?.vipTier ?? 0),
        ...(typeof room.host?.vipFrame === 'string' && room.host.vipFrame
          ? { vipFrame: room.host.vipFrame }
          : {}),
        isVerified: !!room.host?.isVerified,
      },
      seats: (Array.isArray(room.seats) ? room.seats : []).map((s: any) => ({
        seatIndex: Number(s.seatIndex),
        isMuted: !!s.isMuted,
        isHostMuted: !!s.isHostMuted,
        isLocked: !!s.isLocked,
        isSpeaking: !!s.isSpeaking,
        receivedCoins: Number(s.receivedCoins) || 0,
        user: s.user
          ? {
              id: s.user.id,
              uniqueId: s.user.uniqueId || s.user.id,
              displayName: s.user.displayName,
              avatar: sanitizeAvatarString(s.user.avatar),
              level: Number(s.user.level ?? 0),
              vipTier: Number(s.user.vipTier ?? 0),
              ...(typeof s.user.vipFrame === 'string' && s.user.vipFrame
                ? { vipFrame: s.user.vipFrame }
                : {}),
              isVerified: !!s.user.isVerified,
            }
          : null,
      })),
      hostLeftAtMs: null,
      autoCloseAtMs: null,
      lastHeartbeat: serverTimestamp(),
      lastHeartbeatMs: Date.now(),
      lastSeenAt: serverTimestamp(),
      lastSeenAtMs: Date.now(),
      updatedAt: new Date().toISOString(),
    };

    const sanitizedPayload = stripUndefinedFields(sanitizedRoom);
    const executeWrite = () =>
      options?.overwrite
        ? setDoc(doc(db, 'partyRooms', room.id), sanitizedPayload)
        : setDoc(doc(db, 'partyRooms', room.id), sanitizedPayload, { merge: true });

    // Issue a SINGLE Firestore write so we never double-queue writes on slow connections.
    // Firestore SDK automatically queues & flushes this write if the connection briefly lags.
    let writePromise = executeWrite();

    try {
      await withFirestoreTimeout(writePromise, 10000, 'Party Room sync');
    } catch (err: any) {
      if (err?.code === 'permission-denied' && auth.currentUser) {
        try {
          await auth.currentUser.getIdToken(true);
          writePromise = executeWrite();
          await withFirestoreTimeout(writePromise, 10000, 'Party Room sync retry');
          return;
        } catch (retryErr) {
          err = retryErr;
        }
      }
      if (isTransientFirestoreNetworkError(err)) {
        // Keep the queued SDK write alive in the background and report only real delayed errors
        // (e.g. permission-denied or quota) without blocking the host from launching the room.
        writePromise.catch((delayedErr) => {
          if (isFirestoreQuotaExceededError(delayedErr)) {
            notifyFirestoreQuotaExceeded();
            return;
          }
          if (!isTransientFirestoreNetworkError(delayedErr)) {
            console.warn(`Delayed Party Room Firestore write error (${path}):`, delayedErr);
          }
        });
        console.warn(
          `Transient Firestore delay syncing ${path}; continuing launch while queued write commits in background.`
        );
        return;
      }
      throw err;
    }
  } catch (error) {
    if (isFirestoreQuotaExceededError(error)) {
      notifyFirestoreQuotaExceeded();
      return;
    }
    if (isTransientFirestoreNetworkError(error)) {
      console.warn(`Transient Firestore network delay on ${path}; queued write will sync automatically.`);
      return;
    }
    handleFirestoreError(error, OperationType.WRITE, path);
    throw error;
  }
}

/**
 * Update specific Party Room fields (moderation, seat mute/lock, metadata)
 */
export async function updatePartyRoomFields(roomId: string, fields: Record<string, any>) {
  if (!roomId || isFirestoreQuotaExceeded() || !auth.currentUser?.uid) return;
  const path = `partyRooms/${roomId}`;
  const safeFields: Record<string, any> = { ...fields };
  delete safeFields.password;
  delete safeFields.roomPassword;
  delete safeFields.passwordHash;
  delete safeFields.passwordSalt;
  if (typeof safeFields.customBackgroundUrl === 'string') {
    const trimmedBg = safeFields.customBackgroundUrl.trim();
    safeFields.customBackgroundUrl =
      trimmedBg === '' ||
      trimmedBg.startsWith('https://') ||
      trimmedBg.startsWith('/uploads/party-backgrounds/')
        ? trimmedBg.slice(0, 2048)
        : '';
  }
  if (
    Object.prototype.hasOwnProperty.call(safeFields, 'customBackgroundUrl') ||
    Object.prototype.hasOwnProperty.call(safeFields, 'backgroundTheme')
  ) {
    if (typeof safeFields.backgroundUpdatedAtMs !== 'number' || !Number.isFinite(safeFields.backgroundUpdatedAtMs)) {
      safeFields.backgroundUpdatedAtMs = Date.now();
    }
  }
  try {
    await updateDoc(doc(db, 'partyRooms', roomId), stripUndefinedFields({
      ...safeFields,
      ...(Object.prototype.hasOwnProperty.call(safeFields, 'seats') ? { lastSeenAtMs: Date.now() } : {}),
      updatedAt: new Date().toISOString(),
    }));
  } catch (error: any) {
    if (error?.code === 'not-found') return;
    handleBackgroundWriteError(error, OperationType.WRITE, path);
  }
}

/**
 * Host heartbeat for Party Rooms so crashed/disconnected hosts never leave stuck ghost cards
 */
export async function updatePartyRoomHeartbeat(roomId: string, activeViewers?: number) {
  if (!roomId || isFirestoreQuotaExceeded() || !auth.currentUser?.uid) return;
  // Yield to in-flight seat/coin/lock transactions on this room so heartbeat writes
  // never trigger optimistic-concurrency version conflicts ("stored version does not match").
  if ((activeSerializedTxCount.get(`party_room_${roomId}`) || 0) > 0) return;
  try {
    const nowMs = Date.now();
    await updateDoc(doc(db, 'partyRooms', roomId), {
      isHostPresent: true,
      hostLeftAtMs: null,
      autoCloseAtMs: null,
      lastHeartbeat: serverTimestamp(),
      lastHeartbeatMs: nowMs,
      lastSeenAt: serverTimestamp(),
      lastSeenAtMs: nowMs,
      ...(typeof activeViewers === 'number' && Number.isFinite(activeViewers)
        ? { activeViewers: Math.max(1, Math.floor(activeViewers)) }
        : {}),
      updatedAt: new Date(nowMs).toISOString(),
    });
  } catch (error: any) {
    if (error?.code === 'not-found') return;
    if (isFirestoreQuotaExceededError(error)) {
      notifyFirestoreQuotaExceeded();
      return;
    }
  }
}

async function deleteCollectionDocsInBatches(colRef: ReturnType<typeof collection>): Promise<void> {
  try {
    while (true) {
      const snap = await getDocs(query(colRef, limit(200)));
      if (snap.empty) break;
      const batch = writeBatch(db);
      snap.docs.forEach((d) => batch.delete(d.ref));
      await batch.commit();
      if (snap.size < 200) break;
    }
  } catch (err) {
    if (isFirestoreQuotaExceededError(err)) {
      notifyFirestoreQuotaExceeded();
    }
  }
}

/**
 * Permanently delete Party Room and its session/legacy subcollections from Firestore when host closes room
 */
export async function deletePartyRoomFromFirestore(roomId: string, sessionId?: string) {
  if (!roomId || !auth.currentUser?.uid) return;
  try {
    let resolvedSessionId = typeof sessionId === 'string' && FIRESTORE_VALID_ID_RE.test(sessionId) ? sessionId : '';
    if (!resolvedSessionId && !isFirestoreQuotaExceeded()) {
      const existingSnap = await getDoc(doc(db, 'partyRooms', roomId)).catch(() => null);
      const rawSession = existingSnap?.exists() ? (existingSnap.data() as any)?.sessionId : '';
      if (typeof rawSession === 'string' && FIRESTORE_VALID_ID_RE.test(rawSession)) {
        resolvedSessionId = rawSession;
      }
    }

    if (!isFirestoreQuotaExceeded()) {
      const cleanupTasks: Array<Promise<void>> = [
        deleteCollectionDocsInBatches(collection(db, 'partyRooms', roomId, 'voiceParticipants')),
        deleteCollectionDocsInBatches(collection(db, 'partyRooms', roomId, 'messages')),
        deleteCollectionDocsInBatches(collection(db, 'partyRooms', roomId, 'stats')),
        deleteCollectionDocsInBatches(collection(db, 'partyRooms', roomId, 'heartEvents')),
      ];
      if (resolvedSessionId) {
        cleanupTasks.push(
          deleteCollectionDocsInBatches(collection(db, 'partyRooms', roomId, 'sessions', resolvedSessionId, 'messages')),
          deleteCollectionDocsInBatches(collection(db, 'partyRooms', roomId, 'sessions', resolvedSessionId, 'stats')),
          deleteCollectionDocsInBatches(collection(db, 'partyRooms', roomId, 'sessions', resolvedSessionId, 'heartEvents'))
        );
      }
      await Promise.all(cleanupTasks);
    }

    await deleteDoc(doc(db, 'partyRooms', roomId));
  } catch (error) {
    if (isFirestoreQuotaExceededError(error)) {
      notifyFirestoreQuotaExceeded();
      return;
    }
    console.warn('Error deleting party room from Firestore:', error);
  }
}

export const HOST_LEFT_AUTO_CLOSE_MS = 5_000;
export const PARTY_ROOM_STALE_MS = 90_000;

export function getCardServerHeartbeatMs(raw: any): number | null {
  if (!raw) return null;
  if (typeof raw._serverHeartbeatMs === 'number' && Number.isFinite(raw._serverHeartbeatMs)) {
    return raw._serverHeartbeatMs;
  }
  if (typeof raw.lastHeartbeat?.toMillis === 'function') {
    return raw.lastHeartbeat.toMillis();
  }
  if (typeof raw.lastSeenAt?.toMillis === 'function') {
    return raw.lastSeenAt.toMillis();
  }
  return null;
}

export function isDiscoveryCardExpired(raw: any, staleMs: number, now: number = Date.now()): boolean {
  if (!raw || raw.isActive === false || raw.roomStatus === 'ended') return true;

  const autoCloseAtMs =
    typeof raw.autoCloseAtMs === 'number' && Number.isFinite(raw.autoCloseAtMs) && raw.autoCloseAtMs > 0
      ? raw.autoCloseAtMs
      : null;
  if (autoCloseAtMs !== null && now >= autoCloseAtMs) {
    return true;
  }

  // Respect Host background protection grace window (never expire active room while host app is minimized)
  const hostBgGraceUntilMs =
    typeof raw.hostBackgroundGraceUntilMs === 'number' && Number.isFinite(raw.hostBackgroundGraceUntilMs)
      ? raw.hostBackgroundGraceUntilMs
      : 0;
  if (hostBgGraceUntilMs > now) {
    return false;
  }

  // Respect Party Room Continuity: when original owner steps away while Acting Host or viewers remain,
  // room stays active with ownerAway: true and autoCloseAtMs: null — NEVER expire it after 5s!
  const isContinuityRoom =
    raw.ownerAway === true &&
    autoCloseAtMs === null &&
    (Boolean(raw.actingHostId) || Number(raw.activeViewers || 0) > 0);

  const hostLeftAtMs =
    typeof raw.hostLeftAtMs === 'number' && Number.isFinite(raw.hostLeftAtMs) && raw.hostLeftAtMs > 0
      ? raw.hostLeftAtMs
      : null;
  if (raw.isHostPresent === false && !isContinuityRoom) {
    if (hostLeftAtMs !== null) {
      if (now - hostLeftAtMs >= HOST_LEFT_AUTO_CLOSE_MS) return true;
    } else if (autoCloseAtMs === null) {
      // Legacy stuck card where host left without an auto-close timer
      return true;
    }
  }

  const serverHeartbeatMs = getCardServerHeartbeatMs(raw);
  if (serverHeartbeatMs !== null) {
    if (now - serverHeartbeatMs > staleMs) {
      return true;
    }
    return false;
  }

  // Fallback for legacy documents created before serverTimestamp heartbeats existed
  const clientTs = Number(raw.lastHeartbeatMs || raw.lastSeenAtMs || 0);
  if (!clientTs || !Number.isFinite(clientTs)) {
    return true;
  }
  if (now - clientTs > staleMs + 20_000) {
    return true;
  }
  return false;
}

/**
 * Real-time Listener for Party Rooms (strictly 1 valid active card per host, ghost/expired cards excluded)
 */
export function subscribeToPartyRooms(onUpdate: (rooms: any[]) => void) {
  const path = 'partyRooms';
  const activeRoomsQuery = query(
    collection(db, 'partyRooms'),
    where('isActive', '==', true)
  );
  return onSnapshot(
    activeRoomsQuery,
    (snapshot) => {
      const now = Date.now();
      const byHostId = new Map<string, any>();
      const myUid = auth.currentUser?.uid || '';

      snapshot.docs.forEach((docSnap) => {
        const raw = docSnap.data() as any;
        const id = docSnap.id;
        const hostId = String(raw?.host?.id || '').trim();

        // Filter out legacy stuck/error cards, ended rooms, host-left expired rooms, or stale heartbeat rooms
        if (
          !id ||
          isLegacyErrorCardId(id) ||
          !hostId ||
          raw?.isActive !== true ||
          raw?.roomStatus === 'ended' ||
          isDiscoveryCardExpired(raw, PARTY_ROOM_STALE_MS, now)
        ) {
          // Only auto-purge our own genuinely dead/abandoned cards (>3 min stale or explicitly ended),
          // NEVER self-delete an active room during a brief network hiccup or background switch!
          const veryStale = isDiscoveryCardExpired(raw, PARTY_ROOM_STALE_MS * 2.5, now);
          if (
            myUid &&
            hostId === myUid &&
            !isFirestoreQuotaExceeded() &&
            (isLegacyErrorCardId(id) || raw?.isActive !== true || raw?.roomStatus === 'ended' || veryStale)
          ) {
            deleteDoc(doc(db, 'partyRooms', id)).catch(() => {});
          }
          return;
        }

        const serverHeartbeatMs = getCardServerHeartbeatMs(raw);
        const normalized = {
          ...raw,
          id,
          seats: Array.isArray(raw.seats) ? raw.seats : [],
          activeViewers:
            typeof raw.activeViewers === 'number' && Number.isFinite(raw.activeViewers)
              ? Math.max(0, Math.floor(raw.activeViewers))
              : 0,
          isHostPresent: raw.isHostPresent !== false,
          hostLeftAtMs:
            typeof raw.hostLeftAtMs === 'number' && Number.isFinite(raw.hostLeftAtMs)
              ? raw.hostLeftAtMs
              : null,
          autoCloseAtMs:
            typeof raw.autoCloseAtMs === 'number' && Number.isFinite(raw.autoCloseAtMs)
              ? raw.autoCloseAtMs
              : null,
          _serverHeartbeatMs: serverHeartbeatMs,
        };

        const existing = byHostId.get(hostId);
        if (!existing) {
          byHostId.set(hostId, normalized);
          return;
        }

        const canonicalId = getCanonicalPartyRoomId(hostId);
        const preferIncoming =
          id === canonicalId ||
          (existing.id !== canonicalId &&
            Number(normalized.lastSeenAtMs || 0) >= Number(existing.lastSeenAtMs || 0));

        if (preferIncoming) {
          if (myUid && hostId === myUid && existing.id !== id && !isFirestoreQuotaExceeded()) {
            deleteDoc(doc(db, 'partyRooms', existing.id)).catch(() => {});
          }
          byHostId.set(hostId, normalized);
        } else if (myUid && hostId === myUid && !isFirestoreQuotaExceeded()) {
          deleteDoc(doc(db, 'partyRooms', id)).catch(() => {});
        }
      });

      onUpdate(Array.from(byHostId.values()));
    },
    (error) => {
      handleSnapshotListenerError(error, OperationType.LIST, path);
    }
  );
}

/**
 * Normalize a party room's seats array cleanly by seatIndex, ensuring:
 * - No duplicate seatIndex entries
 * - No user occupies two seats simultaneously (preserves first valid seatIndex)
 * - Every normal seat slot 0..(totalCapacity-1) exists at its exact seatIndex
 */
function normalizePartySeatsPreservingPositions(rawSeats: any[], totalCapacity: number): any[] {
  const byIndex = new Map<number, any>();
  const seenUserIds = new Set<string>();

  if (Array.isArray(rawSeats)) {
    for (const raw of rawSeats) {
      const idx = Number(raw?.seatIndex);
      if (!Number.isFinite(idx) || idx < 0) continue;
      if (byIndex.has(idx)) continue;
      let cleanUser: Record<string, any> | null = null;
      const rawUser = raw?.user;
      if (rawUser && typeof rawUser === 'object' && typeof rawUser.id === 'string' && rawUser.id.trim()) {
        const uid = rawUser.id.trim();
        if (!seenUserIds.has(uid)) {
          seenUserIds.add(uid);
          cleanUser = {
            id: uid,
            uniqueId: String(rawUser.uniqueId || uid),
            username: String(rawUser.username || rawUser.displayName || 'guest'),
            displayName: String(rawUser.displayName || rawUser.username || 'Guest'),
            avatar: sanitizeAvatarString(rawUser.avatar),
            level: Math.max(0, Number(rawUser.level ?? 0) || 0),
            vipTier: Math.max(0, Number(rawUser.vipTier ?? 0) || 0),
            isVerified: Boolean(rawUser.isVerified),
            ...(typeof rawUser.vipFrame === 'string' && rawUser.vipFrame
              ? { vipFrame: rawUser.vipFrame }
              : {}),
          };
        }
      }
      byIndex.set(idx, {
        seatIndex: idx,
        user: cleanUser,
        isMuted: Boolean(cleanUser ? raw?.isMuted : false),
        isHostMuted: Boolean(cleanUser ? raw?.isHostMuted : false),
        isLocked: Boolean(raw?.isLocked),
        ...(raw?.isVipGuest || idx === 100 ? { isVipGuest: true } : {}),
        isSpeaking: Boolean(cleanUser && !raw?.isMuted && !raw?.isHostMuted && raw?.isSpeaking),
        receivedCoins: Math.max(0, Math.floor(Number(raw?.receivedCoins) || 0)),
      });
    }
  }

  for (let idx = 0; idx < totalCapacity; idx++) {
    if (!byIndex.has(idx)) {
      byIndex.set(idx, {
        seatIndex: idx,
        user: null,
        isMuted: false,
        isHostMuted: false,
        isLocked: false,
        isSpeaking: false,
        receivedCoins: 0,
      });
    }
  }

  return Array.from(byIndex.values())
    .sort((a, b) => Number(a.seatIndex) - Number(b.seatIndex))
    .slice(0, 20);
}

let partySeatSyncPublisher: ((roomId: string, seats: any[], seatVersion: number) => void) | null = null;

export function registerPartySeatSyncPublisher(
  publisher: (roomId: string, seats: any[], seatVersion: number) => void
): void {
  partySeatSyncPublisher = publisher;
}

/**
 * Atomically claim or release a party seat.
 * A user may occupy only one guest seat in a room. The host seat is never claimable.
 * Firestore transaction prevents two clients from successfully claiming the same seat or shifting other guests.
 */
export async function updatePartyRoomSeat(
  roomId: string,
  seatIndex: number,
  user: any | null,
  currentUserId?: string,
  initialMuted: boolean = true,
  options?: { allowVipInvite?: boolean }
): Promise<{ success: boolean; seats?: any[]; seatVersion?: number; reason?: string }> {
  if (!roomId || !auth.currentUser?.uid) {
    return { success: false, reason: 'AUTH_REQUIRED' };
  }
  const roomRef = doc(db, 'partyRooms', roomId);
  const effectiveUserId = user?.id || currentUserId || auth.currentUser.uid;
  try {
    return await runPartyRoomTransactionWithRetry(roomId, async (transaction) => {
      const snapshot = await transaction.get(roomRef);
      if (!snapshot.exists()) return { success: false, reason: 'ROOM_NOT_FOUND' };

      const room = snapshot.data() as any;
      if (room.isActive === false) return { success: false, reason: 'ROOM_CLOSED' };
      const kickedIds = Array.isArray(room.kickedUserIds) ? room.kickedUserIds : [];
      const blockedIds = Array.isArray(room.blockedUserIds) ? room.blockedUserIds : [];
      if (user && (kickedIds.includes(effectiveUserId) || blockedIds.includes(effectiveUserId))) {
        return { success: false, reason: 'USER_RESTRICTED' };
      }

      const totalCapacity =
        room.level === 4 ? 16 : room.level === 3 ? 12 : room.level === 1 ? 4 : 8;
      let seats = normalizePartySeatsPreservingPositions(room.seats || [], totalCapacity);

      let target = seats.findIndex((seat: any) => Number(seat.seatIndex) === seatIndex);
      if (target < 0) {
        const isVipSeat = seatIndex === 100;
        seats.push({
          seatIndex,
          user: null,
          isMuted: false,
          isHostMuted: false,
          isLocked: isVipSeat,
          isVipGuest: isVipSeat,
          isSpeaking: false,
          receivedCoins: 0,
        });
        seats.sort((a, b) => Number(a.seatIndex) - Number(b.seatIndex));
        target = seats.findIndex((seat: any) => Number(seat.seatIndex) === seatIndex);
      }

      const targetSeat = seats[target];

      const roomParticipantCoins: Record<string, number> =
        room.participantGiftCoins && typeof room.participantGiftCoins === 'object'
          ? { ...room.participantGiftCoins }
          : {};

      if (!user) {
        // Leaving seat: clear ONLY the seat occupied by this user (never touch other guests).
        // Their accumulated room gift coins remain safely persisted in room.participantGiftCoins[uid].
        seats = seats.map((s: any) => {
          if (
            (Number(s.seatIndex) === seatIndex && s.user?.id === effectiveUserId) ||
            (s.user && s.user.id === effectiveUserId)
          ) {
            return {
              ...s,
              user: null,
              isSpeaking: false,
              isMuted: false,
              isHostMuted: false,
              receivedCoins: 0,
            };
          }
          return s;
        });
      } else {
        const allowVipUnlock = seatIndex === 100 && Boolean(options?.allowVipInvite);
        if (targetSeat.isLocked && !allowVipUnlock) {
          return { success: false, reason: 'SEAT_LOCKED' };
        }
        if (targetSeat.user && targetSeat.user.id !== user.id) {
          return { success: false, reason: 'SEAT_OCCUPIED' };
        }

        // Preserve any coins that were already on the user's previous seat before moving
        let carriedCoins = Math.max(0, Math.floor(Number(roomParticipantCoins[user.id]) || 0));
        seats = seats.map((s: any) => {
          if (s.user && s.user.id === user.id && Number(s.seatIndex) !== seatIndex) {
            const seatCoins = Math.max(0, Math.floor(Number(s.receivedCoins) || 0));
            if (seatCoins > carriedCoins) carriedCoins = seatCoins;
            return {
              ...s,
              user: null,
              isSpeaking: false,
              isMuted: false,
              isHostMuted: false,
              receivedCoins: 0,
            };
          }
          return s;
        });

        if (carriedCoins > 0) {
          roomParticipantCoins[user.id] = carriedCoins;
        }

        const rawDisplayName = String(user.displayName || '').trim();
        const rawUsername = String(user.username || '').trim();
        const resolvedSeatName =
          rawDisplayName && rawDisplayName !== 'U' && rawDisplayName.toLowerCase() !== 'user'
            ? rawDisplayName
            : rawUsername && rawUsername !== 'U' && rawUsername.toLowerCase() !== 'user'
              ? rawUsername
              : rawDisplayName || rawUsername || 'Guest';

        // Claim exact target seatIndex without disturbing any other guest, restoring their session gift coins
        seats[target] = {
          ...targetSeat,
          seatIndex,
          ...(allowVipUnlock ? { isLocked: false, isVipGuest: true } : {}),
          user: {
            id: user.id,
            uniqueId: user.uniqueId || user.id,
            username: rawUsername || resolvedSeatName,
            displayName: resolvedSeatName,
            avatar: sanitizeAvatarString(user.avatar),
            level: Number(user.level ?? 0),
            vipTier: Number(user.vipTier ?? 0),
            ...(typeof user.vipFrame === 'string' && user.vipFrame
              ? { vipFrame: user.vipFrame }
              : {}),
            isVerified: !!user.isVerified,
          },
          isSpeaking: false,
          isMuted: Boolean(initialMuted || targetSeat.isHostMuted),
          receivedCoins: carriedCoins,
        };
      }

      const nextSeatVersion = (Number(room.seatVersion) || 0) + 1;
      transaction.update(roomRef, {
        seats,
        seatVersion: nextSeatVersion,
        ...(Object.keys(roomParticipantCoins).length > 0
          ? { participantGiftCoins: roomParticipantCoins }
          : {}),
        lastSeenAtMs: Date.now(),
        updatedAt: new Date().toISOString(),
      });
      return { success: true, seats, seatVersion: nextSeatVersion };
    }).then((result) => {
      if (result.success && result.seats && typeof result.seatVersion === 'number' && partySeatSyncPublisher) {
        partySeatSyncPublisher(roomId, result.seats, result.seatVersion);
      }
      return result;
    });
  } catch (error) {
    if (isFirestoreContentionError(error) || isTransientFirestoreNetworkError(error)) {
      console.warn(`[PartySeats] Seat update busy after retries (${roomId}):`, error);
      return { success: false, reason: 'SEAT_BUSY_RETRY' };
    }
    handleFirestoreError(error, OperationType.WRITE, `partyRooms/${roomId}/seats`);
    return { success: false, reason: 'FIRESTORE_ERROR' };
  }
}

/**
 * Atomically mutate party room seats inside a Firestore transaction.
 * Guarantees concurrent joins/leaves/mutes/gifts never clobber or shift other guests' seat positions.
 */
export async function mutatePartySeatsAtomic(
  roomId: string,
  mutator: (seats: any[], roomData: any) => { seats: any[]; extraFields?: Record<string, any> } | null
): Promise<{ success: boolean; seats?: any[]; seatVersion?: number }> {
  if (!roomId || !auth.currentUser?.uid) return { success: false };
  const roomRef = doc(db, 'partyRooms', roomId);
  try {
    const result = await runPartyRoomTransactionWithRetry(roomId, async (transaction) => {
      const snapshot = await transaction.get(roomRef);
      if (!snapshot.exists()) return { success: false };
      const room = snapshot.data() as any;
      const totalCapacity =
        room.level === 4 ? 16 : room.level === 3 ? 12 : room.level === 1 ? 4 : 8;
      const normalizedSeats = normalizePartySeatsPreservingPositions(room.seats || [], totalCapacity);
      const outcome = mutator(normalizedSeats, room);
      if (!outcome) return { success: false };
      const finalSeatsRaw = normalizePartySeatsPreservingPositions(outcome.seats, totalCapacity);
      const roomCoinsMap: Record<string, number> =
        room.participantGiftCoins && typeof room.participantGiftCoins === 'object'
          ? { ...room.participantGiftCoins }
          : {};
      // Never lose coins previously recorded on a seat when moving/removing a user
      for (const prevSeat of normalizedSeats) {
        const prevUid = prevSeat?.user?.id;
        const prevCoins = Math.max(0, Math.floor(Number(prevSeat?.receivedCoins) || 0));
        if (prevUid && prevCoins > (roomCoinsMap[prevUid] || 0)) {
          roomCoinsMap[prevUid] = prevCoins;
        }
      }
      const finalSeats = finalSeatsRaw.map((s: any) => {
        if (!s?.user?.id) {
          return { ...s, receivedCoins: 0 };
        }
        const restored = Math.max(
          Math.max(0, Math.floor(Number(s.receivedCoins) || 0)),
          Math.max(0, Math.floor(Number(roomCoinsMap[s.user.id]) || 0))
        );
        if (restored > 0) {
          roomCoinsMap[s.user.id] = restored;
        }
        return { ...s, receivedCoins: restored };
      });
      const nextSeatVersion = (Number(room.seatVersion) || 0) + 1;
      transaction.update(roomRef, {
        ...(outcome.extraFields || {}),
        seats: finalSeats,
        seatVersion: nextSeatVersion,
        ...(Object.keys(roomCoinsMap).length > 0 ? { participantGiftCoins: roomCoinsMap } : {}),
        lastSeenAtMs: Date.now(),
        updatedAt: new Date().toISOString(),
      });
      return { success: true, seats: finalSeats, seatVersion: nextSeatVersion };
    });
    if (result.success && result.seats && typeof result.seatVersion === 'number' && partySeatSyncPublisher) {
      partySeatSyncPublisher(roomId, result.seats, result.seatVersion);
    }
    return result;
  } catch (error) {
    console.warn('[PartySeats] Atomic seat mutation failed:', error);
    return { success: false };
  }
}

/**
 * Atomically update mute flags on a single seated user without touching any other guest's seat.
 */
export async function updatePartySeatMuteAtomic(
  roomId: string,
  seatIndex: number,
  targetUserId: string | null,
  isMuted: boolean,
  isHostMuted?: boolean
): Promise<{ success: boolean; seats?: any[]; seatVersion?: number }> {
  return mutatePartySeatsAtomic(roomId, (seats) => {
    let changed = false;
    const nextSeats = seats.map((s) => {
      const matchesSeat =
        targetUserId ? s.user?.id === targetUserId : Number(s.seatIndex) === Number(seatIndex);
      if (!matchesSeat) return s;
      changed = true;
      return {
        ...s,
        isMuted,
        ...(typeof isHostMuted === 'boolean' ? { isHostMuted } : {}),
        isSpeaking: isMuted ? false : s.isSpeaking,
      };
    });
    return changed ? { seats: nextSeats } : null;
  });
}

/**
 * Atomically vacate any seat held by a confirmed disconnected user without touching other guests.
 * Their accumulated room session coins remain preserved in room.participantGiftCoins[uid].
 */
export async function releaseDisconnectedPartyUserSeatAtomic(
  roomId: string,
  targetUserId: string
): Promise<{ success: boolean; seats?: any[]; seatVersion?: number }> {
  if (!roomId || !targetUserId) return { success: false };
  return mutatePartySeatsAtomic(roomId, (seats) => {
    let changed = false;
    const nextSeats = seats.map((s) => {
      if (s?.user?.id !== targetUserId) return s;
      changed = true;
      return {
        ...s,
        user: null,
        isMuted: false,
        isHostMuted: false,
        isSpeaking: false,
        receivedCoins: 0,
      };
    });
    return changed ? { seats: nextSeats } : null;
  });
}

/**
 * Atomically increment session-scoped gift coins for one or more participants (Host, VIP 1, or seated guests)
 * keyed by userId inside partyRooms/{roomId}.participantGiftCoins so coins persist across seat switches,
 * reconnects, and leave/rejoin within the same room session, while also syncing seats[].receivedCoins.
 */
export async function incrementPartyParticipantCoinsAtomic(
  roomId: string,
  recipientDeltas: Array<{ userId: string; deltaCoins: number }>
): Promise<{
  success: boolean;
  participantGiftCoins?: Record<string, number>;
  seats?: any[];
  seatVersion?: number;
}> {
  if (!roomId || !auth.currentUser?.uid || !Array.isArray(recipientDeltas) || recipientDeltas.length === 0) {
    return { success: false };
  }
  const cleanDeltas = new Map<string, number>();
  for (const item of recipientDeltas) {
    const uid = String(item?.userId || '').trim();
    const delta = Math.floor(Number(item?.deltaCoins) || 0);
    if (!uid || delta <= 0) continue;
    cleanDeltas.set(uid, (cleanDeltas.get(uid) || 0) + delta);
  }
  if (cleanDeltas.size === 0) return { success: false };

  const roomRef = doc(db, 'partyRooms', roomId);
  try {
    const result = await runPartyRoomTransactionWithRetry(roomId, async (transaction) => {
      const snapshot = await transaction.get(roomRef);
      if (!snapshot.exists()) return { success: false };
      const room = snapshot.data() as any;
      const totalCapacity =
        room.level === 4 ? 16 : room.level === 3 ? 12 : room.level === 1 ? 4 : 8;
      const normalizedSeats = normalizePartySeatsPreservingPositions(room.seats || [], totalCapacity);
      const nextMap: Record<string, number> = {};

      if (room.participantGiftCoins && typeof room.participantGiftCoins === 'object') {
        for (const [k, v] of Object.entries(room.participantGiftCoins)) {
          const num = Math.max(0, Math.floor(Number(v) || 0));
          if (k && num > 0) nextMap[k] = num;
        }
      }
      // Seed from any existing seated receivedCoins for seamless upgrade of active rooms
      for (const s of normalizedSeats) {
        const seatUid = s?.user?.id;
        const seatCoins = Math.max(0, Math.floor(Number(s?.receivedCoins) || 0));
        if (seatUid && seatCoins > (nextMap[seatUid] || 0)) {
          nextMap[seatUid] = seatCoins;
        }
      }

      for (const [uid, delta] of cleanDeltas.entries()) {
        nextMap[uid] = (nextMap[uid] || 0) + delta;
      }

      let seatChanged = false;
      const nextSeats = normalizedSeats.map((s: any) => {
        const seatUid = s?.user?.id;
        if (!seatUid) return s;
        const authoritativeTotal = nextMap[seatUid] || 0;
        if (Number(s.receivedCoins || 0) !== authoritativeTotal) {
          seatChanged = true;
          return { ...s, receivedCoins: authoritativeTotal };
        }
        return s;
      });

      const nextSeatVersion = seatChanged
        ? (Number(room.seatVersion) || 0) + 1
        : Number(room.seatVersion) || 0;

      transaction.update(roomRef, {
        participantGiftCoins: nextMap,
        ...(seatChanged ? { seats: nextSeats, seatVersion: nextSeatVersion } : {}),
        lastSeenAtMs: Date.now(),
        updatedAt: new Date().toISOString(),
      });
      return {
        success: true,
        participantGiftCoins: nextMap,
        seats: nextSeats,
        seatVersion: nextSeatVersion,
      };
    });

    if (result.success && result.seats && typeof result.seatVersion === 'number' && result.seatVersion > 0 && partySeatSyncPublisher) {
      partySeatSyncPublisher(roomId, result.seats, result.seatVersion);
    }
    return result;
  } catch (error) {
    console.warn('[PartyCoins] Atomic participant gift coins update failed:', error);
    return { success: false };
  }
}

/**
 * Atomically increment receivedCoins for a participant (delegates to session-scoped participantGiftCoins).
 */
export async function incrementPartySeatCoinsAtomic(
  roomId: string,
  recipientUserId: string,
  deltaCoins: number
): Promise<{ success: boolean; seats?: any[]; seatVersion?: number }> {
  if (!recipientUserId || !Number.isFinite(deltaCoins) || deltaCoins <= 0) {
    return { success: false };
  }
  return incrementPartyParticipantCoinsAtomic(roomId, [
    { userId: recipientUserId, deltaCoins: Math.floor(deltaCoins) },
  ]);
}

/**
 * Toggle lock state on a specific guest seat (Host / Moderator action)
 */
export async function togglePartySeatLockInFirestore(
  roomId: string,
  seatIndex: number,
  isLocked: boolean
): Promise<{ success: boolean; seats?: any[] }> {
  const roomRef = doc(db, 'partyRooms', roomId);
  try {
    return await runPartyRoomTransactionWithRetry(roomId, async (transaction) => {
      const snapshot = await transaction.get(roomRef);
      if (!snapshot.exists()) return { success: false };
      const room = snapshot.data() as any;
      const seats = Array.isArray(room.seats) ? room.seats.map((s: any) => ({ ...s })) : [];
      const target = seats.findIndex((s: any) => Number(s.seatIndex) === seatIndex);
      if (target < 0) {
        seats.push({
          seatIndex,
          user: null,
          isMuted: false,
          isHostMuted: false,
          isLocked,
          isSpeaking: false,
          receivedCoins: 0,
          ...(seatIndex === 100 ? { isVipGuest: true } : {}),
        });
      } else {
        seats[target] = {
          ...seats[target],
          isLocked,
          ...(seatIndex === 100 ? { isVipGuest: true } : {}),
          ...(isLocked ? { user: null, isSpeaking: false, isMuted: false, isHostMuted: false } : {}),
        };
      }
      transaction.update(roomRef, { seats, updatedAt: new Date().toISOString() });
      return { success: true, seats };
    });
  } catch (error) {
    console.warn('Failed to toggle seat lock:', error);
    return { success: false };
  }
}

/**
 * Atomically lock or unlock ALL guest seats in a Party Room (Host-only action).
 * Preserves seat indices, VIP seat metadata, and prevents race conflicts with concurrent joins.
 */
export async function setAllPartySeatsLockInFirestore(
  roomId: string,
  shouldLock: boolean
): Promise<{ success: boolean; seats?: any[]; reason?: string }> {
  const uid = auth.currentUser?.uid;
  if (!roomId || !uid) return { success: false, reason: 'AUTH_REQUIRED' };
  const roomRef = doc(db, 'partyRooms', roomId);
  try {
    return await runPartyRoomTransactionWithRetry(roomId, async (transaction) => {
      const snapshot = await transaction.get(roomRef);
      if (!snapshot.exists()) return { success: false, reason: 'ROOM_NOT_FOUND' };
      const room = snapshot.data() as any;
      if (room.host?.id && room.host.id !== uid) {
        return { success: false, reason: 'HOST_ONLY' };
      }

      const totalCapacity =
        room.level === 4 ? 16 : room.level === 3 ? 12 : room.level === 1 ? 4 : 8;
      const existingSeats = Array.isArray(room.seats) ? room.seats.map((s: any) => ({ ...s })) : [];
      const seatByIndex = new Map<number, any>();
      existingSeats.forEach((s: any) => {
        const idx = Number(s?.seatIndex);
        if (Number.isFinite(idx)) seatByIndex.set(idx, s);
      });

      const nextSeats: any[] = [];
      for (let idx = 0; idx < totalCapacity; idx++) {
        const prev = seatByIndex.get(idx);
        nextSeats.push({
          seatIndex: idx,
          user: shouldLock ? null : (prev?.user ?? null),
          isMuted: shouldLock ? false : Boolean(prev?.isMuted),
          isHostMuted: shouldLock ? false : Boolean(prev?.isHostMuted),
          isLocked: shouldLock,
          isSpeaking: shouldLock ? false : Boolean(prev?.isSpeaking),
          receivedCoins: Number(prev?.receivedCoins) || 0,
        });
      }

      // Preserve VIP seat (index 100) and apply lock state consistently
      const prevVip = seatByIndex.get(100);
      if (prevVip) {
        nextSeats.push({
          ...prevVip,
          seatIndex: 100,
          isVipGuest: true,
          isLocked: shouldLock,
          ...(shouldLock ? { user: null, isSpeaking: false, isMuted: false, isHostMuted: false } : {}),
        });
      }

      transaction.update(roomRef, {
        seats: nextSeats,
        allSeatsLocked: shouldLock,
        lastSeenAtMs: Date.now(),
        updatedAt: new Date().toISOString(),
      });
      return { success: true, seats: nextSeats };
    });
  } catch (error) {
    console.warn('Failed to update bulk seat lock:', error);
    return { success: false, reason: 'FIRESTORE_ERROR' };
  }
}

export interface HostPartySettings {
  hostId: string;
  permanentModeratorIds: string[];
  customBackgroundUrl?: string;
  backgroundTheme?: string;
  updatedAt?: string;
}

/**
 * Fetch Host's permanent Party Room settings (permanent moderators, saved gallery background theme).
 * Persists across BROAD close & reopen cycles.
 */
export async function getHostPartySettingsFromFirestore(hostUid: string): Promise<HostPartySettings | null> {
  if (!hostUid || !FIRESTORE_VALID_ID_RE.test(hostUid) || isFirestoreQuotaExceeded()) return null;
  try {
    const snap = await getDoc(doc(db, 'partyHostSettings', hostUid));
    if (!snap.exists()) return null;
    const data = snap.data() as any;
    const mods: string[] = Array.isArray(data.permanentModeratorIds)
      ? Array.from(
          new Set<string>(
            data.permanentModeratorIds
              .filter((id: unknown): id is string => typeof id === 'string' && id.trim().length > 0 && id !== hostUid)
              .map((id: string) => id.trim())
          )
        ).slice(0, 10)
      : [];
    return {
      hostId: hostUid,
      permanentModeratorIds: mods,
      customBackgroundUrl: typeof data.customBackgroundUrl === 'string' ? data.customBackgroundUrl : '',
      backgroundTheme: typeof data.backgroundTheme === 'string' ? data.backgroundTheme : '',
      updatedAt: typeof data.updatedAt === 'string' ? data.updatedAt : undefined,
    };
  } catch (error) {
    console.warn('Could not read host party settings:', error);
    return null;
  }
}

/**
 * Persist Host's permanent moderators and/or theme settings in `partyHostSettings/{hostUid}`.
 */
export async function saveHostPartySettingsToFirestore(
  hostUid: string,
  patch: Partial<Omit<HostPartySettings, 'hostId'>>
): Promise<boolean> {
  if (!hostUid || !FIRESTORE_VALID_ID_RE.test(hostUid) || isFirestoreQuotaExceeded() || !auth.currentUser?.uid) {
    return false;
  }
  const path = `partyHostSettings/${hostUid}`;
  try {
    const payload: Record<string, any> = {
      hostId: hostUid,
      updatedAt: new Date().toISOString(),
    };
    if (Array.isArray(patch.permanentModeratorIds)) {
      payload.permanentModeratorIds = Array.from(
        new Set(
          patch.permanentModeratorIds
            .filter((id) => typeof id === 'string' && id.trim() && id !== hostUid)
            .map((id) => id.trim())
        )
      ).slice(0, 10);
    }
    if (typeof patch.customBackgroundUrl === 'string') {
      const bg = patch.customBackgroundUrl.trim();
      payload.customBackgroundUrl =
        bg === '' || bg.startsWith('https://') || bg.startsWith('/uploads/party-backgrounds/')
          ? bg.slice(0, 2048)
          : '';
    }
    if (typeof patch.backgroundTheme === 'string') {
      payload.backgroundTheme = patch.backgroundTheme.slice(0, 64);
    }
    await setDoc(doc(db, 'partyHostSettings', hostUid), stripUndefinedFields(payload), { merge: true });
    return true;
  } catch (error) {
    handleBackgroundWriteError(error, OperationType.WRITE, path);
    return false;
  }
}

/**
 * Subscribe to Admin Panel BROAD settings (`appSettings/broadConfig`).
 */
export function subscribeToBroadAdminConfig(
  callback: (config: {
    enabled: boolean;
    allowPrivateRooms: boolean;
    allowSeatEmojis: boolean;
    allowGalleryBackgrounds: boolean;
    allowMusicPlayer: boolean;
    announcementBanner: string;
    updatedAt?: string;
  }) => void
) {
  const defaultConfig = {
    enabled: true,
    allowPrivateRooms: true,
    allowSeatEmojis: true,
    allowGalleryBackgrounds: true,
    allowMusicPlayer: true,
    announcementBanner: '',
  };
  if (isFirestoreQuotaExceeded() || !auth.currentUser) {
    callback(defaultConfig);
    return () => {};
  }
  const ref = doc(db, 'appSettings', 'broadConfig');
  return onSnapshot(
    ref,
    (snap) => {
      if (!snap.exists()) {
        callback(defaultConfig);
        return;
      }
      const d = snap.data() as any;
      callback({
        enabled: d.enabled !== false,
        allowPrivateRooms: d.allowPrivateRooms !== false,
        allowSeatEmojis: d.allowSeatEmojis !== false,
        allowGalleryBackgrounds: d.allowGalleryBackgrounds !== false,
        allowMusicPlayer: d.allowMusicPlayer !== false,
        announcementBanner: typeof d.announcementBanner === 'string' ? d.announcementBanner.slice(0, 240) : '',
        updatedAt: typeof d.updatedAt === 'string' ? d.updatedAt : undefined,
      });
    },
    () => {
      callback(defaultConfig);
    }
  );
}

export async function saveBroadAdminConfigToFirestore(config: {
  enabled?: boolean;
  allowPrivateRooms?: boolean;
  allowSeatEmojis?: boolean;
  allowGalleryBackgrounds?: boolean;
  allowMusicPlayer?: boolean;
  announcementBanner?: string;
}): Promise<boolean> {
  if (!auth.currentUser?.uid || isFirestoreQuotaExceeded()) return false;
  try {
    await setDoc(
      doc(db, 'appSettings', 'broadConfig'),
      stripUndefinedFields({
        enabled: config.enabled !== false,
        allowPrivateRooms: config.allowPrivateRooms !== false,
        allowSeatEmojis: config.allowSeatEmojis !== false,
        allowGalleryBackgrounds: config.allowGalleryBackgrounds !== false,
        allowMusicPlayer: config.allowMusicPlayer !== false,
        announcementBanner: String(config.announcementBanner || '').trim().slice(0, 240),
        updatedBy: auth.currentUser.email || auth.currentUser.uid,
        updatedAt: new Date().toISOString(),
      }),
      { merge: true }
    );
    return true;
  } catch (error) {
    handleBackgroundWriteError(error, OperationType.WRITE, 'appSettings/broadConfig');
    return false;
  }
}

// =========================================================================
// REAL-TIME LIVE STREAMS (SOLO & PK BROADCASTS)
// =========================================================================

export const LIVE_STREAM_STALE_MS = 75_000;

/**
 * Sync active Live Stream to Firestore ONLY with verified SFU session metadata
 */
export async function syncLiveStreamToFirestore(stream: any) {
  if (!stream?.id || isLegacyErrorCardId(stream.id) || isFirestoreQuotaExceeded()) return;
  const path = `liveStreams/${stream.id}`;
  try {
    const nowMs = Date.now();
    const sanitizedStream = {
      id: stream.id,
      title: (stream.title || 'Live Stream').slice(0, 100),
      category: stream.category || 'Live',
      tag: stream.tag || 'Live',
      viewerCount: Math.max(1, Number(stream.viewerCount) || 1),
      thumbnail: sanitizeAvatarString(stream.thumbnail || stream.host?.avatar),
      coverImageUrl: typeof stream.coverImageUrl === 'string' && stream.coverImageUrl.startsWith('https://') ? stream.coverImageUrl : '',
      isPK: !!stream.isPK,
      liveMode:
        stream.liveMode === 'pk' || stream.liveMode === '1v1' || stream.liveMode === 'solo'
          ? stream.liveMode
          : undefined,
      isCoHostConnected:
        typeof stream.isCoHostConnected === 'boolean' ? stream.isCoHostConnected : undefined,
      isPkMatchActive:
        typeof stream.isPkMatchActive === 'boolean' ? stream.isPkMatchActive : undefined,
      pkStatus:
        stream.pkStatus === 'idle' ||
        stream.pkStatus === 'waiting' ||
        stream.pkStatus === 'connected' ||
        stream.pkStatus === 'active' ||
        stream.pkStatus === 'ended'
          ? stream.pkStatus
          : undefined,
      pkLeftScore:
        typeof stream.pkLeftScore === 'number' && Number.isFinite(stream.pkLeftScore)
          ? Math.max(0, Math.floor(stream.pkLeftScore))
          : undefined,
      pkRightScore:
        typeof stream.pkRightScore === 'number' && Number.isFinite(stream.pkRightScore)
          ? Math.max(0, Math.floor(stream.pkRightScore))
          : undefined,
      coHost: stream.coHost?.id
        ? {
            id: stream.coHost.id,
            uniqueId: stream.coHost.uniqueId || stream.coHost.id,
            displayName: stream.coHost.displayName || 'Co-Host',
            username: stream.coHost.username || '',
            avatar: sanitizeAvatarString(stream.coHost.avatar),
            level: Number(stream.coHost.level ?? 0),
            vipTier: Number(stream.coHost.vipTier ?? 0),
            isVerified: !!stream.coHost.isVerified,
          }
        : stream.coHost === null
          ? null
          : undefined,
      pkOpponent: stream.pkOpponent?.id
        ? {
            id: stream.pkOpponent.id,
            uniqueId: stream.pkOpponent.uniqueId || stream.pkOpponent.id,
            displayName: stream.pkOpponent.displayName || 'Opponent',
            username: stream.pkOpponent.username || '',
            avatar: sanitizeAvatarString(stream.pkOpponent.avatar),
            level: Number(stream.pkOpponent.level ?? 0),
            vipTier: Number(stream.pkOpponent.vipTier ?? 0),
            isVerified: !!stream.pkOpponent.isVerified,
          }
        : undefined,
      coHostStreamId:
        typeof stream.coHostStreamId === 'string'
          ? stream.coHostStreamId
          : stream.coHostStreamId === null
            ? null
            : undefined,
      coHostSessionId:
        typeof stream.coHostSessionId === 'string'
          ? stream.coHostSessionId
          : stream.coHostSessionId === null
            ? null
            : undefined,
      coHostRole:
        stream.coHostRole === 'hostA' || stream.coHostRole === 'hostB'
          ? stream.coHostRole
          : stream.coHostRole === null
            ? null
            : undefined,
      pkMatchId:
        typeof stream.pkMatchId === 'string'
          ? stream.pkMatchId
          : stream.pkMatchId === null
            ? null
            : undefined,
      pkStartedAtMs:
        typeof stream.pkStartedAtMs === 'number'
          ? stream.pkStartedAtMs
          : stream.pkStartedAtMs === null
            ? null
            : undefined,
      pkEndsAtMs:
        typeof stream.pkEndsAtMs === 'number'
          ? stream.pkEndsAtMs
          : stream.pkEndsAtMs === null
            ? null
            : undefined,
      pkHostAId: typeof stream.pkHostAId === 'string' ? stream.pkHostAId : undefined,
      pkHostBId: typeof stream.pkHostBId === 'string' ? stream.pkHostBId : undefined,
      pkHostAStreamId: typeof stream.pkHostAStreamId === 'string' ? stream.pkHostAStreamId : undefined,
      pkHostBStreamId: typeof stream.pkHostBStreamId === 'string' ? stream.pkHostBStreamId : undefined,
      liveGuest: stream.liveGuest?.id
        ? {
            id: stream.liveGuest.id,
            uniqueId: stream.liveGuest.uniqueId || stream.liveGuest.id,
            displayName: stream.liveGuest.displayName || 'Guest',
            username: stream.liveGuest.username || '',
            avatar: sanitizeAvatarString(stream.liveGuest.avatar),
            level: Number(stream.liveGuest.level ?? 0),
            vipTier: Number(stream.liveGuest.vipTier ?? 0),
            isVerified: !!stream.liveGuest.isVerified,
          }
        : stream.liveGuest === null
          ? null
          : undefined,
      isActive: stream.isActive !== false && Boolean(stream.sfuSessionId || stream.agoraChannelName),
      ...(stream.rtcEngine === 'agora' ||
      stream.rtcEngine === 'cloudflare_sfu' ||
      stream.rtcEngine === 'builtin_webrtc'
        ? { rtcEngine: stream.rtcEngine }
        : {}),
      ...(typeof stream.agoraChannelName === 'string' && stream.agoraChannelName
        ? { agoraChannelName: stream.agoraChannelName.slice(0, 96) }
        : {}),
      sfuSessionId: typeof stream.sfuSessionId === 'string' ? stream.sfuSessionId : '',
      publishedTracks: Array.isArray(stream.publishedTracks)
        ? stream.publishedTracks.map((t: any) => ({
            trackName: String(t.trackName || ''),
            mid: t.mid ? String(t.mid) : '',
            kind: t.kind === 'audio' ? 'audio' : 'video',
          }))
        : [],
      isVideoOn: stream.isVideoOn !== false,
      isMicOn: stream.isMicOn !== false,
      durationMinutes: Number(stream.durationMinutes) || 0,
      moderatorIds: Array.isArray(stream.moderatorIds) ? stream.moderatorIds.slice(0, 10) : [],
      kickedUserIds: Array.isArray(stream.kickedUserIds) ? stream.kickedUserIds.slice(0, 100) : [],
      blockedUserIds: Array.isArray(stream.blockedUserIds) ? stream.blockedUserIds.slice(0, 100) : [],
      host: {
        id: stream.host?.id || '',
        uniqueId: stream.host?.uniqueId || stream.host?.id || '',
        displayName: stream.host?.displayName || 'Host',
        username: stream.host?.username || '',
        avatar: sanitizeAvatarString(stream.host?.avatar),
        level: Number(stream.host?.level ?? 0),
        vipTier: Number(stream.host?.vipTier ?? 0),
        isVerified: !!stream.host?.isVerified,
      },
      isHostPresent: stream.isHostPresent !== false,
      hostLeftAtMs: null,
      autoCloseAtMs: null,
      lastHeartbeat: serverTimestamp(),
      lastHeartbeatMs: stream.lastHeartbeatMs || nowMs,
      lastSeenAt: serverTimestamp(),
      lastSeenAtMs: stream.lastSeenAtMs || nowMs,
      broadcastSessionId:
        typeof stream.broadcastSessionId === 'string' && stream.broadcastSessionId.trim()
          ? stream.broadcastSessionId.trim().slice(0, 128)
          : undefined,
      broadcastStartedAtMs:
        typeof stream.broadcastStartedAtMs === 'number' && Number.isFinite(stream.broadcastStartedAtMs)
          ? stream.broadcastStartedAtMs
          : undefined,
      heartCountBaseline:
        typeof stream.heartCountBaseline === 'number' && Number.isFinite(stream.heartCountBaseline)
          ? Math.max(0, Math.floor(stream.heartCountBaseline))
          : undefined,
      hostGiftCoinsReceived:
        typeof stream.hostGiftCoinsReceived === 'number' && Number.isFinite(stream.hostGiftCoinsReceived)
          ? Math.max(0, stream.hostGiftCoinsReceived)
          : undefined,
      totalGiftCoins:
        typeof stream.totalGiftCoins === 'number' && Number.isFinite(stream.totalGiftCoins)
          ? Math.max(0, stream.totalGiftCoins)
          : undefined,
      updatedAt: new Date(nowMs).toISOString(),
      createdAt: stream.createdAt || new Date(nowMs).toISOString(),
    };

    const sanitizedPayload = stripUndefinedFields(sanitizedStream);
    const writePromise = setDoc(doc(db, 'liveStreams', stream.id), sanitizedPayload, { merge: true });
    try {
      await withFirestoreTimeout(writePromise, 10000, 'Live Stream sync');
    } catch (err) {
      if (isTransientFirestoreNetworkError(err)) {
        writePromise.catch((delayedErr) => {
          if (isFirestoreQuotaExceededError(delayedErr)) {
            notifyFirestoreQuotaExceeded();
          }
        });
        console.warn(
          `Transient Firestore delay syncing ${path}; queued live stream write will commit in background.`
        );
        return;
      }
      throw err;
    }
  } catch (error) {
    if (isFirestoreQuotaExceededError(error)) {
      notifyFirestoreQuotaExceeded();
      return;
    }
    handleBackgroundWriteError(error, OperationType.WRITE, path);
  }
}

/**
 * Update Live Stream fields (camera/mic state, moderation, viewerCount)
 */
export async function updateLiveStreamFields(streamId: string, fields: Record<string, any>) {
  if (!streamId || isFirestoreQuotaExceeded()) return;
  const path = `liveStreams/${streamId}`;
  try {
    await updateDoc(doc(db, 'liveStreams', streamId), stripUndefinedFields({
      ...fields,
      updatedAt: new Date().toISOString(),
    }));
  } catch (error: any) {
    if (error?.code === 'not-found') return;
    handleBackgroundWriteError(error, OperationType.UPDATE, path);
  }
}

/**
 * Heartbeat update so stale/crashed streams do not leave ghost cards
 */
export async function updateLiveStreamHeartbeat(streamId: string) {
  if (!streamId || isFirestoreQuotaExceeded()) return;
  const path = `liveStreams/${streamId}`;
  try {
    const nowMs = Date.now();
    await updateDoc(doc(db, 'liveStreams', streamId), {
      lastHeartbeat: serverTimestamp(),
      lastHeartbeatMs: nowMs,
      lastSeenAt: serverTimestamp(),
      lastSeenAtMs: nowMs,
      updatedAt: new Date(nowMs).toISOString(),
    });
  } catch (error: any) {
    if (error?.code === 'not-found') return;
    if (isFirestoreQuotaExceededError(error)) {
      notifyFirestoreQuotaExceeded();
      return;
    }
    if (error?.code === 'permission-denied') {
      handleFirestoreError(error, OperationType.UPDATE, path);
    }
    console.warn('Failed to send live stream heartbeat:', error);
  }
}

/**
 * Remove Live Stream from Firestore when host finishes broadcast
 */
export async function deleteLiveStreamFromFirestore(streamId: string) {
  if (!streamId) return;
  try {
    if (!isFirestoreQuotaExceeded()) {
      await updateDoc(doc(db, 'liveStreams', streamId), {
        isActive: false,
        endedAt: new Date().toISOString(),
      }).catch(() => {});
      // Wipe all chat comments, entry notices, and stale system signals BEFORE deleting parent doc
      // so the next Solo Live broadcast always starts completely fresh from zero.
      await clearLiveStreamMessages(streamId, true).catch(() => {});
    }
    await deleteDoc(doc(db, 'liveStreams', streamId));
  } catch (error) {
    if (isFirestoreQuotaExceededError(error)) {
      notifyFirestoreQuotaExceeded();
      return;
    }
    console.warn('Error deleting live stream from Firestore:', error);
  }
}

/**
 * Subscribe to real-time Live Streams list across all users/devices.
 * Strictly exposes 1 active broadcast card per host with a published SFU session,
 * using Firestore server timestamps so client clock skew never hides a fresh card.
 */
export function subscribeToLiveStreams(onUpdate: (streams: any[]) => void) {
  const path = 'liveStreams';
  const activeStreamsQuery = query(
    collection(db, 'liveStreams'),
    where('isActive', '==', true)
  );
  return onSnapshot(
    activeStreamsQuery,
    (snapshot) => {
      const now = Date.now();
      const myUid = auth.currentUser?.uid || '';
      const byHostId = new Map<string, any>();

      snapshot.docs.forEach((docSnap) => {
        const s: any = {
          id: docSnap.id,
          ...docSnap.data(),
        };
        const hostId = String(s.host?.id || '').trim();

        const hasActiveSession =
          (typeof s.sfuSessionId === 'string' && s.sfuSessionId.trim().length > 0) ||
          (typeof s.agoraChannelName === 'string' && s.agoraChannelName.trim().length > 0);
        if (
          !s.id ||
          isLegacyErrorCardId(s.id) ||
          !hostId ||
          s.isActive !== true ||
          !hasActiveSession ||
          isDiscoveryCardExpired(s, LIVE_STREAM_STALE_MS, now)
        ) {
          const veryStale = isDiscoveryCardExpired(s, LIVE_STREAM_STALE_MS * 2.5, now);
          if (
            myUid &&
            hostId === myUid &&
            !isFirestoreQuotaExceeded() &&
            (isLegacyErrorCardId(s.id) || s.isActive !== true || !hasActiveSession || veryStale)
          ) {
            deleteDoc(doc(db, 'liveStreams', s.id)).catch(() => {});
          }
          return;
        }

        const serverHeartbeatMs = getCardServerHeartbeatMs(s);
        const normalizedStream = {
          ...s,
          isHostPresent: s.isHostPresent !== false,
          hostLeftAtMs:
            typeof s.hostLeftAtMs === 'number' && Number.isFinite(s.hostLeftAtMs)
              ? s.hostLeftAtMs
              : null,
          autoCloseAtMs:
            typeof s.autoCloseAtMs === 'number' && Number.isFinite(s.autoCloseAtMs)
              ? s.autoCloseAtMs
              : null,
          _serverHeartbeatMs: serverHeartbeatMs,
        };

        const existing = byHostId.get(hostId);
        if (!existing) {
          byHostId.set(hostId, normalizedStream);
          return;
        }

        const canonicalId = getCanonicalLiveStreamId(hostId);
        const preferIncoming =
          s.id === canonicalId ||
          (existing.id !== canonicalId &&
            Number(s.lastSeenAtMs || 0) >= Number(existing.lastSeenAtMs || 0));

        if (preferIncoming) {
          if (myUid && hostId === myUid && existing.id !== s.id && !isFirestoreQuotaExceeded()) {
            deleteDoc(doc(db, 'liveStreams', existing.id)).catch(() => {});
          }
          byHostId.set(hostId, normalizedStream);
        } else if (myUid && hostId === myUid && !isFirestoreQuotaExceeded()) {
          deleteDoc(doc(db, 'liveStreams', s.id)).catch(() => {});
        }
      });

      onUpdate(Array.from(byHostId.values()));
    },
    (error) => {
      handleSnapshotListenerError(error, OperationType.LIST, path);
    }
  );
}

/**
 * Live Stream Comments Real-time Subscription
 */
export function subscribeToLiveStreamMessages(
  streamId: string,
  onUpdate: (msgs: any[]) => void
) {
  if (!streamId) {
    onUpdate([]);
    return () => {};
  }
  const path = `liveStreams/${streamId}/messages`;
  const messagesQuery = query(
    collection(db, 'liveStreams', streamId, 'messages'),
    orderBy('createdAt', 'desc'),
    limit(100)
  );
  return onSnapshot(
    messagesQuery,
    (snapshot) => {
      const list = snapshot.docs
        .map((item) => ({
          id: item.id,
          ...item.data(),
        }))
        .reverse();
      onUpdate(list);
    },
    (error) => {
      if (isFirestoreQuotaExceededError(error)) {
        notifyFirestoreQuotaExceeded();
        return;
      }
      if ((error as any)?.code === 'permission-denied') {
        handleSnapshotListenerError(error, OperationType.LIST, path);
        return;
      }
      console.warn('Live stream comments listener error:', error);
    }
  );
}

/**
 * Send comment to real-time Live Stream
 */
export async function sendLiveStreamMessage(streamId: string, message: any) {
  const uid = auth.currentUser?.uid;
  if (!streamId || !uid || isFirestoreQuotaExceeded()) return;
  const path = `liveStreams/${streamId}/messages`;
  try {
    await addDoc(
      collection(db, 'liveStreams', streamId, 'messages'),
      stripUndefinedFields({
        ...message,
        senderId: uid,
        createdAt: serverTimestamp(),
      })
    );
  } catch (error) {
    handleBackgroundWriteError(error, OperationType.CREATE, path);
  }
}

/**
 * Edit own live stream comment text in Firestore
 */
export async function updateLiveStreamMessageText(
  streamId: string,
  messageId: string,
  newText: string
): Promise<boolean> {
  const uid = auth.currentUser?.uid;
  const trimmed = String(newText || '').trim().slice(0, 2000);
  if (!streamId || !messageId || !uid || !trimmed || isFirestoreQuotaExceeded()) return false;
  try {
    await updateDoc(doc(db, 'liveStreams', streamId, 'messages', messageId), {
      text: trimmed,
      isEdited: true,
      editedAtMs: Date.now(),
    });
    return true;
  } catch (error) {
    console.warn('[LiveStream] Failed to edit message:', error);
    return false;
  }
}

/**
 * Delete a live stream comment (Author, Host, or Moderator)
 */
export async function deleteLiveStreamMessage(
  streamId: string,
  messageId: string
): Promise<boolean> {
  const uid = auth.currentUser?.uid;
  if (!streamId || !messageId || !uid || isFirestoreQuotaExceeded()) return false;
  try {
    await deleteDoc(doc(db, 'liveStreams', streamId, 'messages', messageId));
    return true;
  } catch (error) {
    console.warn('[LiveStream] Failed to delete message:', error);
    return false;
  }
}

/**
 * Host or Moderator clears chat messages in a Solo Live stream.
 * Pass includeSystemSignals = true when closing or starting a fresh broadcast.
 */
export async function clearLiveStreamMessages(
  streamId: string,
  includeSystemSignals = false
): Promise<boolean> {
  const uid = auth.currentUser?.uid;
  if (!streamId || !uid || isFirestoreQuotaExceeded()) return false;
  try {
    const snap = await getDocs(collection(db, 'liveStreams', streamId, 'messages'));
    if (snap.empty) return true;
    const docsToDelete = includeSystemSignals
      ? snap.docs
      : snap.docs.filter((d) => !d.data()?.isSystemSignal);
    if (docsToDelete.length === 0) return true;
    const CHUNK_SIZE = 450;
    for (let i = 0; i < docsToDelete.length; i += CHUNK_SIZE) {
      const chunk = docsToDelete.slice(i, i + CHUNK_SIZE);
      const batch = writeBatch(db);
      chunk.forEach((d) => batch.delete(d.ref));
      await batch.commit();
    }
    return true;
  } catch (error) {
    console.warn('[LiveStream] Failed to clear chat messages:', error);
    return false;
  }
}

export async function joinLiveStreamViewer(streamId: string, viewer: any) {
  if (!streamId || !auth.currentUser?.uid || isFirestoreQuotaExceeded()) return;
  const uid = auth.currentUser.uid;
  const path = `liveStreams/${streamId}/viewers/${uid}`;
  try {
    const nowMs = Date.now();
    await setDoc(
      doc(db, 'liveStreams', streamId, 'viewers', uid),
      stripUndefinedFields({
        id: uid,
        uniqueId: viewer?.uniqueId || uid,
        username: viewer?.username || viewer?.displayName || 'viewer',
        displayName: viewer?.displayName || 'Viewer',
        avatar: sanitizeAvatarString(viewer?.avatar),
        level: Number(viewer?.level ?? 0),
        vipTier: Number(viewer?.vipTier ?? 0),
        countryFlag: viewer?.countryFlag,
        isVerified: !!viewer?.isVerified,
        isHost: !!viewer?.isHost,
        joinedAtMs: viewer?.joinedAtMs || nowMs,
        lastSeenAt: serverTimestamp(),
        lastSeenAtMs: nowMs,
      }),
      { merge: true }
    );
  } catch (error: any) {
    if (isFirestoreQuotaExceededError(error)) {
      notifyFirestoreQuotaExceeded();
      return;
    }
    if (error?.code === 'permission-denied') {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  }
}

export async function leaveLiveStreamViewer(streamId: string, userId?: string) {
  const uid = userId || auth.currentUser?.uid;
  if (!streamId || !uid || isFirestoreQuotaExceeded()) return;
  try {
    await deleteDoc(doc(db, 'liveStreams', streamId, 'viewers', uid));
  } catch (error) {
    if (isFirestoreQuotaExceededError(error)) {
      notifyFirestoreQuotaExceeded();
    }
  }
}

export function subscribeToLiveStreamViewers(
  streamId: string,
  onUpdate: (viewers: any[]) => void
) {
  if (!streamId) return () => {};
  const viewersRef = collection(db, 'liveStreams', streamId, 'viewers');
  return onSnapshot(
    viewersRef,
    (snapshot) => {
      const now = Date.now();
      const active = snapshot.docs
        .map((d) => ({ id: d.id, ...(d.data() as any) }))
        .filter((v) => {
          const seenMs =
            typeof v.lastSeenAt?.toMillis === 'function'
              ? v.lastSeenAt.toMillis()
              : typeof v.lastSeenAtMs === 'number'
                ? v.lastSeenAtMs
                : now;
          return now - seenMs <= 75_000;
        });
      onUpdate(active);
    },
    (error) => {
      console.warn('Live viewers subscription warning:', error);
    }
  );
}

// =========================================================================
// ACCOUNT DEACTIVATION, 15-DAY PERMANENT DELETION & RECOVERY HELPERS
// =========================================================================

export const FIFTEEN_DAYS_MS = 15 * 24 * 60 * 60 * 1000;

function sanitizeDeletionReason(reason?: string): string {
  return String(reason || '').trim().slice(0, 500);
}

/**
 * Temporarily deactivate user account (never deleted, unlimited recovery window).
 */
export async function submitAccountDeactivationFirestore(
  user: {
    id: string;
    uniqueId?: string;
    username?: string;
    displayName?: string;
    email?: string;
    avatar?: string;
  },
  reason?: string
): Promise<{ deactivatedAt: string }> {
  const uid = auth.currentUser?.uid || user.id;
  if (!uid) throw new Error('Authenticated user required to deactivate account.');

  const nowIso = new Date().toISOString();
  const cleanReason = sanitizeDeletionReason(reason);
  const userPath = `users/${uid}`;
  const reqPath = `accountDeletionRequests/${uid}`;

  try {
    await setDoc(
      doc(db, 'users', uid),
      stripUndefinedFields({
        accountStatus: 'deactivated',
        deactivatedAt: nowIso,
        deletionRequestedAt: null,
        scheduledPermanentDeletionAt: null,
        deletionOtpVerifiedAt: null,
        deletionReason: cleanReason,
        updatedAt: nowIso,
      }),
      { merge: true }
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, userPath);
  }

  try {
    const reqDoc = stripUndefinedFields({
      uid,
      uniqueId: String(user.uniqueId || uid).slice(0, 64),
      username: String(user.username || 'user').slice(0, 64),
      displayName: String(user.displayName || 'Alpha Mate User').slice(0, 128),
      email: String(auth.currentUser?.email || user.email || '').toLowerCase().slice(0, 128),
      avatar: sanitizeAvatarString(user.avatar),
      type: 'deactivation',
      status: 'deactivated',
      otpVerified: false,
      requestedAt: nowIso,
      reason: cleanReason,
      updatedAt: nowIso,
    });
    await setDoc(doc(db, 'accountDeletionRequests', uid), reqDoc);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, reqPath);
  }

  return { deactivatedAt: nowIso };
}

/**
 * Submit OTP-verified Permanent Account Deletion request into Official 15-Day Pending Queue.
 */
export async function submitPermanentDeletionRequestFirestore(
  user: {
    id: string;
    uniqueId?: string;
    username?: string;
    displayName?: string;
    email?: string;
    avatar?: string;
  },
  otpVerifiedAt: string,
  reason?: string
): Promise<{ requestedAt: string; scheduledPermanentDeletionAt: string }> {
  const uid = auth.currentUser?.uid || user.id;
  if (!uid) throw new Error('Authenticated user required to request permanent account deletion.');
  if (!otpVerifiedAt) throw new Error('Email OTP verification is required before requesting permanent deletion.');

  const nowMs = Date.now();
  const nowIso = new Date(nowMs).toISOString();
  const scheduledIso = new Date(nowMs + FIFTEEN_DAYS_MS).toISOString();
  const cleanReason = sanitizeDeletionReason(reason);
  const userPath = `users/${uid}`;
  const reqPath = `accountDeletionRequests/${uid}`;

  try {
    await setDoc(
      doc(db, 'users', uid),
      stripUndefinedFields({
        accountStatus: 'pending_deletion',
        deletionRequestedAt: nowIso,
        scheduledPermanentDeletionAt: scheduledIso,
        deletionOtpVerifiedAt: otpVerifiedAt,
        deletionReason: cleanReason,
        updatedAt: nowIso,
      }),
      { merge: true }
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, userPath);
  }

  try {
    const reqDoc = stripUndefinedFields({
      uid,
      uniqueId: String(user.uniqueId || uid).slice(0, 64),
      username: String(user.username || 'user').slice(0, 64),
      displayName: String(user.displayName || 'Alpha Mate User').slice(0, 128),
      email: String(auth.currentUser?.email || user.email || '').toLowerCase().slice(0, 128),
      avatar: sanitizeAvatarString(user.avatar),
      type: 'permanent_delete',
      status: 'pending_official_deletion',
      otpVerified: true,
      otpVerifiedAt,
      requestedAt: nowIso,
      scheduledPermanentDeletionAt: scheduledIso,
      reason: cleanReason,
      updatedAt: nowIso,
    });
    await setDoc(doc(db, 'accountDeletionRequests', uid), reqDoc);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, reqPath);
  }

  return {
    requestedAt: nowIso,
    scheduledPermanentDeletionAt: scheduledIso,
  };
}

/**
 * Fetch a user's current deactivation/deletion request document.
 */
export async function getAccountDeletionRequestFirestore(uid: string) {
  if (!uid) return null;
  const path = `accountDeletionRequests/${uid}`;
  try {
    const snap = await getDoc(doc(db, 'accountDeletionRequests', uid));
    return snap.exists() ? snap.data() : null;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

/**
 * Recover a deactivated account (any time) or a pending permanent deletion account (within 15 days).
 */
export async function recoverAccountLifecycleFirestore(user: {
  id: string;
  uniqueId?: string | null;
  username?: string | null;
  displayName?: string | null;
  email?: string | null;
  avatar?: string | null;
  accountStatus?: string | null;
  deletionRequestedAt?: string | null;
  scheduledPermanentDeletionAt?: string | null;
}): Promise<{ reactivatedAt: string }> {
  const uid = auth.currentUser?.uid || user.id;
  if (!uid) throw new Error('Authenticated user required to recover account.');

  const existingReq = await getAccountDeletionRequestFirestore(uid).catch(() => null);
  const scheduledIso = existingReq?.scheduledPermanentDeletionAt || user.scheduledPermanentDeletionAt;
  const effectiveStatus = existingReq?.status || user.accountStatus;

  if (effectiveStatus === 'permanently_deleted') {
    throw new Error('This account has already been permanently deleted and can no longer be recovered.');
  }

  if (
    (effectiveStatus === 'pending_official_deletion' || user.accountStatus === 'pending_deletion') &&
    scheduledIso
  ) {
    const deadlineMs = Date.parse(scheduledIso);
    if (Number.isFinite(deadlineMs) && Date.now() >= deadlineMs) {
      throw new Error(
        'The 15-day recovery window has expired. This account is queued for final permanent removal and cannot be recovered.'
      );
    }
  }

  const nowIso = new Date().toISOString();
  const userPath = `users/${uid}`;
  const reqPath = `accountDeletionRequests/${uid}`;

  try {
    await setDoc(
      doc(db, 'users', uid),
      stripUndefinedFields({
        accountStatus: 'active',
        reactivatedAt: nowIso,
        deactivatedAt: null,
        deletionRequestedAt: null,
        scheduledPermanentDeletionAt: null,
        deletionOtpVerifiedAt: null,
        updatedAt: nowIso,
      }),
      { merge: true }
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, userPath);
  }

  try {
    const reqDoc = stripUndefinedFields({
      uid,
      uniqueId: String(existingReq?.uniqueId || user.uniqueId || uid).slice(0, 64),
      username: String(existingReq?.username || user.username || 'user').slice(0, 64),
      displayName: String(existingReq?.displayName || user.displayName || 'Alpha Mate User').slice(0, 128),
      email: String(existingReq?.email || auth.currentUser?.email || user.email || '').toLowerCase().slice(0, 128),
      avatar: sanitizeAvatarString(existingReq?.avatar || user.avatar),
      type: existingReq?.type === 'permanent_delete' ? 'permanent_delete' : 'deactivation',
      status: 'recovered',
      otpVerified: Boolean(existingReq?.otpVerified),
      ...(existingReq?.otpVerifiedAt ? { otpVerifiedAt: existingReq.otpVerifiedAt } : {}),
      requestedAt: existingReq?.requestedAt || user.deletionRequestedAt || nowIso,
      recoveredAt: nowIso,
      processedBy: 'user_self_recovery',
      updatedAt: nowIso,
    });
    await setDoc(doc(db, 'accountDeletionRequests', uid), reqDoc);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, reqPath);
  }

  return { reactivatedAt: nowIso };
}

/**
 * Real-time subscription for Official Admin Dashboard deletion queue.
 */
export function subscribeToAccountDeletionRequests(onUpdate: (items: any[]) => void) {
  const path = 'accountDeletionRequests';
  const q = query(collection(db, 'accountDeletionRequests'), orderBy('updatedAt', 'desc'), limit(200));
  return onSnapshot(
    q,
    (snapshot) => {
      const items = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
      onUpdate(items);
    },
    (error) => {
      handleSnapshotListenerError(error, OperationType.LIST, path);
    }
  );
}

/**
 * Official Admin action: restore a user account or mark an expired request as permanently deleted.
 */
export async function adminProcessAccountDeletionRequest(
  reqItem: {
    uid: string;
    uniqueId?: string | null;
    username?: string | null;
    displayName: string;
    email: string;
    avatar?: string | null;
    type: 'deactivation' | 'permanent_delete';
    otpVerified?: boolean | null;
    otpVerifiedAt?: string | null;
    requestedAt: string;
    scheduledPermanentDeletionAt?: string | null;
  },
  action: 'restore' | 'finalize'
): Promise<void> {
  const uid = reqItem.uid;
  const nowIso = new Date().toISOString();
  const adminEmail = auth.currentUser?.email || 'official_admin';

  if (action === 'restore') {
    await setDoc(
      doc(db, 'users', uid),
      stripUndefinedFields({
        accountStatus: 'active',
        reactivatedAt: nowIso,
        deactivatedAt: null,
        deletionRequestedAt: null,
        scheduledPermanentDeletionAt: null,
        deletionOtpVerifiedAt: null,
        updatedAt: nowIso,
      }),
      { merge: true }
    );
    await setDoc(
      doc(db, 'accountDeletionRequests', uid),
      stripUndefinedFields({
        uid,
        uniqueId: reqItem.uniqueId || uid,
        username: reqItem.username || 'user',
        displayName: String(reqItem.displayName || 'Alpha Mate User').slice(0, 128),
        email: String(reqItem.email || '').toLowerCase().slice(0, 128),
        avatar: sanitizeAvatarString(reqItem.avatar || undefined),
        type: reqItem.type,
        status: 'recovered',
        otpVerified: Boolean(reqItem.otpVerified),
        ...(reqItem.otpVerifiedAt ? { otpVerifiedAt: reqItem.otpVerifiedAt } : {}),
        requestedAt: reqItem.requestedAt || nowIso,
        recoveredAt: nowIso,
        processedBy: adminEmail,
        updatedAt: nowIso,
      })
    );
    return;
  }

  await setDoc(
    doc(db, 'users', uid),
    stripUndefinedFields({
      accountStatus: 'permanently_deleted',
      updatedAt: nowIso,
    }),
    { merge: true }
  );
  await setDoc(
    doc(db, 'accountDeletionRequests', uid),
    stripUndefinedFields({
      uid,
      uniqueId: reqItem.uniqueId || uid,
      username: reqItem.username || 'user',
      displayName: String(reqItem.displayName || 'Alpha Mate User').slice(0, 128),
      email: String(reqItem.email || '').toLowerCase().slice(0, 128),
      avatar: sanitizeAvatarString(reqItem.avatar || undefined),
      type: 'permanent_delete',
      status: 'permanently_deleted',
      otpVerified: Boolean(reqItem.otpVerified),
      ...(reqItem.otpVerifiedAt ? { otpVerifiedAt: reqItem.otpVerifiedAt } : {}),
      requestedAt: reqItem.requestedAt || nowIso,
      ...(reqItem.scheduledPermanentDeletionAt
        ? { scheduledPermanentDeletionAt: reqItem.scheduledPermanentDeletionAt }
        : {}),
      permanentlyDeletedAt: nowIso,
      processedBy: adminEmail,
      updatedAt: nowIso,
    })
  );
}

// =========================================================================
// REAL-TIME USER NOTIFICATIONS & PREFERENCES
// =========================================================================

const FIRESTORE_VALID_ID_RE = /^[a-zA-Z0-9_-]{1,128}$/;

function formatNotificationTimestamp(ms?: number): string {
  if (!ms || !Number.isFinite(ms)) return 'Just now';
  const diff = Date.now() - ms;
  if (diff < 60_000) return 'Just now';
  const mins = Math.floor(diff / 60_000);
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return new Date(ms).toLocaleDateString();
}

export async function updateUserNotificationPreferencesFirestore(
  userId: string,
  preferences: { enabled: boolean; categories: Record<string, boolean>; updatedAt?: string }
): Promise<void> {
  if (!userId || !FIRESTORE_VALID_ID_RE.test(userId)) return;
  const path = `users/${userId}`;
  try {
    await setDoc(
      doc(db, 'users', userId),
      {
        notificationPreferences: {
          enabled: Boolean(preferences.enabled),
          categories: { ...preferences.categories },
          updatedAt: preferences.updatedAt || new Date().toISOString(),
        },
        updatedAt: new Date().toISOString(),
      },
      { merge: true }
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export interface SendNotificationParams {
  recipientId: string;
  type:
    | 'live_on'
    | 'live_invite'
    | 'party_invite'
    | 'friend_request'
    | 'follow'
    | 'gift'
    | 'comment'
    | 'message'
    | 'like'
    | 'pk_invite'
    | 'wallet'
    | 'agency'
    | 'system'
    | 'admin_action'
    | 'admin_warning'
    | 'moderation'
    | 'verification'
    | 'account_blocked'
    | 'account_suspended'
    | 'live_restricted'
    | 'party_restricted'
    | 'access_restored';
  category?: string;
  title: string;
  message: string;
  senderName?: string;
  senderAvatar?: string;
  screen?: string;
  tab?: string;
  roomId?: string;
  streamId?: string;
  reelId?: string;
  chatId?: string;
}

const VALID_NOTIFICATION_TYPES = new Set<SendNotificationParams['type']>([
  'live_on',
  'live_invite',
  'party_invite',
  'friend_request',
  'follow',
  'gift',
  'comment',
  'message',
  'like',
  'pk_invite',
  'wallet',
  'agency',
  'system',
  'admin_action',
  'admin_warning',
  'moderation',
  'verification',
  'account_blocked',
  'account_suspended',
  'live_restricted',
  'party_restricted',
  'access_restored',
]);

export async function sendFirestoreNotification(
  params: SendNotificationParams
): Promise<string | null> {
  if (isFirestoreQuotaExceeded()) return null;
  const senderUid = String(auth.currentUser?.uid || '').trim();
  const recipientId = String(params.recipientId || '').trim();
  if (
    !senderUid ||
    !recipientId ||
    !FIRESTORE_VALID_ID_RE.test(senderUid) ||
    !FIRESTORE_VALID_ID_RE.test(recipientId)
  ) {
    return null;
  }

  const nowMs = Date.now();
  const nowIso = new Date(nowMs).toISOString();
  const notifId = `n_${nowMs}_${Math.random().toString(36).slice(2, 8)}`;
  const path = `users/${recipientId}/notifications/${notifId}`;

  const safeType = VALID_NOTIFICATION_TYPES.has(params.type) ? params.type : 'system';
  const safeSenderName =
    String(params.senderName || auth.currentUser?.displayName || 'Alpha Mate User')
      .trim()
      .slice(0, 128) || 'Alpha Mate User';
  const rawAvatar = sanitizeAvatarString(params.senderAvatar || auth.currentUser?.photoURL || undefined);
  const safeAvatar =
    rawAvatar.length <= 65000
      ? rawAvatar
      : 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80';
  const safeTitle = String(params.title || '').trim().slice(0, 160) || 'Alpha Mate';
  const safeMessage =
    String(params.message || '').trim().slice(0, 600) || 'New activity on Alpha Mate.';
  const trimOpt = (val: string | undefined, maxLen: number) => {
    const trimmed = typeof val === 'string' ? val.trim() : '';
    return trimmed ? trimmed.slice(0, maxLen) : undefined;
  };

  const payload = stripUndefinedFields({
    recipientId,
    senderId: senderUid,
    senderName: safeSenderName,
    senderAvatar: safeAvatar,
    type: safeType,
    category: trimOpt(params.category, 64),
    title: safeTitle,
    message: safeMessage,
    screen: trimOpt(params.screen, 64),
    tab: trimOpt(params.tab, 64),
    roomId: trimOpt(params.roomId, 128),
    streamId: trimOpt(params.streamId, 128),
    reelId: trimOpt(params.reelId, 128),
    chatId: trimOpt(params.chatId, 128),
    isRead: false,
    createdAt: nowIso,
    createdAtMs: nowMs,
  });

  try {
    await setDoc(doc(db, 'users', recipientId, 'notifications', notifId), payload);
    return notifId;
  } catch (error) {
    handleBackgroundWriteError(error, OperationType.CREATE, path);
    return null;
  }
}

export function subscribeToUserNotifications(
  userId: string,
  onUpdate: (items: any[]) => void
) {
  const activeUser = auth.currentUser;
  const normalizedEmail = String(activeUser?.email || '').trim().toLowerCase();
  const isOfficialAdminUser =
    Boolean(activeUser?.emailVerified) &&
    (normalizedEmail === 'alphamateapp@gmail.com' || normalizedEmail === 'faiziromeo102@gmail.com');
  if (!userId || !activeUser?.uid || (activeUser.uid !== userId && !isOfficialAdminUser)) {
    onUpdate([]);
    return () => {};
  }
  const path = `users/${userId}/notifications`;
  // Query without strict orderBy('createdAtMs') so documents written by the existing Admin Panel
  // using Firestore Timestamp `createdAt` or `timestamp` are never silently excluded.
  const q = query(
    collection(db, 'users', userId, 'notifications'),
    limit(150)
  );

  let disposed = false;
  let retriedAfterTokenRefresh = false;
  let activeUnsub: (() => void) | null = null;

  const attach = () => {
    if (disposed) return;
    activeUnsub = onSnapshot(
      q,
      (snapshot) => {
        const list = snapshot.docs
          .map((docSnap) =>
            normalizeNotificationDocument(
              docSnap.id,
              docSnap.data() as Record<string, any>,
              'notifications'
            )
          )
          .sort((a, b) => (b.createdAtMs || 0) - (a.createdAtMs || 0));
        onUpdate(list);
      },
      (error) => {
        if (disposed) return;
        const currentAuthUser = auth.currentUser;
        if (isPermissionDeniedError(error) && currentAuthUser && !retriedAfterTokenRefresh) {
          retriedAfterTokenRefresh = true;
          currentAuthUser
            .getIdToken(true)
            .then(() => {
              if (!disposed && auth.currentUser?.uid === currentAuthUser.uid) {
                attach();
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
      }
    );
  };

  attach();

  return () => {
    disposed = true;
    try {
      activeUnsub?.();
    } catch {
      // ignore cleanup error
    }
    activeUnsub = null;
  };
}

export async function markFirestoreNotificationRead(
  userId: string,
  notificationId: string
): Promise<void> {
  if (!userId || !notificationId || isFirestoreQuotaExceeded()) return;
  const path = `users/${userId}/notifications/${notificationId}`;
  try {
    await updateDoc(doc(db, 'users', userId, 'notifications', notificationId), {
      isRead: true,
      readAt: new Date().toISOString(),
    });
  } catch (error: any) {
    if (error?.code === 'not-found') return;
    handleBackgroundWriteError(error, OperationType.UPDATE, path);
  }
}

export async function markAllFirestoreNotificationsRead(
  userId: string,
  notificationIds: string[]
): Promise<void> {
  if (!userId || notificationIds.length === 0 || isFirestoreQuotaExceeded()) return;
  const readAt = new Date().toISOString();
  const batch = writeBatch(db);
  notificationIds.slice(0, 100).forEach((id) => {
    if (FIRESTORE_VALID_ID_RE.test(id)) {
      batch.update(doc(db, 'users', userId, 'notifications', id), {
        isRead: true,
        readAt,
      });
    }
  });
  try {
    await batch.commit();
  } catch (error) {
    handleBackgroundWriteError(error, OperationType.WRITE, `users/${userId}/notifications`);
  }
}

export async function fetchBroadcastRecipientIds(
  excludeUid: string,
  maxUsers: number = 30
): Promise<string[]> {
  if (!auth.currentUser?.uid) return [];
  try {
    const snap = await getDocs(query(collection(db, 'users'), limit(maxUsers + 5)));
    return snap.docs
      .map((d) => d.id)
      .filter((id) => id !== excludeUid && FIRESTORE_VALID_ID_RE.test(id))
      .slice(0, maxUsers);
  } catch (err) {
    console.warn('Could not query broadcast notification recipients:', err);
    return [];
  }
}

// =========================================================================
// 60/40 GIFTING ECONOMY (60% HOST DIAMONDS + 40% APP REVENUE SHARE)
// =========================================================================

export interface SixtyFortyGiftInput {
  senderId: string;
  senderName: string;
  senderAvatar?: string;
  recipientId: string;
  recipientName: string;
  giftId: string;
  giftName: string;
  giftIcon: string;
  unitCoins: number;
  quantity: number;
  context: 'live' | 'party' | 'moments' | 'pk' | 'demo';
  roomId?: string;
  streamId?: string;
  reelId?: string;
  txId?: string;
  idempotencyKey?: string;
}

export interface SixtyFortyGiftResult {
  txId: string;
  totalCoins: number;
  hostDiamonds: number;
  appShareCoins: number;
  creditedHostFirestore: boolean;
  idempotentReplay?: boolean;
  senderNextCoins?: number;
  senderNextDiamonds?: number;
  recipientNextDiamonds?: number;
  senderNextXp?: number;
  senderNextTotalCoinsSpent?: number;
  senderNextLevel?: number;
  senderNextVipTier?: number;
  senderNextNextLevelXp?: number;
  leveledUp?: boolean;
  vipUnlocked?: boolean;
}

export async function executeSixtyFortyGiftTransaction(
  input: SixtyFortyGiftInput
): Promise<SixtyFortyGiftResult> {
  const split = calculateSixtyFortyGiftSplit(input.unitCoins, input.quantity);
  const { unitCoins, quantity: qty, totalCoins, recipientEarnings: hostDiamonds, platformShare: appShareCoins } = split;

  const nowMs = Date.now();
  const nowIso = new Date(nowMs).toISOString();
  const txId = input.txId
    ? buildIdempotentTxId('gift', input.txId)
    : buildIdempotentTxId('gift', input.idempotencyKey);

  const authUid = auth.currentUser?.uid;
  if (!authUid) {
    throw new Error('You must be signed in to send gifts.');
  }
  if (isFirestoreQuotaExceeded()) {
    throw new Error('Service temporarily busy (database quota). Please try again shortly.');
  }

  let recipientId = String(input.recipientId || '').trim();
  // If a caller accidentally passes a user's display uniqueId (e.g. "AM_123456"), resolve it to the canonical Firestore UID.
  if (recipientId && recipientId !== authUid && /^AM_/i.test(recipientId)) {
    try {
      const q = query(collection(db, 'users'), where('uniqueId', '==', recipientId), limit(1));
      const snap = await getDocs(q);
      if (!snap.empty) {
        recipientId = snap.docs[0].id;
      }
    } catch {
      // Fall through and handle gracefully inside the transaction
    }
  }

  const hasValidRecipientDocId = Boolean(recipientId) && FIRESTORE_VALID_ID_RE.test(recipientId);
  const isSelfRecipient = hasValidRecipientDocId && recipientId === authUid;

  let creditedHostFirestore = false;
  let idempotentReplay = false;
  let senderNextCoins: number | undefined;
  let senderNextDiamonds: number | undefined;
  let recipientNextDiamonds: number | undefined;
  let senderNextXp: number | undefined;
  let senderNextTotalCoinsSpent: number | undefined;
  let senderNextLevel: number | undefined;
  let senderNextVipTier: number | undefined;
  let senderNextNextLevelXp: number | undefined;
  let leveledUp = false;
  let vipUnlocked = false;

  const senderRef = doc(db, 'users', authUid);
  const recipientRef = hasValidRecipientDocId ? doc(db, 'users', recipientId) : null;
  const giftTxRef = doc(db, 'giftTransactions', txId);
  const recipientWalletTxRef = hasValidRecipientDocId
    ? doc(db, 'users', recipientId, 'walletTransactions', txId)
    : null;
  const senderWalletTxId = `${txId}_sent`.slice(0, 128);
  const senderWalletTxRef = doc(db, 'users', authUid, 'walletTransactions', senderWalletTxId);

  try {
    await runSerializedTransactionWithRetry(`gift_tx_${authUid}`, async (transaction) => {
      // Idempotency guard: check sender's own walletTransactions entry (always readable by owner)
      // and the global giftTransactions ledger so duplicate retries never debit or credit twice.
      const existingSenderWalletTxSnap = await transaction.get(senderWalletTxRef);
      if (existingSenderWalletTxSnap.exists()) {
        idempotentReplay = true;
        return;
      }

      if (hasValidRecipientDocId) {
        const existingTxSnap = await transaction.get(giftTxRef);
        if (existingTxSnap.exists()) {
          idempotentReplay = true;
          creditedHostFirestore = true;
          return;
        }
      }

      const senderSnap = await transaction.get(senderRef);
      if (!senderSnap.exists()) {
        throw new Error('Sender wallet account was not found in Firestore.');
      }

      const recipientSnap = isSelfRecipient
        ? senderSnap
        : recipientRef
        ? await transaction.get(recipientRef)
        : null;

      const senderData = senderSnap.data() as Record<string, any>;
      const currentSenderCoins = Math.max(0, Math.floor(Number(senderData.coins ?? 0) || 0));
      const rawSenderDiamonds =
        typeof senderData.diamonds === 'number' && Number.isFinite(senderData.diamonds)
          ? senderData.diamonds
          : 0;

      if (currentSenderCoins < totalCoins) {
        throw new Error(
          `Insufficient Gifting Wallet coins. Required: ${totalCoins.toLocaleString()}, Available: ${currentSenderCoins.toLocaleString()}.`
        );
      }

      senderNextCoins = currentSenderCoins - totalCoins;

      // Authoritative Level (0..100) & VIP (0..12) progression from every gift coin spent
      const progression = calculateGiftProgression({
        currentTotalCoinsSpent: senderData.totalCoinsSpent,
        currentXp: senderData.xp,
        currentLevel: senderData.level,
        currentVipTier: senderData.vipTier,
        coinsAdded: totalCoins,
      });
      senderNextXp = progression.nextXp;
      senderNextTotalCoinsSpent = progression.nextTotalCoinsSpent;
      senderNextLevel = progression.nextLevel;
      senderNextVipTier = progression.nextVipTier;
      senderNextNextLevelXp = progression.nextLevelXp;
      leveledUp = progression.leveledUp;
      vipUnlocked = progression.vipUnlocked;

      const cleanGiftIcon = String(input.giftIcon || '🎁').slice(0, 512);
      const cleanGiftName = String(input.giftName || 'Gift').slice(0, 128);
      const cleanGiftId = String(input.giftId || 'gift').slice(0, 128);
      const cleanSenderName = String(input.senderName || senderData.displayName || 'Alpha Mate User').slice(0, 128);
      const recipientExists = Boolean(recipientSnap && recipientSnap.exists());
      const recipientData = recipientExists ? (recipientSnap!.data() as Record<string, any>) : null;
      const cleanRecipientName = String(
        input.recipientName || recipientData?.displayName || 'Creator'
      ).slice(0, 128);
      const safeRecipientIdForLog = (recipientId || 'host').slice(0, 128);

      const senderProgressionUpdate = {
        coins: senderNextCoins,
        xp: progression.nextXp,
        totalCoinsSpent: progression.nextTotalCoinsSpent,
        level: progression.nextLevel,
        vipTier: progression.nextVipTier,
        nextLevelXp: progression.nextLevelXp,
        updatedAt: nowIso,
      };

      if (recipientExists && recipientData && recipientRef && recipientWalletTxRef) {
        // Use exact numeric `diamonds` field so `recipientNextDiamonds` matches firestore.rules equality check
        const rawRecipientDiamonds =
          typeof recipientData.diamonds === 'number' && Number.isFinite(recipientData.diamonds)
            ? recipientData.diamonds
            : 0;
        recipientNextDiamonds = rawRecipientDiamonds + hostDiamonds;

        // 1. Atomic immutable 60/40 Gift Ledger document
        const ledgerPayload = stripUndefinedFields({
          id: txId,
          senderId: authUid,
          senderName: cleanSenderName,
          recipientId,
          recipientName: cleanRecipientName,
          giftId: cleanGiftId,
          giftName: cleanGiftName,
          giftIcon: cleanGiftIcon,
          unitCoins,
          quantity: qty,
          totalCoins,
          hostDiamonds,
          appShareCoins,
          context: input.context,
          roomId: input.roomId ? String(input.roomId).slice(0, 128) : undefined,
          streamId: input.streamId ? String(input.streamId).slice(0, 128) : undefined,
          reelId: input.reelId ? String(input.reelId).slice(0, 128) : undefined,
          status: 'completed',
          createdAt: nowIso,
          createdAtMs: nowMs,
        });
        transaction.set(giftTxRef, ledgerPayload);

        // 2. Debit sender Gifting Wallet (`coins`) + update Level/VIP/XP & credit recipient Earnings Wallet (`diamonds`, 60%)
        if (isSelfRecipient) {
          senderNextDiamonds = recipientNextDiamonds;
          transaction.update(senderRef, {
            ...senderProgressionUpdate,
            diamonds: recipientNextDiamonds,
            lastGiftCreditTxId: txId,
          });
        } else {
          senderNextDiamonds = rawSenderDiamonds;
          transaction.update(senderRef, senderProgressionUpdate);
          transaction.update(recipientRef, {
            diamonds: recipientNextDiamonds,
            lastGiftCreditTxId: txId,
            updatedAt: nowIso,
          });
        }

        // 3. Recipient immutable Earnings Wallet ledger entry (60% share -> Earnings Wallet)
        const recipientTxTitle = `60% Gift Earnings: ${qty > 1 ? `${qty}x ` : ''}${cleanGiftName} from ${cleanSenderName}`.slice(
          0,
          240
        );
        transaction.set(
          recipientWalletTxRef,
          stripUndefinedFields({
            id: txId,
            userId: recipientId,
            type: 'gift_received',
            direction: 'credit',
            currency: 'diamonds',
            walletType: 'earnings',
            amount: hostDiamonds,
            balanceBefore: Math.max(0, rawRecipientDiamonds),
            balanceAfter: Math.max(0, recipientNextDiamonds),
            grossGiftCoins: totalCoins,
            platformShareCoins: appShareCoins,
            source: `gift_${input.context}`.slice(0, 64),
            senderId: authUid,
            senderUid: authUid,
            senderName: cleanSenderName,
            recipientId,
            recipientName: cleanRecipientName,
            giftId: cleanGiftId,
            giftName: cleanGiftName,
            giftIcon: cleanGiftIcon,
            quantity: qty,
            referenceId: txId,
            title: recipientTxTitle,
            status: 'completed',
            createdAt: nowIso,
            createdAtMs: nowMs,
          })
        );

        creditedHostFirestore = true;
      } else {
        // Recipient is a non-Firestore target (e.g. PK synthetic side / legacy ID):
        // STILL atomically deduct sender coins and persist Level/VIP/XP so free gifting is impossible.
        senderNextDiamonds = rawSenderDiamonds;
        transaction.update(senderRef, senderProgressionUpdate);
        creditedHostFirestore = false;
      }

      // 4. Sender immutable Gifting Wallet ledger entry (100% coin spend)
      const senderTxTitle = `Sent ${qty > 1 ? `${qty}x ` : ''}${cleanGiftName} to ${cleanRecipientName}`.slice(
        0,
        240
      );
      transaction.set(
        senderWalletTxRef,
        stripUndefinedFields({
          id: senderWalletTxId,
          userId: authUid,
          type: 'gift_sent',
          direction: 'debit',
          currency: 'coins',
          walletType: 'gifting',
          amount: totalCoins,
          balanceBefore: currentSenderCoins,
          balanceAfter: senderNextCoins,
          grossGiftCoins: totalCoins,
          platformShareCoins: appShareCoins,
          source: `gift_${input.context}`.slice(0, 64),
          senderId: authUid,
          senderUid: authUid,
          senderName: cleanSenderName,
          recipientId: safeRecipientIdForLog,
          recipientName: cleanRecipientName,
          giftId: cleanGiftId,
          giftName: cleanGiftName,
          giftIcon: cleanGiftIcon,
          quantity: qty,
          referenceId: txId,
          title: senderTxTitle,
          status: 'completed',
          createdAt: nowIso,
          createdAtMs: nowMs,
        })
      );
    });
  } catch (error) {
    if (isFirestoreQuotaExceededError(error)) {
      notifyFirestoreQuotaExceeded();
      throw new Error('Database quota reached while processing gift. Please try again shortly.');
    }
    if (
      error instanceof Error &&
      (error.message.includes('Insufficient Gifting Wallet') ||
        error.message.includes('was not found in Firestore'))
    ) {
      throw error;
    }
    handleFirestoreError(error, OperationType.WRITE, `giftTransactions/${txId}`);
  }

  // Invalidate cached profiles so subsequent reads always reflect post-gift coins, diamonds, Level & VIP
  invalidateUserProfileCache(authUid);
  if (creditedHostFirestore && hasValidRecipientDocId && !isSelfRecipient) {
    invalidateUserProfileCache(recipientId);
  }

  if (!idempotentReplay && !isFirestoreQuotaExceeded()) {
    if (input.context === 'live' && input.streamId) {
      updateDoc(doc(db, 'liveStreams', input.streamId), {
        totalGiftCoins: increment(totalCoins),
        updatedAt: nowIso,
      }).catch((err) => {
        if (isFirestoreQuotaExceededError(err)) notifyFirestoreQuotaExceeded();
      });
    } else if (input.context === 'party' && input.roomId) {
      updateDoc(doc(db, 'partyRooms', input.roomId), {
        totalGiftCoins: increment(totalCoins),
        updatedAt: nowIso,
      }).catch((err) => {
        if (isFirestoreQuotaExceededError(err)) notifyFirestoreQuotaExceeded();
      });
    }

    if (creditedHostFirestore && hasValidRecipientDocId) {
      sendFirestoreNotification({
        recipientId,
        type: 'gift',
        category: 'gifts',
        title: `${String(input.giftIcon || '🎁').slice(0, 8)} Gift Received (+${hostDiamonds.toLocaleString()} 💎)`,
        message: `${input.senderName} sent ${qty > 1 ? `${qty}x ` : ''}${input.giftName} (${totalCoins.toLocaleString()} Coins). Your 60% earnings share (+${hostDiamonds.toLocaleString()} Diamonds) has been credited to your Earnings Wallet!`,
        senderName: input.senderName,
        senderAvatar: input.senderAvatar,
        screen: 'wallet',
        roomId: input.roomId,
        streamId: input.streamId,
        reelId: input.reelId,
      }).catch((err) => console.warn('Gift notification dispatch warning:', err));

      import('./leaderboardService')
        .then((m) =>
          m.recordLeaderboardGiftReceived({
            recipientId,
            recipientName: input.recipientName,
            giftCoins: totalCoins,
            hostDiamonds,
          })
        )
        .catch((err) => console.warn('Leaderboard gift update warning:', err));
    }

    // Always record Gifter ranking stats (Hourly / Weekly / Monthly Gifters Leaderboard)
    import('./leaderboardService')
      .then((m) =>
        m.recordLeaderboardGiftSent({
          senderId: authUid,
          senderName: input.senderName,
          senderAvatar: input.senderAvatar,
          giftCoins: totalCoins,
        })
      )
      .catch((err) => console.warn('Leaderboard gifter update warning:', err));
  }

  return {
    txId,
    totalCoins,
    hostDiamonds,
    appShareCoins,
    creditedHostFirestore,
    idempotentReplay,
    senderNextCoins,
    senderNextDiamonds,
    recipientNextDiamonds,
    senderNextXp,
    senderNextTotalCoinsSpent,
    senderNextLevel,
    senderNextVipTier,
    senderNextNextLevelXp,
    leveledUp,
    vipUnlocked,
  };
}

export function subscribeToGiftTransactions(
  options: { userId?: string; isAdmin?: boolean },
  onUpdate: (items: any[]) => void
) {
  const path = 'giftTransactions';
  if (options.isAdmin) {
    const q = query(
      collection(db, 'giftTransactions'),
      orderBy('createdAtMs', 'desc'),
      limit(200)
    );
    return onSnapshot(
      q,
      (snap) => onUpdate(snap.docs.map((d) => ({ id: d.id, ...d.data() }))),
      (err) => handleSnapshotListenerError(err, OperationType.LIST, path)
    );
  }
  const uid = options.userId;
  if (!uid) return () => {};

  let sentDocs: any[] = [];
  let receivedDocs: any[] = [];
  const mergeAndEmit = () => {
    const byId = new Map<string, any>();
    [...sentDocs, ...receivedDocs].forEach((item) => byId.set(item.id, item));
    const merged = Array.from(byId.values()).sort(
      (a, b) => (Number(b.createdAtMs) || 0) - (Number(a.createdAtMs) || 0)
    );
    onUpdate(merged);
  };

  const qSent = query(
    collection(db, 'giftTransactions'),
    where('senderId', '==', uid),
    limit(100)
  );
  const qReceived = query(
    collection(db, 'giftTransactions'),
    where('recipientId', '==', uid),
    limit(100)
  );

  const unsubSent = onSnapshot(
    qSent,
    (snap) => {
      sentDocs = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      mergeAndEmit();
    },
    (err) => handleSnapshotListenerError(err, OperationType.LIST, path)
  );
  const unsubReceived = onSnapshot(
    qReceived,
    (snap) => {
      receivedDocs = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      mergeAndEmit();
    },
    (err) => handleSnapshotListenerError(err, OperationType.LIST, path)
  );

  return () => {
    unsubSent();
    unsubReceived();
  };
}

// =========================================================================
// SCOPED NETWORK RECOVERY & SERVER SNAPSHOT HELPERS
// =========================================================================
export async function recoverFirestoreNetwork(): Promise<{ online: boolean; error?: string }> {
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    return { online: false, error: 'You appear to be offline. Please check your internet connection.' };
  }
  try {
    // Do NOT call enableNetwork(db) when network was never disabled; redundant calls
    // while PersistentWriteStream is active trigger Firestore JS SDK assertion c050.
    await withFirestoreTimeout(getDocFromServer(doc(db, 'test', 'connection')), 5500, 'Network connection check');
    clearFirestoreQuotaExceeded();
    return { online: true };
  } catch (err: any) {
    if (isFirestoreQuotaExceededError(err)) {
      notifyFirestoreQuotaExceeded();
      return {
        online: true,
        error: 'Firestore daily Spark quota has been reached. Cached data remains active until daily reset or plan upgrade.',
      };
    }
    const msg = String(err?.message || err || '').toLowerCase();
    // If Firestore responded with permission-denied, the network connection to Firestore is genuinely alive!
    if (msg.includes('permission') || msg.includes('missing or insufficient')) {
      return { online: true };
    }
    if (msg.includes('offline') || msg.includes('timed out') || msg.includes('network') || msg.includes('unavailable')) {
      return { online: false, error: 'Network unavailable. Please check your connection and pull again.' };
    }
    return { online: true };
  }
}

export async function fetchLiveStreamFromServer(streamId: string): Promise<any | null> {
  if (!streamId) return null;
  try {
    const snap = await withFirestoreTimeout(
      getDocFromServer(doc(db, 'liveStreams', streamId)),
      6000,
      'Refresh live broadcast'
    );
    if (!snap.exists()) return null;
    return { id: snap.id, ...snap.data() };
  } catch {
    return null;
  }
}

export async function fetchPartyRoomFromServer(roomId: string): Promise<any | null> {
  if (!roomId) return null;
  try {
    const snap = await withFirestoreTimeout(
      getDocFromServer(doc(db, 'partyRooms', roomId)),
      6000,
      'Refresh party room'
    );
    if (!snap.exists()) return null;
    return { id: snap.id, ...snap.data() };
  } catch {
    return null;
  }
}

// =========================================================================
// AGENCY APPLICATIONS & ADMIN-APPROVED AGENCIES
// =========================================================================
export interface FirestoreAgencyApplicationInput {
  id: string;
  type: 'coin_seller' | 'host_agency';
  applicantUserId: string;
  applicantName: string;
  applicantUniqueId: string;
  agencyName: string;
  agencyTag?: string;
  whatsapp: string;
  phoneNumber: string;
  idCardNumber?: string;
  experience: string;
  status: 'pending' | 'approved' | 'rejected';
  submittedAt: string;
  createdAtMs: number;
}

export async function submitAgencyApplicationToFirestore(
  appData: FirestoreAgencyApplicationInput
): Promise<void> {
  const uid = auth.currentUser?.uid;
  if (!uid) {
    throw new Error('Please sign in with a verified account to submit an agency application.');
  }
  const path = `agencyApplications/${appData.id}`;
  const payload = stripUndefinedFields({
    id: String(appData.id).slice(0, 128),
    type: appData.type,
    applicantUserId: uid,
    applicantName: String(appData.applicantName || 'Alpha Mate Creator').slice(0, 128),
    applicantUniqueId: String(appData.applicantUniqueId || uid).slice(0, 64),
    agencyName: String(appData.agencyName).trim().slice(0, 128),
    agencyTag: appData.agencyTag ? String(appData.agencyTag).trim().slice(0, 16) : undefined,
    whatsapp: String(appData.whatsapp).trim().slice(0, 64),
    phoneNumber: String(appData.phoneNumber).trim().slice(0, 64),
    idCardNumber: appData.idCardNumber ? String(appData.idCardNumber).trim().slice(0, 64) : undefined,
    experience: String(appData.experience || 'Agency applicant').trim().slice(0, 1000),
    status: 'pending',
    submittedAt: String(appData.submittedAt || new Date().toISOString()).slice(0, 64),
    createdAtMs: Number(appData.createdAtMs) || Date.now(),
  });
  try {
    await setDoc(doc(db, 'agencyApplications', appData.id), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export function subscribeToMyAgencyApplications(
  uid: string,
  onUpdate: (apps: any[]) => void
) {
  if (!uid) return () => {};
  const path = 'agencyApplications';
  const q = query(
    collection(db, 'agencyApplications'),
    where('applicantUserId', '==', uid),
    limit(50)
  );
  return onSnapshot(
    q,
    (snap) => {
      const items = snap.docs
        .map((d) => ({ id: d.id, ...d.data() }))
        .sort((a: any, b: any) => (Number(b.createdAtMs) || 0) - (Number(a.createdAtMs) || 0));
      onUpdate(items);
    },
    (err) => handleSnapshotListenerError(err, OperationType.LIST, path)
  );
}

export function subscribeToAllAgencyApplications(
  onUpdate: (apps: any[]) => void
) {
  const path = 'agencyApplications';
  const q = query(
    collection(db, 'agencyApplications'),
    orderBy('createdAtMs', 'desc'),
    limit(150)
  );
  return onSnapshot(
    q,
    (snap) => {
      onUpdate(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    },
    (err) => handleSnapshotListenerError(err, OperationType.LIST, path)
  );
}

export function subscribeToApprovedAgencies(
  onUpdate: (agencies: any[]) => void
) {
  if (!auth.currentUser) return () => {};
  const path = 'agencies';
  const q = query(
    collection(db, 'agencies'),
    where('status', 'in', ['active', 'Active', 'ACTIVE']),
    limit(150)
  );
  return onSnapshot(
    q,
    (snap) => {
      const items = snap.docs
        .map((d) => {
          const data = d.data() || {};
          return {
            ...data,
            id: d.id,
            agencyId: String(data.agencyId || d.id),
          };
        })
        .sort((a: any, b: any) => (Number(b.createdAtMs) || 0) - (Number(a.createdAtMs) || 0));
      onUpdate(items);
    },
    (err) => handleSnapshotListenerError(err, OperationType.LIST, path)
  );
}

export async function adminReviewAgencyApplicationInFirestore(
  app: any,
  action: 'approve' | 'reject'
): Promise<{ agencyId?: string }> {
  const adminEmail = auth.currentUser?.email || 'alphamateapp@gmail.com';
  const nowMs = Date.now();
  const nowIso = new Date(nowMs).toISOString();
  const appId = String(app.id);
  const nextStatus = action === 'approve' ? 'approved' : 'rejected';

  try {
    await updateDoc(doc(db, 'agencyApplications', appId), {
      status: nextStatus,
      reviewedAt: nowIso,
      reviewedBy: adminEmail,
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `agencyApplications/${appId}`);
  }

  if (action !== 'approve') {
    return {};
  }

  const agencyId = `agency_${app.type}_${nowMs}_${Math.random().toString(36).slice(2, 6)}`;
  const codeSuffix = String(Math.floor(100 + Math.random() * 900));
  const agencyCode = app.type === 'coin_seller' ? `AM-EX-${codeSuffix}` : `AM-HT-${codeSuffix}`;
  const cleanTag =
    app.type === 'host_agency'
      ? String(app.agencyTag || 'VIP').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6) || 'VIP'
      : undefined;

  const agencyPayload = stripUndefinedFields({
    agencyId,
    type: app.type,
    agencyName: String(app.agencyName || 'Official Agency').slice(0, 128),
    agencyCode,
    agencyTag: cleanTag,
    tagColor: app.type === 'host_agency' ? '#F59E0B' : undefined,
    badge:
      app.type === 'coin_seller'
        ? 'Diamond Certified Official'
        : 'Diamond Certified Host Agency',
    ownerUserId: String(app.applicantUserId).slice(0, 128),
    ownerName: String(app.applicantName || 'Agency Owner').slice(0, 128),
    agencyBalance: 0, // Mobile app balance alias
    coinBalance: 0, // Admin Panel balance alias
    isPinSet: false,
    whatsappNumber: String(app.whatsapp || '').replace(/[^0-9+]/g, '').slice(0, 64) || String(app.whatsapp || '').slice(0, 64),
    whatsappDisplay: String(app.whatsapp || '').slice(0, 64),
    defaultCommissionRate: app.type === 'host_agency' ? 15 : undefined,
    minWeeklyHours: app.type === 'host_agency' ? 15 : undefined,
    slogan:
      app.type === 'coin_seller'
        ? 'Verified official coin seller agency.'
        : 'Official live talent and party host agency.',
    isOfficial: true,
    activeHostsCount: app.type === 'host_agency' ? 0 : undefined,
    status: 'active',
    createdAt: nowIso,
    createdAtMs: nowMs,
    updatedAt: nowIso,
  });

  try {
    await setDoc(doc(db, 'agencies', agencyId), agencyPayload);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `agencies/${agencyId}`);
  }

  return { agencyId };
}

export async function adminAllocateAgencyCoinsInFirestore(
  agencyId: string,
  coinsToAdd: number
): Promise<number> {
  const safeAdd = Math.floor(Number(coinsToAdd) || 0);
  if (safeAdd <= 0) {
    throw new Error('Coin allocation amount must be greater than zero.');
  }
  const agencyRef = doc(db, 'agencies', agencyId);
  let nextBalance = 0;
  try {
    await runTransaction(db, async (tx) => {
      const snap = await tx.get(agencyRef);
      if (!snap.exists()) {
        throw new Error('Agency record not found.');
      }
      const data = snap.data() as Record<string, any>;
      const normalizedType = String(data.type ?? data.agencyType ?? '').trim().toLowerCase();
      if (!['coin_seller', 'coin seller agency', 'coin seller', 'coin-seller', 'coin_agency'].includes(normalizedType)) {
        throw new Error('Only Coin Seller agencies can hold coin stock.');
      }
      const current = resolveCanonicalAgencyBalance(data);
      nextBalance = current + safeAdd;
      tx.update(
        agencyRef,
        buildSynchronizedAgencyBalanceUpdate(data, nextBalance, {
          updatedAt: new Date().toISOString(),
        })
      );
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `agencies/${agencyId}`);
  }
  return nextBalance;
}

export async function updateApprovedAgencySettingsInFirestore(
  agencyId: string,
  updates: Record<string, any>
): Promise<void> {
  if (!agencyId || !auth.currentUser) return;
  const allowed = stripUndefinedFields({
    whatsappNumber: updates.whatsappNumber,
    whatsappDisplay: updates.whatsappDisplay,
    slogan: updates.slogan,
    defaultCommissionRate: updates.defaultCommissionRate,
    minWeeklyHours: updates.minWeeklyHours,
    isPinSet: updates.isPinSet,
    updatedAt: new Date().toISOString(),
  });
  try {
    await updateDoc(doc(db, 'agencies', agencyId), allowed);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `agencies/${agencyId}`);
  }
}

/**
 * Looks up any real user document in Firestore by UID, uniqueId, uniqueIdLower,
 * username, usernameLower, or email — never limited to the in-memory user slice.
 */
export async function findRealUserInFirestore(rawQuery: string): Promise<Record<string, any> | null> {
  const trimmed = String(rawQuery || '').trim();
  if (!trimmed || !auth.currentUser) return null;
  const clean = trimmed.replace(/^@/, '').trim();
  const lower = clean.toLowerCase();
  const numericOnly = clean.replace(/^AM[-_]?/i, '').trim();

  // 1. Direct document ID lookup
  if (FIRESTORE_VALID_ID_RE.test(clean)) {
    try {
      const directSnap = await getDoc(doc(db, 'users', clean));
      if (directSnap.exists()) {
        return { id: directSnap.id, ...directSnap.data() };
      }
    } catch {
      // fall through to indexed queries
    }
  }

  // 2. Indexed exact-field queries
  const queriesToTry: Array<[string, string]> = [
    ['uniqueIdLower', lower],
    ['uniqueId', clean],
    ['uniqueId', clean.toUpperCase()],
    ['usernameLower', lower],
    ['username', clean],
    ['email', lower],
  ];
  if (numericOnly && numericOnly !== clean) {
    queriesToTry.push(['uniqueIdLower', numericOnly.toLowerCase()]);
    queriesToTry.push(['uniqueId', numericOnly]);
  }

  for (const [field, value] of queriesToTry) {
    if (!value) continue;
    try {
      const snap = await getDocs(query(collection(db, 'users'), where(field, '==', value), limit(1)));
      if (!snap.empty) {
        const d = snap.docs[0];
        return { id: d.id, ...d.data() };
      }
    } catch {
      // try next field
    }
  }

  return null;
}

export interface AtomicAgencyCoinTransferInput {
  agencyId: string;
  recipientId: string;
  amount: number;
  type: 'direct_send' | 'order_delivery';
  orderId?: string;
  idempotencyKey?: string;
  senderName?: string;
}

export interface AtomicAgencyCoinTransferResult {
  txId: string;
  referenceId: string;
  agencyId: string;
  agencyName: string;
  agencyCode?: string;
  senderUid: string;
  recipientId: string;
  recipientUniqueId: string;
  recipientName: string;
  recipientAvatar: string;
  coins: number;
  previousAgencyBalance: number;
  remainingBalance: number;
  previousRecipientCoins: number;
  nextRecipientCoins: number;
  type: 'direct_send' | 'order_delivery';
  orderId?: string;
  status: 'completed';
  createdAt: string;
  createdAtMs: number;
  idempotentReplay: boolean;
}

/**
 * Atomically transfers coins from an Official Coin Seller Agency to a recipient's
 * Gifting Wallet (`users/{recipientId}.coins`) in a single ACID Firestore transaction:
 *   1. Verifies idempotency (`agencyTransactions/{txId}` not already processed)
 *   2. Validates agency ownership, Coin Seller type, active status, recipient existence & stock
 *   3. Deducts exact `amount` from `agencies/{agencyId}` (syncing canonical `agencyBalance` + legacy aliases)
 *   4. Credits exact `amount` to `users/{recipientId}.coins` + `lastAgencyCreditTxId`
 *   5. Creates immutable `agencyTransactions/{txId}` ledger record
 *   6. Creates immutable `users/{recipientId}/walletTransactions/{txId}` Gifting Wallet ledger record
 */
export async function transferAgencyCoinsAtomicInFirestore(
  input: AtomicAgencyCoinTransferInput
): Promise<AtomicAgencyCoinTransferResult> {
  const callerUid = auth.currentUser?.uid;
  if (!callerUid) {
    throw new Error('Please sign in with your Agency Owner account to transfer coins.');
  }
  if (isFirestoreQuotaExceeded()) {
    throw new Error('Database quota temporarily reached. Please try again in a moment.');
  }

  const agencyId = String(input.agencyId || '').trim();
  const recipientId = String(input.recipientId || '').trim();
  if (!agencyId || !FIRESTORE_VALID_ID_RE.test(agencyId)) {
    throw new Error('Invalid official agency ID.');
  }
  if (!recipientId || !FIRESTORE_VALID_ID_RE.test(recipientId)) {
    throw new Error('Invalid recipient user ID.');
  }

  const txId = buildIdempotentTxId('agtx', input.idempotencyKey);
  const nowMs = Date.now();
  const nowIso = new Date(nowMs).toISOString();
  const referenceId = `AM-AG-${txId.slice(-8).toUpperCase()}`;

  const agencyRef = doc(db, 'agencies', agencyId);
  const recipientRef = doc(db, 'users', recipientId);
  const agencyTxRef = doc(db, 'agencyTransactions', txId);
  const recipientWalletTxRef = doc(db, 'users', recipientId, 'walletTransactions', txId);

  let committedResult: AtomicAgencyCoinTransferResult | null = null;

  try {
    await runTransaction(db, async (tx) => {
      // 1. Idempotency check: never process the same transfer twice
      const existingTxSnap = await tx.get(agencyTxRef);
      if (existingTxSnap.exists()) {
        const existing = existingTxSnap.data() as Record<string, any>;
        committedResult = {
          txId: existing.id || txId,
          referenceId: existing.referenceId || referenceId,
          agencyId: existing.agencyId || agencyId,
          agencyName: existing.agencyName || 'Official Coin Seller Agency',
          agencyCode: existing.agencyCode,
          senderUid: existing.senderUid || callerUid,
          recipientId: existing.recipientId || recipientId,
          recipientUniqueId: existing.recipientUniqueId || '',
          recipientName: existing.recipientName || 'Alpha Mate User',
          recipientAvatar: existing.recipientAvatar || '',
          coins: Number(existing.coins) || 0,
          previousAgencyBalance: Number(existing.previousAgencyBalance) || 0,
          remainingBalance: Number(existing.remainingBalance) || 0,
          previousRecipientCoins: Number(existing.previousRecipientCoins) || 0,
          nextRecipientCoins: Number(existing.nextRecipientCoins) || 0,
          type: existing.type === 'order_delivery' ? 'order_delivery' : 'direct_send',
          orderId: existing.orderId,
          status: 'completed',
          createdAt: existing.createdAt || nowIso,
          createdAtMs: Number(existing.createdAtMs) || nowMs,
          idempotentReplay: true,
        };
        return;
      }

      // 2. Read authoritative agency and recipient documents inside the transaction
      const [agencySnap, recipientSnap] = await Promise.all([
        tx.get(agencyRef),
        tx.get(recipientRef),
      ]);

      const agencyData = agencySnap.exists() ? (agencySnap.data() as Record<string, any>) : null;
      const recipientData = recipientSnap.exists() ? (recipientSnap.data() as Record<string, any>) : null;

      const validation = validateAgencyTransfer({
        agencyId,
        agencyDoc: agencyData,
        callerUid,
        recipientUid: recipientId,
        recipientExists: Boolean(recipientData),
        amount: input.amount,
      });

      if (!validation.valid) {
        throw new Error(validation.error || 'Agency coin transfer validation failed.');
      }

      const safeAmount = validation.safeAmount;
      const previousAgencyBalance = validation.currentAgencyBalance;
      const remainingBalance = validation.nextAgencyBalance;
      const previousRecipientCoins = Math.max(0, Math.floor(Number(recipientData!.coins ?? 0) || 0));
      const nextRecipientCoins = previousRecipientCoins + safeAmount;

      const agencyName = String(
        agencyData!.agencyName || agencyData!.name || 'Official Coin Seller Agency'
      ).slice(0, 128);
      const agencyCode = String(agencyData!.agencyCode || agencyData!.code || '').slice(0, 64) || undefined;
      const recipientName = String(
        recipientData!.displayName || recipientData!.username || 'Alpha Mate User'
      ).slice(0, 128);
      const recipientUniqueId = String(recipientData!.uniqueId || recipientId).slice(0, 64);
      const recipientAvatar = sanitizeStoredAvatarUrl(
        typeof recipientData!.avatar === 'string' ? recipientData!.avatar : '',
        2048,
        DEFAULT_AVATAR_URL
      );

      // 3. Atomic Agency balance deduction (writes canonical agencyBalance + synchronized aliases)
      tx.update(
        agencyRef,
        buildSynchronizedAgencyBalanceUpdate(agencyData!, remainingBalance, {
          lastTransferTxId: txId,
          updatedAt: nowIso,
        })
      );

      // 4. Atomic Recipient Gifting Wallet (`coins`) credit
      tx.update(recipientRef, {
        coins: nextRecipientCoins,
        lastAgencyCreditTxId: txId,
        updatedAt: nowIso,
      });

      // 5. Immutable Agency Transaction Ledger record
      const agencyTxPayload = stripUndefinedFields({
        id: txId,
        type: input.type,
        agencyId,
        agencyName,
        agencyCode,
        senderUid: callerUid,
        recipientId,
        recipientUniqueId,
        recipientName,
        recipientAvatar,
        coins: safeAmount,
        previousAgencyBalance,
        remainingBalance,
        previousRecipientCoins,
        nextRecipientCoins,
        referenceId,
        orderId: input.orderId ? String(input.orderId).slice(0, 128) : undefined,
        status: 'completed',
        createdAt: nowIso,
        createdAtMs: nowMs,
      });
      tx.set(agencyTxRef, agencyTxPayload);

      // 6. Immutable Recipient Wallet Transaction record (Gifting Wallet credit)
      const walletTxPayload = stripUndefinedFields({
        id: txId,
        userId: recipientId,
        type: 'agency_transfer',
        direction: 'credit',
        currency: 'coins',
        walletType: 'gifting',
        amount: safeAmount,
        balanceBefore: previousRecipientCoins,
        balanceAfter: nextRecipientCoins,
        source: input.type === 'order_delivery' ? 'agency_order_delivery' : 'agency_direct_transfer',
        agencyId,
        agencyName,
        senderUid: callerUid,
        senderName: String(input.senderName || agencyName).slice(0, 128),
        recipientId,
        recipientName,
        referenceId,
        title: `Received ${safeAmount.toLocaleString()} Coins from ${agencyName}`,
        status: 'completed',
        createdAt: nowIso,
        createdAtMs: nowMs,
      });
      tx.set(recipientWalletTxRef, walletTxPayload);

      committedResult = {
        txId,
        referenceId,
        agencyId,
        agencyName,
        agencyCode,
        senderUid: callerUid,
        recipientId,
        recipientUniqueId,
        recipientName,
        recipientAvatar,
        coins: safeAmount,
        previousAgencyBalance,
        remainingBalance,
        previousRecipientCoins,
        nextRecipientCoins,
        type: input.type,
        orderId: input.orderId,
        status: 'completed',
        createdAt: nowIso,
        createdAtMs: nowMs,
        idempotentReplay: false,
      };
    });
  } catch (error: any) {
    if (isFirestoreQuotaExceededError(error)) {
      notifyFirestoreQuotaExceeded();
      throw new Error('Database quota reached while transferring coins. Please retry shortly.');
    }
    const msg = error instanceof Error ? error.message : String(error || '');
    if (
      msg.includes('Insufficient agency stock') ||
      msg.includes('not found in Firestore') ||
      msg.includes('Unauthorized') ||
      msg.includes('Transfer amount') ||
      msg.includes('currently inactive') ||
      msg.includes('Only Coin Seller Agencies') ||
      msg.includes('cannot become negative')
    ) {
      throw error;
    }
    handleFirestoreError(error, OperationType.WRITE, `agencyTransactions/${txId}`);
  }

  if (!committedResult) {
    throw new Error('Agency coin transfer did not complete. Please verify balances and try again.');
  }

  const finalResult: AtomicAgencyCoinTransferResult = committedResult;

  if (!finalResult.idempotentReplay && !isFirestoreQuotaExceeded()) {
    sendFirestoreNotification({
      recipientId: finalResult.recipientId,
      type: 'wallet',
      category: 'wallet',
      title: `+${finalResult.coins.toLocaleString()} Coins Credited 🪙`,
      message: `${finalResult.agencyName} transferred ${finalResult.coins.toLocaleString()} Coins to your Gifting Wallet (Ref: ${finalResult.referenceId}).`,
      senderName: finalResult.agencyName,
      screen: 'wallet',
    }).catch((err) => console.warn('Agency transfer notification warning:', err));
  }

  return finalResult;
}

/**
 * Real-time listener for Official Agency Coin Transfers (`agencyTransactions`).
 * - Official Admin sees all recent transfers across agencies.
 * - Agency Owners see transfers sent by their UID.
 */
export function subscribeToAgencyTransactions(
  options: { senderUid?: string; isAdmin?: boolean },
  onUpdate: (items: any[]) => void
) {
  const path = 'agencyTransactions';
  if (!auth.currentUser) return () => {};

  if (options.isAdmin) {
    const q = query(
      collection(db, 'agencyTransactions'),
      orderBy('createdAtMs', 'desc'),
      limit(200)
    );
    return onSnapshot(
      q,
      (snap) => onUpdate(snap.docs.map((d) => ({ id: d.id, ...d.data() }))),
      (err) => handleSnapshotListenerError(err, OperationType.LIST, path)
    );
  }

  const uid = options.senderUid;
  if (!uid) return () => {};

  const q = query(
    collection(db, 'agencyTransactions'),
    where('senderUid', '==', uid),
    limit(150)
  );
  return onSnapshot(
    q,
    (snap) => {
      const items = snap.docs
        .map((d) => ({ id: d.id, ...d.data() }))
        .sort((a: any, b: any) => (Number(b.createdAtMs) || 0) - (Number(a.createdAtMs) || 0));
      onUpdate(items);
    },
    (err) => handleSnapshotListenerError(err, OperationType.LIST, path)
  );
}

/**
 * Real-time listener for the signed-in user's immutable per-user Wallet Ledger
 * (`users/{userId}/walletTransactions`).
 */
export function subscribeToUserWalletTransactions(
  userId: string,
  onUpdate: (items: any[]) => void
) {
  if (!userId || !auth.currentUser) return () => {};
  const path = `users/${userId}/walletTransactions`;
  const q = query(
    collection(db, 'users', userId, 'walletTransactions'),
    orderBy('createdAtMs', 'desc'),
    limit(150)
  );
  return onSnapshot(
    q,
    (snap) => onUpdate(snap.docs.map((d) => ({ id: d.id, ...d.data() }))),
    (err) => handleSnapshotListenerError(err, OperationType.LIST, path)
  );
}

/**
 * @deprecated Kept as thin alias only for backward compatibility.
 * Use `transferAgencyCoinsAtomicInFirestore` for all real Agency Coin Transfers.
 */
export async function deductCoinSellerAgencyBalanceInFirestore(
  agencyId: string,
  amount: number
): Promise<number> {
  const safeAmount = Math.floor(Number(amount) || 0);
  if (safeAmount <= 0) {
    throw new Error('Transfer amount must be positive.');
  }
  throw new Error(
    `Direct balance-only deduction is disabled for agency ${agencyId}. Use atomic transferAgencyCoinsAtomicInFirestore instead.`
  );
}

export interface FirestoreHostAgencyRequestInput {
  id: string;
  applicantUid: string;
  userDocId: string;
  uniqueId: string;
  displayName: string;
  username: string;
  avatar: string;
  level: number;
  agencyId: string;
  agencyName: string;
  agencyCode?: string;
  agencyTag?: string;
  agencyOwnerId?: string;
  whatsapp?: string;
  experience?: string;
  expectedHours?: number;
  createdAt?: string;
  createdAtMs?: number;
}

/**
 * Submits a Host Agency join request to the shared Firestore `agency_requests` collection.
 * Always writes status='Pending'; membership only activates after Super Admin approval.
 */
export async function submitHostAgencyRequestToFirestore(
  input: FirestoreHostAgencyRequestInput
): Promise<void> {
  const uid = auth.currentUser?.uid;
  if (!uid) {
    throw new Error('Please sign in with a verified account to request joining a Host Agency.');
  }

  // Server-backed duplicate pending request guard
  try {
    const existingSnap = await getDocs(
      query(collection(db, 'agency_requests'), where('applicantUid', '==', uid), limit(30))
    );
    const hasPending = existingSnap.docs.some((d) => {
      const status = String(d.data()?.status || '').trim().toLowerCase();
      return status === 'pending';
    });
    if (hasPending) {
      throw new Error('You already have a Pending Host Agency application awaiting Super Admin approval.');
    }
  } catch (err: any) {
    if (err?.message?.includes('Pending Host Agency application')) {
      throw err;
    }
    // If query fails transiently, proceed cautiously; client state already checked duplicates
  }

  const nowMs = Number(input.createdAtMs) || Date.now();
  const nowIso = String(input.createdAt || new Date(nowMs).toISOString()).slice(0, 64);
  const requestId = String(input.id).slice(0, 128);
  const path = `agency_requests/${requestId}`;

  const payload = stripUndefinedFields({
    id: requestId,
    applicantUid: uid,
    userId: uid,
    userDocId: String(input.userDocId || uid).slice(0, 128),
    uniqueId: String(input.uniqueId || uid).slice(0, 64),
    displayName: String(input.displayName || 'Alpha Mate Creator').slice(0, 128),
    applicantName: String(input.displayName || 'Alpha Mate Creator').slice(0, 128),
    username: String(input.username || 'creator').slice(0, 64),
    avatar: sanitizeStoredAvatarUrl(input.avatar || '', 2048, DEFAULT_AVATAR_URL),
    level: Math.max(0, Number(input.level) || 1),
    agencyId: String(input.agencyId).trim().slice(0, 128),
    agencyName: String(input.agencyName || 'Official Host Agency').trim().slice(0, 128),
    agencyCode: input.agencyCode ? String(input.agencyCode).trim().slice(0, 64) : undefined,
    agencyTag: input.agencyTag ? String(input.agencyTag).trim().slice(0, 16) : undefined,
    agencyOwnerId: input.agencyOwnerId ? String(input.agencyOwnerId).trim().slice(0, 128) : undefined,
    agencyType: 'Host Agency',
    requestedAgencyType: 'Host Agency',
    whatsapp: String(input.whatsapp || '').trim().slice(0, 64),
    experience: String(input.experience || 'Creator applying to join Host Agency').trim().slice(0, 1000),
    expectedHours: Math.max(0, Math.min(168, Number(input.expectedHours) || 15)),
    status: 'Pending',
    createdAt: nowIso,
    appliedAt: nowIso,
    createdAtMs: nowMs,
  });

  try {
    await setDoc(doc(db, 'agency_requests', requestId), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

/**
 * Real-time listener for the signed-in user's Host Agency join requests in `agency_requests`.
 * Queries both `applicantUid` and `userId` and merges/deduplicates by document ID for full Super Admin compatibility.
 */
export function subscribeToMyHostAgencyRequests(
  uid: string,
  onUpdate: (requests: any[]) => void
) {
  if (!uid || !auth.currentUser) return () => {};
  const path = 'agency_requests';
  const byApplicant = new Map<string, any>();
  const byUserId = new Map<string, any>();

  const emit = () => {
    const merged = new Map<string, any>();
    byApplicant.forEach((v, k) => merged.set(k, v));
    byUserId.forEach((v, k) => merged.set(k, v));
    const list = Array.from(merged.values()).sort(
      (a, b) => (Number(b.createdAtMs) || 0) - (Number(a.createdAtMs) || 0)
    );
    onUpdate(list);
  };

  const unsub1 = onSnapshot(
    query(collection(db, 'agency_requests'), where('applicantUid', '==', uid), limit(50)),
    (snap) => {
      byApplicant.clear();
      snap.docs.forEach((d) => byApplicant.set(d.id, { id: d.id, ...d.data() }));
      emit();
    },
    (err) => handleSnapshotListenerError(err, OperationType.LIST, path)
  );

  const unsub2 = onSnapshot(
    query(collection(db, 'agency_requests'), where('userId', '==', uid), limit(50)),
    (snap) => {
      byUserId.clear();
      snap.docs.forEach((d) => byUserId.set(d.id, { id: d.id, ...d.data() }));
      emit();
    },
    (err) => handleSnapshotListenerError(err, OperationType.LIST, path)
  );

  return () => {
    try { unsub1(); } catch {}
    try { unsub2(); } catch {}
  };
}

/**
 * Real-time listener for Host Agency owners to see incoming join requests for their agency.
 */
export function subscribeToAgencyOwnerHostRequests(
  ownerUid: string,
  agencyId: string,
  onUpdate: (requests: any[]) => void
) {
  if (!ownerUid || !agencyId || !auth.currentUser) return () => {};
  const path = 'agency_requests';
  const q = query(
    collection(db, 'agency_requests'),
    where('agencyOwnerId', '==', ownerUid),
    limit(100)
  );
  return onSnapshot(
    q,
    (snap) => {
      const list = snap.docs
        .map((d) => ({ id: d.id, ...d.data() }))
        .filter((item: any) => !agencyId || String(item.agencyId || '') === agencyId)
        .sort((a: any, b: any) => (Number(b.createdAtMs) || 0) - (Number(a.createdAtMs) || 0));
      onUpdate(list);
    },
    (err) => handleSnapshotListenerError(err, OperationType.LIST, path)
  );
}

/**
 * Real-time listener for Official Admin to see all Host Agency join requests across `agency_requests`.
 */
export function subscribeToAllHostAgencyRequests(
  onUpdate: (requests: any[]) => void
) {
  if (!auth.currentUser) return () => {};
  const path = 'agency_requests';
  const q = query(collection(db, 'agency_requests'), limit(200));
  return onSnapshot(
    q,
    (snap) => {
      const list = snap.docs
        .map((d) => ({ id: d.id, ...d.data() }))
        .sort((a: any, b: any) => (Number(b.createdAtMs) || 0) - (Number(a.createdAtMs) || 0));
      onUpdate(list);
    },
    (err) => handleSnapshotListenerError(err, OperationType.LIST, path)
  );
}

/**
 * Reviews a Host Agency join request in Firestore (`agency_requests`) and, when approved by Official Admin,
 * updates the user's Firestore profile with canonical `agencyId`, `agencyName`, `agencyCode`, `hostAgencyStatus`.
 */
export async function reviewHostAgencyRequestInFirestore(
  req: {
    id: string;
    applicantUid?: string;
    userId: string;
    agencyId: string;
    agencyName?: string;
    agencyCode?: string;
    agencyTag?: string;
    agencyOwnerId?: string;
  },
  action: 'approve' | 'reject',
  options?: { rejectionReason?: string; ownerName?: string; syncUserDoc?: boolean }
): Promise<void> {
  const reviewer = auth.currentUser?.email || auth.currentUser?.uid || 'Admin';
  const nowIso = new Date().toISOString();
  const nextStatus = action === 'approve' ? 'Approved' : 'Rejected';
  const reqRef = doc(db, 'agency_requests', req.id);

  try {
    await updateDoc(
      reqRef,
      stripUndefinedFields({
        status: nextStatus,
        reviewedAt: nowIso,
        reviewedBy: reviewer,
        rejectionReason:
          action === 'reject'
            ? String(options?.rejectionReason || 'Request declined during review.').slice(0, 500)
            : undefined,
      })
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `agency_requests/${req.id}`);
  }

  const targetUid = req.applicantUid || req.userId;
  if (options?.syncUserDoc && targetUid) {
    try {
      if (action === 'approve') {
        await updateDoc(
          doc(db, 'users', targetUid),
          stripUndefinedFields({
            agencyId: req.agencyId,
            agencyName: req.agencyName || 'Official Host Agency',
            agencyCode: req.agencyCode,
            agencyTag: req.agencyTag,
            agencyOwnerId: req.agencyOwnerId,
            agencyOwnerName: options.ownerName,
            hostAgencyStatus: 'Active',
            isAgencyHost: true,
            agencyJoinedAt: nowIso,
            updatedAt: nowIso,
          })
        );
      } else {
        await updateDoc(
          doc(db, 'users', targetUid),
          stripUndefinedFields({
            hostAgencyStatus: 'Rejected',
            updatedAt: nowIso,
          })
        );
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `users/${targetUid}`);
    }
  }
}

/**
 * Real-time listener for approved hosts belonging to a specific Host Agency (`users` where `agencyId == agencyId`).
 */
export function subscribeToAgencyHostMembers(
  agencyId: string,
  onUpdate: (members: any[]) => void
) {
  if (!agencyId || !auth.currentUser) return () => {};
  const path = 'users';
  const q = query(collection(db, 'users'), where('agencyId', '==', agencyId), limit(150));
  return onSnapshot(
    q,
    (snap) => {
      const members = snap.docs
        .map((d) => ({ id: d.id, ...d.data() }))
        .filter((u: any) => {
          const st = String(u.hostAgencyStatus || '').trim().toLowerCase();
          return st !== 'rejected' && st !== 'pending' && st !== 'removed' && st !== 'inactive';
        });
      onUpdate(members);
    },
    (err) => handleSnapshotListenerError(err, OperationType.LIST, path)
  );
}

/**
 * Atomic Firestore transaction converting earned Diamonds (Earnings Wallet) into Gifting Coins (1:1).
 * Persists both updated balances on `users/{uid}` and an immutable `walletTransactions` ledger entry.
 */
export async function exchangeDiamondsToCoinsFirestore(
  diamondsAmount: number
): Promise<{ nextCoins: number; nextDiamonds: number; heldDiamonds: number; txId: string }> {
  const uid = auth.currentUser?.uid;
  if (!uid) {
    throw new Error('Please sign in to exchange diamonds.');
  }
  const amount = Math.floor(Number(diamondsAmount) || 0);
  if (amount <= 0) {
    throw new Error('Enter a valid diamond amount greater than 0.');
  }
  const txId = `ex_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  const nowIso = new Date().toISOString();
  const nowMs = Date.now();
  const userRef = doc(db, 'users', uid);
  const walletTxRef = doc(db, 'users', uid, 'walletTransactions', txId);

  let nextCoins = 0;
  let nextDiamonds = 0;
  let curHeld = 0;

  try {
    await runTransaction(db, async (tx) => {
      const snap = await tx.get(userRef);
      if (!snap.exists()) {
        throw new Error('User wallet not found.');
      }
      const data = snap.data() as Record<string, any>;
      const curDiamonds = Math.max(0, Math.floor(Number(data.diamonds ?? 0) || 0));
      curHeld = Math.max(0, Math.floor(Number(data.heldDiamonds ?? 0) || 0));
      const curCoins = Math.max(0, Math.floor(Number(data.coins ?? 0) || 0));
      if (curDiamonds < amount) {
        if (curHeld > 0) {
          throw new Error(
            `Cannot exchange diamonds locked in a pending withdrawal. Available to exchange: ${curDiamonds.toLocaleString()} 💎 (${curHeld.toLocaleString()} 💎 currently on hold).`
          );
        }
        throw new Error(`Insufficient diamonds. Available: ${curDiamonds.toLocaleString()} 💎.`);
      }
      nextDiamonds = curDiamonds - amount;
      nextCoins = curCoins + amount;

      // Never touch heldDiamonds — held withdrawal diamonds remain strictly locked until paid or refunded
      tx.update(userRef, {
        diamonds: nextDiamonds,
        coins: nextCoins,
        updatedAt: nowIso,
      });

      tx.set(walletTxRef, {
        id: txId,
        userId: uid,
        type: 'diamond_exchange',
        direction: 'credit',
        currency: 'coins',
        walletType: 'gifting',
        amount,
        balanceBefore: curCoins,
        balanceAfter: nextCoins,
        referenceId: txId,
        title: `Converted ${amount.toLocaleString()} Diamonds → ${amount.toLocaleString()} Coins`,
        status: 'completed',
        createdAt: nowIso,
        createdAtMs: nowMs,
      });
    });
  } catch (error) {
    if (error instanceof Error && (error.message.includes('locked in a pending withdrawal') || error.message.includes('Insufficient diamonds'))) {
      throw error;
    }
    handleFirestoreError(error, OperationType.WRITE, `users/${uid}/walletTransactions/${txId}`);
  }

  return { nextCoins, nextDiamonds, heldDiamonds: curHeld, txId };
}

/**
 * Atomic Firestore transaction placing earned Diamonds on hold for a PKR Withdrawal request.
 * Uses unified Rs. 2.50 PKR per Diamond parity (minimum 400 Diamonds = Rs. 1,000 PKR).
 */
export async function withdrawDiamondsFirestore(
  diamondsAmount: number,
  method: string,
  accountDetails: { title: string; number: string; bankName?: string }
): Promise<{ nextDiamonds: number; nextHeldDiamonds: number; pkrAmount: number; txId: string }> {
  const uid = auth.currentUser?.uid;
  if (!uid) {
    throw new Error('Please sign in to submit a withdrawal.');
  }
  const amount = Math.floor(Number(diamondsAmount) || 0);
  if (amount < 400) {
    throw new Error('Minimum withdrawal is 400 Diamonds (Rs. 1,000 PKR).');
  }
  const pkrAmount = Math.round(amount * 2.5 * 100) / 100;
  const txId = `wd_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  const nowIso = new Date().toISOString();
  const nowMs = Date.now();
  const userRef = doc(db, 'users', uid);
  const walletTxRef = doc(db, 'users', uid, 'walletTransactions', txId);

  let nextDiamonds = 0;
  let nextHeldDiamonds = 0;

  try {
    await runTransaction(db, async (tx) => {
      const snap = await tx.get(userRef);
      if (!snap.exists()) {
        throw new Error('User wallet not found.');
      }
      const data = snap.data() as Record<string, any>;
      const curDiamonds = Math.max(0, Math.floor(Number(data.diamonds ?? 0) || 0));
      const curHeld = Math.max(0, Math.floor(Number(data.heldDiamonds ?? 0) || 0));
      if (curDiamonds < amount) {
        throw new Error(`Insufficient diamonds. Available: ${curDiamonds.toLocaleString()} 💎.`);
      }
      nextDiamonds = curDiamonds - amount;
      nextHeldDiamonds = curHeld + amount;

      tx.update(userRef, {
        diamonds: nextDiamonds,
        heldDiamonds: nextHeldDiamonds,
        updatedAt: nowIso,
      });

      const cleanMethod = String(method || 'JazzCash').trim().slice(0, 32);
      const cleanAcct = String(accountDetails.number || '').trim().slice(0, 48);
      const title = `Withdrawal via ${cleanMethod} (Rs. ${pkrAmount.toLocaleString()} · ${amount.toLocaleString()} 💎${cleanAcct ? ` · ${cleanAcct}` : ''})`.slice(
        0,
        240
      );

      tx.set(walletTxRef, {
        id: txId,
        userId: uid,
        type: 'withdrawal',
        direction: 'debit',
        currency: 'diamonds',
        walletType: 'earnings',
        amount,
        balanceBefore: curDiamonds,
        balanceAfter: nextDiamonds,
        referenceId: txId,
        title,
        status: 'pending',
        createdAt: nowIso,
        createdAtMs: nowMs,
      });
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `users/${uid}/walletTransactions/${txId}`);
  }

  return { nextDiamonds, nextHeldDiamonds, pkrAmount, txId };
}

export type CoinPurchasePaymentMethod =
  | 'whatsapp_manual'
  | 'easypaisa'
  | 'jazzcash'
  | 'bank_transfer';

export interface CoinPurchaseOrderInput {
  coins: number;
  bonusCoins?: number;
  ratePerCoinPkr: number;
  totalPkr: number;
  paymentMethod: CoinPurchasePaymentMethod;
  paymentNumber: string;
  accountHolderName: string;
  bankName?: string;
  transactionReference?: string;
  whatsappNumber?: string;
  userDisplayName: string;
  userUniqueId: string;
}

export interface CoinPurchaseOrderRecord extends CoinPurchaseOrderInput {
  id: string;
  userId: string;
  status: 'pending' | 'approved' | 'rejected';
  approvedBy?: string;
  approvedAt?: string;
  rejectedReason?: string;
  createdAt: string;
  createdAtMs: number;
  updatedAt?: string;
  updatedAtMs?: number;
}

export const DEFAULT_RECHARGE_WHATSAPP_NUMBER = '+923317543999';

export interface RechargeWhatsAppConfig {
  whatsAppNumber: string;
  label: string;
  note: string;
}

/**
 * Subscribe in real time to the Official Recharge WhatsApp contact configured in Super Admin
 * (`app_settings/global_config`), falling back to the official Alpha Mate WhatsApp number.
 */
export function subscribeToRechargeWhatsAppConfig(
  onUpdate: (config: RechargeWhatsAppConfig) => void
) {
  const path = 'app_settings/global_config';
  return onSnapshot(
    doc(db, 'app_settings', 'global_config'),
    (snap) => {
      const data = snap.exists() ? (snap.data() as Record<string, any>) : {};
      const configuredNumber = String(data.rechargeWhatsAppNumber || '').trim();
      onUpdate({
        whatsAppNumber: configuredNumber || DEFAULT_RECHARGE_WHATSAPP_NUMBER,
        label: String(data.rechargeWhatsAppLabel || 'Alpha Mate Official Coin Desk').trim(),
        note: String(
          data.rechargeWhatsAppNote ||
            'Pay to the official account shared on WhatsApp and send your payment screenshot to receive your coins.'
        ).trim(),
      });
    },
    (err) => {
      handleSnapshotListenerError(err, OperationType.GET, path);
      onUpdate({
        whatsAppNumber: DEFAULT_RECHARGE_WHATSAPP_NUMBER,
        label: 'Alpha Mate Official Coin Desk',
        note: 'Pay to the official account shared on WhatsApp and send your payment screenshot to receive your coins.',
      });
    }
  );
}

/**
 * Submit a PKR Coin Purchase Order (WhatsApp Manual Verification at Rs. 2.50/coin).
 */
export async function submitCoinPurchaseOrderFirestore(
  input: CoinPurchaseOrderInput
): Promise<CoinPurchaseOrderRecord> {
  const uid = auth.currentUser?.uid;
  if (!uid) {
    throw new Error('Please sign in to submit a coin purchase order.');
  }
  const orderId = `cpo_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
  const nowIso = new Date().toISOString();
  const nowMs = Date.now();
  const safeMethod: CoinPurchasePaymentMethod =
    input.paymentMethod === 'easypaisa' ||
    input.paymentMethod === 'jazzcash' ||
    input.paymentMethod === 'bank_transfer'
      ? input.paymentMethod
      : 'whatsapp_manual';

  const record: CoinPurchaseOrderRecord = stripUndefinedFields({
    id: orderId,
    userId: uid,
    userDisplayName: String(input.userDisplayName || 'Alpha Mate User').slice(0, 128),
    userUniqueId: String(input.userUniqueId || uid).slice(0, 64),
    coins: Math.max(1, Math.floor(Number(input.coins) || 0)),
    bonusCoins: Math.max(0, Math.floor(Number(input.bonusCoins || 0))),
    ratePerCoinPkr: Number(input.ratePerCoinPkr) || 2.5,
    totalPkr: Number(input.totalPkr) || Math.round((Number(input.coins) || 0) * 2.5 * 100) / 100,
    paymentMethod: safeMethod,
    paymentNumber: String(input.paymentNumber || 'whatsapp').trim().slice(0, 64),
    accountHolderName: String(input.accountHolderName || input.userDisplayName || 'Alpha Mate User')
      .trim()
      .slice(0, 128),
    bankName: input.bankName ? String(input.bankName).trim().slice(0, 128) : undefined,
    transactionReference: input.transactionReference
      ? String(input.transactionReference).trim().slice(0, 128)
      : undefined,
    whatsappNumber: input.whatsappNumber ? String(input.whatsappNumber).trim().slice(0, 64) : undefined,
    status: 'pending',
    createdAt: nowIso,
    createdAtMs: nowMs,
  }) as CoinPurchaseOrderRecord;

  try {
    await setDoc(doc(db, 'coinPurchaseOrders', orderId), record);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `coinPurchaseOrders/${orderId}`);
  }
  return record;
}

/**
 * Subscribe to the signed-in user's submitted PKR Coin Purchase Orders.
 */
export function subscribeToMyCoinPurchaseOrders(
  onUpdate: (orders: CoinPurchaseOrderRecord[]) => void
) {
  const uid = auth.currentUser?.uid;
  if (!uid) return () => {};
  const path = 'coinPurchaseOrders';
  const q = query(collection(db, path), where('userId', '==', uid), limit(50));
  return onSnapshot(
    q,
    (snap) => {
      const items = snap.docs
        .map((d) => ({ id: d.id, ...(d.data() as any) }) as CoinPurchaseOrderRecord)
        .sort((a, b) => (Number(b.createdAtMs) || 0) - (Number(a.createdAtMs) || 0));
      onUpdate(items);
    },
    (err) => handleSnapshotListenerError(err, OperationType.LIST, path)
  );
}

/**
 * Subscribe to ALL Coin Purchase Orders for Super Admin review & approval.
 */
export function subscribeToAllCoinPurchaseOrders(
  onUpdate: (orders: CoinPurchaseOrderRecord[]) => void
) {
  const path = 'coinPurchaseOrders';
  const q = query(collection(db, path), limit(200));
  return onSnapshot(
    q,
    (snap) => {
      const items = snap.docs
        .map((d) => ({ id: d.id, ...(d.data() as any) }) as CoinPurchaseOrderRecord)
        .sort((a, b) => (Number(b.createdAtMs) || 0) - (Number(a.createdAtMs) || 0));
      onUpdate(items);
    },
    (err) => handleSnapshotListenerError(err, OperationType.LIST, path)
  );
}

/**
 * Super Admin atomic approval for a pending Coin Purchase Order:
 *  - Verifies the order is still `pending`
 *  - Credits `coins + bonusCoins` directly into `users/{order.userId}.coins`
 *  - Logs an immutable `users/{order.userId}/walletTransactions/{txId}` recharge entry
 *  - Marks `coinPurchaseOrders/{orderId}` as `approved`
 *  - Sends a real-time notification to the user
 */
export async function approveCoinPurchaseOrderFirestore(
  orderId: string,
  adminEmail: string
): Promise<{ creditedCoins: number; nextCoins: number; userId: string }> {
  const adminUid = auth.currentUser?.uid;
  if (!adminUid) {
    throw new Error('Super Admin authentication required.');
  }
  const nowIso = new Date().toISOString();
  const nowMs = Date.now();
  const orderRef = doc(db, 'coinPurchaseOrders', orderId);
  const txId = `cpo_tx_${orderId}`;
  const notifId = `cpo_notif_${orderId}_${nowMs}`;

  let creditedCoins = 0;
  let nextCoins = 0;
  let targetUserId = '';
  let orderSummaryText = '';

  try {
    await runTransaction(db, async (tx) => {
      const orderSnap = await tx.get(orderRef);
      if (!orderSnap.exists()) {
        throw new Error('Coin purchase order not found.');
      }
      const order = orderSnap.data() as CoinPurchaseOrderRecord;
      if (order.status !== 'pending') {
        throw new Error(`Order is already ${order.status}.`);
      }

      targetUserId = String(order.userId || '').trim();
      if (!targetUserId) {
        throw new Error('Order is missing target userId.');
      }

      const userRef = doc(db, 'users', targetUserId);
      const userSnap = await tx.get(userRef);
      if (!userSnap.exists()) {
        throw new Error('Recipient user profile was not found.');
      }
      const userData = userSnap.data() as Record<string, any>;
      const prevCoins = Math.max(0, Math.floor(Number(userData.coins || 0)));
      const baseCoins = Math.max(1, Math.floor(Number(order.coins || 0)));
      const bonusCoins = Math.max(0, Math.floor(Number(order.bonusCoins || 0)));
      creditedCoins = baseCoins + bonusCoins;
      nextCoins = prevCoins + creditedCoins;

      const walletTxRef = doc(db, 'users', targetUserId, 'walletTransactions', txId);
      const notifRef = doc(db, 'users', targetUserId, 'notifications', notifId);
      orderSummaryText = `${creditedCoins.toLocaleString()} Coins (Rs. ${Number(order.totalPkr || 0).toLocaleString()})`;

      tx.update(orderRef, {
        status: 'approved',
        approvedBy: String(adminEmail || auth.currentUser?.email || 'Super Admin').slice(0, 128),
        approvedAt: nowIso,
        updatedAt: nowIso,
        updatedAtMs: nowMs,
      });

      tx.update(userRef, {
        coins: nextCoins,
        lastCoinOrderId: orderId,
        updatedAt: nowIso,
      });

      tx.set(walletTxRef, {
        id: txId,
        userId: targetUserId,
        type: 'recharge',
        direction: 'credit',
        currency: 'coins',
        walletType: 'gifting',
        amount: creditedCoins,
        balanceBefore: prevCoins,
        balanceAfter: nextCoins,
        source: 'whatsapp_coin_order',
        referenceId: orderId,
        title: `Coin Top-Up Approved (${baseCoins.toLocaleString()}${bonusCoins > 0 ? ` + ${bonusCoins.toLocaleString()} bonus` : ''} Coins)`,
        status: 'completed',
        createdAt: nowIso,
        createdAtMs: nowMs,
      });

      tx.set(notifRef, {
        id: notifId,
        recipientId: targetUserId,
        senderId: adminUid,
        type: 'wallet',
        title: 'Coins Credited to Your Wallet',
        body: `Your WhatsApp coin order #${orderId.slice(-6).toUpperCase()} was approved! ${orderSummaryText} added to your Alpha Wallet.`,
        isRead: false,
        createdAt: nowIso,
        createdAtMs: nowMs,
      });
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `coinPurchaseOrders/${orderId}`);
  }

  return { creditedCoins, nextCoins, userId: targetUserId };
}

/**
 * Super Admin rejection for a pending Coin Purchase Order (no coins credited).
 */
export async function rejectCoinPurchaseOrderFirestore(
  orderId: string,
  reason: string,
  adminEmail: string
): Promise<void> {
  const adminUid = auth.currentUser?.uid;
  if (!adminUid) {
    throw new Error('Super Admin authentication required.');
  }
  const nowIso = new Date().toISOString();
  const nowMs = Date.now();
  const cleanReason = String(reason || 'Payment slip could not be verified.').trim().slice(0, 240);
  const orderRef = doc(db, 'coinPurchaseOrders', orderId);
  const notifId = `cpo_rej_${orderId}_${nowMs}`;

  try {
    await runTransaction(db, async (tx) => {
      const orderSnap = await tx.get(orderRef);
      if (!orderSnap.exists()) {
        throw new Error('Coin purchase order not found.');
      }
      const order = orderSnap.data() as CoinPurchaseOrderRecord;
      if (order.status !== 'pending') {
        throw new Error(`Order is already ${order.status}.`);
      }

      tx.update(orderRef, {
        status: 'rejected',
        rejectedReason: cleanReason,
        approvedBy: String(adminEmail || auth.currentUser?.email || 'Super Admin').slice(0, 128),
        updatedAt: nowIso,
        updatedAtMs: nowMs,
      });

      if (order.userId) {
        const notifRef = doc(db, 'users', order.userId, 'notifications', notifId);
        tx.set(notifRef, {
          id: notifId,
          recipientId: order.userId,
          senderId: adminUid,
          type: 'wallet',
          title: 'Coin Order Rejected',
          body: `Your coin order #${orderId.slice(-6).toUpperCase()} was rejected: ${cleanReason}`,
          isRead: false,
          createdAt: nowIso,
          createdAtMs: nowMs,
        });
      }
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `coinPurchaseOrders/${orderId}`);
  }
}




