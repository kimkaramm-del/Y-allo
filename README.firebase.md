# Firebase instructions (added)

To finish Firebase integration for this branch/refactor, follow these steps:

1) Create a Firebase project and a Web app.
2) In project settings > General, copy the config fields and add them to a local .env file at the repo root (do NOT commit this):

VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_STORAGE_BUCKET=...
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...

3) Enable Authentication providers:
   - Google (enable OAuth client and permitted domains)
   - Phone (make sure to configure reCAPTCHA and authorized domains)

4) Install dependencies:
   - npm i firebase

5) Run dev server: npm run dev

Notes:
- Phone sign-in flow uses reCAPTCHA and returns a confirmation object; the UI in /auth handles sending and confirming codes.
- Storage uploads go to paths like chats/{chatId}/{timestamp_filename} and stories/{userId}/{timestamp_filename}.
- Firestore collections used: chats/{chatId}/messages and stories.

Security rules and cloud functions are not applied automatically. Use strict rules in production.
