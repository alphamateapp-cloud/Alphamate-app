import { Capacitor } from '@capacitor/core';
import { App as CapacitorApp } from '@capacitor/app';
import { realtimeSocket } from './realtimeSocket';
import { agoraPartyEngine } from './agoraPartyEngine';

export interface ActivePartyLifecycleSession {
  roomId: string;
  roomSessionId?: string;
  roomTitle?: string;
  isHost: boolean;
  isSeated: boolean;
  isMuted: boolean;
  onForegroundResume?: () => void;
}

/**
 * Centralized Party Room Background/Foreground & Network Continuity Manager.
 *
 * Coordinates:
 * - Native Android `alphamate:lifecycle` events dispatched from MainActivity.onStop / onResume
 * - Capacitor `@capacitor/app` `appStateChange` events
 * - Browser `document.visibilitychange` and `window` `online` / `offline` events
 * - `realtimeSocket.setRoomPresenceState('party', roomId, 'background' | 'foreground')`
 * - `agoraPartyEngine.handleForegroundResume` & native `PartyVoiceForegroundService` metadata
 *
 * CRITICAL GUARANTEE:
 * Minimizing the app, switching apps, or locking the screen is NEVER treated as leaving
 * the Party Room, vacating a seat, stopping Agora voice, or ending a host session.
 */
class PartyBackgroundLifecycleManager {
  private session: ActivePartyLifecycleSession | null = null;
  private isBackgrounded = false;
  private initialized = false;
  private lastTransitionAtMs = 0;

  private ensureListenersBound(): void {
    if (this.initialized || typeof window === 'undefined') return;
    this.initialized = true;

    window.addEventListener('alphamate:lifecycle', (ev: Event) => {
      const detail = (ev as CustomEvent<{ state?: string }>).detail;
      if (detail?.state === 'background') {
        this.handleEnterBackground('android_native_stop');
      } else if (detail?.state === 'foreground') {
        this.handleReturnForeground('android_native_resume');
      }
    });

    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'hidden') {
          this.handleEnterBackground('visibility_hidden');
        } else if (document.visibilityState === 'visible') {
          this.handleReturnForeground('visibility_visible');
        }
      });
    }

    window.addEventListener('online', () => {
      if (!this.session) return;
      realtimeSocket.verifyAndRecoverConnection();
      void agoraPartyEngine.handleForegroundResume(this.session.roomId, 'Network restored');
      this.session.onForegroundResume?.();
    });

    if (Capacitor.isNativePlatform()) {
      CapacitorApp.addListener('appStateChange', ({ isActive }) => {
        if (isActive) {
          this.handleReturnForeground('capacitor_app_active');
        } else {
          this.handleEnterBackground('capacitor_app_background');
        }
      }).catch(() => {
        // Native App plugin listener optional if unavailable
      });
    }
  }

  public activatePartyRoom(session: ActivePartyLifecycleSession): void {
    this.ensureListenersBound();
    this.session = { ...session };
    this.isBackgrounded =
      typeof document !== 'undefined' && document.visibilityState === 'hidden';

    agoraPartyEngine.updateSessionMeta({
      roomTitle: session.roomTitle || 'Alpha Mate Party Room',
      isHost: session.isHost,
      active: false,
    });

    realtimeSocket.setRoomPresenceState(
      'party',
      session.roomId,
      this.isBackgrounded ? 'background' : 'foreground',
      { isHost: session.isHost, isSeated: session.isSeated }
    );
  }

  public updatePartyRoomMeta(
    roomId: string,
    patch: Partial<Pick<ActivePartyLifecycleSession, 'roomTitle' | 'isHost' | 'isSeated' | 'isMuted'>>
  ): void {
    if (!this.session || this.session.roomId !== roomId) return;
    this.session = { ...this.session, ...patch };
    agoraPartyEngine.updateSessionMeta({
      roomTitle: this.session.roomTitle || 'Alpha Mate Party Room',
      isHost: this.session.isHost,
      active: false,
    });
  }

  public deactivatePartyRoom(roomId: string): void {
    if (this.session && this.session.roomId === roomId) {
      this.session = null;
      this.isBackgrounded = false;
    }
  }

  public isCurrentlyBackgrounded(): boolean {
    return this.isBackgrounded;
  }

  private handleEnterBackground(_source: string): void {
    if (!this.session) return;
    const now = Date.now();
    if (this.isBackgrounded && now - this.lastTransitionAtMs < 500) return;
    this.isBackgrounded = true;
    this.lastTransitionAtMs = now;

    // Inform server that user is minimized/backgrounded so seat & host stay protected
    // (NEVER sends room:leave, NEVER stops Agora voice, NEVER sets isHostPresent: false).
    realtimeSocket.setRoomPresenceState('party', this.session.roomId, 'background', {
      isHost: this.session.isHost,
      isSeated: this.session.isSeated,
    });
  }

  private handleReturnForeground(source: string): void {
    if (!this.session) return;
    const now = Date.now();
    if (!this.isBackgrounded && now - this.lastTransitionAtMs < 400) return;
    this.isBackgrounded = false;
    this.lastTransitionAtMs = now;

    const current = this.session;
    realtimeSocket.setRoomPresenceState('party', current.roomId, 'foreground', {
      isHost: current.isHost,
      isSeated: current.isSeated,
    });
    realtimeSocket.verifyAndRecoverConnection();
    void agoraPartyEngine.handleForegroundResume(current.roomId, `Foreground resume (${source})`);
    try {
      current.onForegroundResume?.();
    } catch {
      // ignore callback errors
    }
  }
}

export const partyBackgroundLifecycle = new PartyBackgroundLifecycleManager();
