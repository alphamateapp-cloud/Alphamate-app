# Alpha Mate – Four Feature Update Notes

## Implemented in source
1. Inbox conversation removal: long-press/right-click a chat and choose Delete / Remove Chat. It hides the conversation only for the current account; the other participant's history is retained. A new message from the current account unhides the thread.
2. Party comment clear: Host/moderator Clear Chat action now deletes room/host comments from the active Firestore room session so the listener updates every participant. Gift and system records are retained. Normal viewers do not see the clear control.
3. Android Picture-in-Picture foundation: native Capacitor plugin and Activity PiP entry support are included. PiP is armed while a Party Room screen is active and Android can enter PiP when the user leaves the app. PiP availability depends on Android version/device settings.
4. Notification indicator: replaced the bell glyph in the top bar with a small dot indicator. Existing notification preferences and Capacitor push registration flow are retained.

## Required deployment / verification
- Deploy the updated `firestore.rules` to the same Firebase project before testing. The rules now allow a chat participant to update their own `hiddenFor` state and allow host/moderators to delete room/host comment documents only. Firestore rules are security enforcement; do not omit this deployment.
- Android: run `npm install`, `npm run build`, then `npx cap sync android`; build and test on a physical Android 8.0+ device with PiP enabled in system settings.
- Push notifications outside the app require valid Firebase Cloud Messaging configuration for the Android app (google-services.json / Firebase project), APNs key/capabilities for iOS, and a trusted server/Cloud Function that sends FCM/APNs messages. The client cannot generate remote push delivery by itself. Test with app foreground, background, and terminated.
- PiP currently provides native Activity-level Picture-in-Picture. A custom in-app floating mini-player while navigating between Alpha Mate tabs is a separate UI lifecycle feature and still requires integration/testing; this ZIP does not claim that full in-app mini-player behavior is complete.
- Build/device testing was not performed in this environment. Please run lint/build and physical-device tests before release.
