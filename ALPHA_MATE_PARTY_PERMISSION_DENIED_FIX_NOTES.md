# Alpha Mate Party Room permission-denied diagnosis

## What the screenshot shows
The app's Party Room create flow reaches the Firestore write and receives `Missing or insufficient permissions.` This is a Firestore Rules rejection (`permission-denied`), not a seat-capacity or level-unlock error.

## Source change
`src/context/AppContext.tsx` now detects Firestore `permission-denied` and displays a useful diagnostic containing:
- the Firebase project/database rules deployment check;
- the authenticated user's `users/{uid}` party restriction fields to inspect.

The existing moderation restriction is intentionally NOT bypassed. The Firestore rule `isCurrentUserAllowedForParty()` must remain enforced so blocked/suspended accounts cannot create rooms.

## Required Firebase-side checks before retry
1. Confirm `firebase-applet-config.json` projectId and firestoreDatabaseId match the Firebase Console project and the selected Firestore database.
2. In Firebase Console -> Firestore Database -> Rules, deploy the repository's current `firestore.rules` to that exact database.
3. Inspect `users/{authenticated UID}` for `partyDisabled`, `partySuspended`, `partyRestricted`, and expiry/reason fields. If a restriction is present, an authorized admin must remove/expire it; do not manually bypass it in client code.
4. Sign out/in after rule deployment and test creating a Level 1 room first, then Level 2 if the account level qualifies.

## Important
This ZIP contains source changes and diagnostic guidance. Firestore Rules are enforced remotely by Firebase and cannot be activated merely by uploading this ZIP to the frontend host. Deploy the rules to the correct Firebase database before expecting the permission error to clear.
