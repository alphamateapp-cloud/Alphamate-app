import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.alphamate.liveparty',
  appName: 'Alpha Mate',
  webDir: 'dist',
  server: {
    androidScheme: 'https',
    cleartext: true,
  },
  android: {
    allowMixedContent: true,
    // Keep captureInput=false so Chromium WebView exposes its full native InputConnection
    // (enables device keyboard Voice Typing mic, Auto-Correction, Word Predictions & Urdu IME).
    captureInput: false,
    backgroundColor: '#09070F',
    buildOptions: {
      keystorePath: 'release-key.jks',
      keystoreAlias: 'alphamate',
    },
  },
  plugins: {
    StatusBar: {
      overlaysWebView: false,
      style: 'DARK',
      backgroundColor: '#09070F',
    },
    PushNotifications: {
      presentationOptions: ['badge', 'sound', 'alert'],
    },
    FirebaseAuthentication: {
      providers: ['google.com'],
      skipNativeAuth: false,
    },
  },
};

export default config;
