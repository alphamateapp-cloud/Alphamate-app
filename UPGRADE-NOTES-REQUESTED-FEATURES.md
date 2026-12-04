# Alpha Mate source upgrade – requested feature fixes

This upgrade is based on the supplied `Alphamate-app-main (4).zip` source.

## Integrated in this source
1. **Inbox conversation removal**
   - The inbox now filters conversations whose `hiddenFor` array contains the signed-in user.
   - Removing a conversation marks it hidden only for the current user and stores a clear timestamp.
   - A later message restores visibility for the participants, without deleting the other person's chat history.
2. **Party comment history clearing**
   - Existing host/moderator-only clear action and Firestore role checks were retained.
   - Clearing now pages through all `room` and `host` comments in the active session instead of stopping after the first 450 records.
   - Gift and system records are preserved.
3. **Party minimize / Android PiP**
   - Added a visible Minimize control beside the party Exit control.
   - Enabled Android Picture-in-Picture in the Activity manifest.
   - When a party is active and the user switches apps (Home/app switch), Android enters PiP on supported Android 8.0+ devices.
   - Existing native PiP plugin and room-active arming logic were reused.
4. **Notifications**
   - Existing notification preference controls, FCM token sync, Android notification channels, Firestore-triggered FCM sender, and dot indicator were retained; the supplied source already contained these pieces.

## Important verification / deployment notes
- This is a **source-code upgrade**, not a verified APK/AAB. Build and test on the owner's Android environment before release.
- Use the project's supported Node version (package.json currently requires Node >=24.12.0).
- Run `npm ci`, `npm run lint`, `npm run build`, then `npm run android:sync` and build a fresh APK/AAB.
- Test PiP on a real Android 8.0+ device with PiP permission enabled for Alpha Mate. PiP availability can be restricted by device/OEM settings.
- Push delivery outside the app requires the existing Firebase Cloud Function `sendPushOnNotificationCreated` to be deployed and Firebase Cloud Messaging configured for the Android/iOS app. iOS also requires APNs credentials in Firebase.
- Existing Firestore rules already restrict room-comment deletion to the host/moderator/admin roles. Deploy the project's current `firestore.rules` if it has not already been deployed.
- The supplied source contains no proof of a successful build or device test; verify before publishing.
