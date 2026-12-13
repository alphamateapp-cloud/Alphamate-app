import { Capacitor, registerPlugin, PluginListenerHandle } from '@capacitor/core';

export type AgoraPartyNativeEventName =
  | 'joined'
  | 'userJoined'
  | 'userOffline'
  | 'userMuteAudio'
  | 'connectionState'
  | 'audioVolume'
  | 'tokenWillExpire'
  | 'requestToken'
  | 'audioRouteChanged'
  | 'audioFocusChanged'
  | 'networkQuality'
  | 'error';

export interface AgoraPartyNativeStatus {
  initialized: boolean;
  inChannel: boolean;
  joining?: boolean;
  channel: string;
  uid: number;
  isPublishing: boolean;
  userMuted: boolean;
  foregroundServiceRunning: boolean;
}

export interface AgoraPartyNativePlugin {
  initialize(options: { appId: string }): Promise<{ initialized: boolean }>;
  checkMicrophonePermission(): Promise<{ granted: boolean; state: string }>;
  requestMicrophonePermission(): Promise<{ granted: boolean; state: string }>;
  getLastCrashReport(): Promise<{
    hasCrash: boolean;
    timestamp?: number;
    thread?: string;
    exceptionClass?: string;
    message?: string;
    stack?: string;
    device?: string;
  }>;
  join(options: { channel: string; token: string; uid: number; publish: boolean }): Promise<{ accepted: boolean; channel: string; uid: number }>;
  setMuted(options: { muted: boolean }): Promise<{ muted: boolean }>;
  setCanPublish(options: { enabled: boolean }): Promise<{ enabled: boolean }>;
  renewToken(options: { token: string }): Promise<{ renewed: boolean }>;
  setSpeaker(options: { enabled: boolean }): Promise<{ enabled: boolean }>;
  setVoiceEffect(options: { preset: string }): Promise<{ preset: string }>;
  updateSessionMeta(options: {
    roomTitle?: string;
    isHost?: boolean;
    active?: boolean;
  }): Promise<{ updated: boolean; foregroundServiceRunning: boolean }>;
  ensureBackgroundAudioAlive(): Promise<{ active: boolean; foregroundServiceRunning: boolean }>;
  getEngineStatus(): Promise<AgoraPartyNativeStatus>;
  leave(): Promise<{ left: boolean }>;
  destroy(): Promise<{ destroyed: boolean }>;
  addListener(eventName: AgoraPartyNativeEventName, listenerFunc: (event: any) => void): Promise<PluginListenerHandle>;
}

const NativeAgoraParty = registerPlugin<AgoraPartyNativePlugin>('AgoraParty');

export const agoraPartyNative = {
  isAvailable: () => Capacitor.isNativePlatform() && Capacitor.getPlatform() === 'android',
  initialize: (appId: string) => NativeAgoraParty.initialize({ appId }),
  checkMicrophonePermission: () => NativeAgoraParty.checkMicrophonePermission(),
  requestMicrophonePermission: () => NativeAgoraParty.requestMicrophonePermission(),
  getLastCrashReport: () => NativeAgoraParty.getLastCrashReport(),
  join: (channel: string, token: string, uid: number, publish: boolean) =>
    NativeAgoraParty.join({ channel, token, uid, publish }),
  setMuted: (muted: boolean) => NativeAgoraParty.setMuted({ muted }),
  setCanPublish: (enabled: boolean) => NativeAgoraParty.setCanPublish({ enabled }),
  renewToken: (token: string) => NativeAgoraParty.renewToken({ token }),
  setSpeaker: (enabled: boolean) => NativeAgoraParty.setSpeaker({ enabled }),
  setVoiceEffect: (preset: string) => NativeAgoraParty.setVoiceEffect({ preset }),
  updateSessionMeta: (options: { roomTitle?: string; isHost?: boolean; active?: boolean }) =>
    NativeAgoraParty.updateSessionMeta(options),
  ensureBackgroundAudioAlive: () => NativeAgoraParty.ensureBackgroundAudioAlive(),
  getEngineStatus: () => NativeAgoraParty.getEngineStatus(),
  leave: () => NativeAgoraParty.leave(),
  destroy: () => NativeAgoraParty.destroy(),
  addListener: NativeAgoraParty.addListener.bind(NativeAgoraParty),
};
