import { registerPlugin } from '@capacitor/core';
import { Capacitor } from '@capacitor/core';

interface PartyPictureInPicturePlugin {
  setEnabled(options: { enabled: boolean }): Promise<void>;
  enter(): Promise<void>;
}

const NativePiP = registerPlugin<PartyPictureInPicturePlugin>('PartyPictureInPicture');

export async function setPartyPictureInPictureEnabled(enabled: boolean): Promise<void> {
  if (!Capacitor.isNativePlatform()) return;
  try {
    await NativePiP.setEnabled({ enabled });
  } catch (error) {
    console.warn('Unable to update party PiP state:', error);
  }
}

export async function enterPartyPictureInPicture(): Promise<boolean> {
  if (!Capacitor.isNativePlatform()) return false;
  try {
    await NativePiP.enter();
    return true;
  } catch (error) {
    console.warn('Unable to enter party PiP:', error);
    return false;
  }
}
