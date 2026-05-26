# Deployment and CI instructions

This repository now includes GitHub Actions workflows and Firebase config placeholders to help you build and deploy the app.

Workflows added
- .github/workflows/ci.yml — runs on pushes to refactor/src-kakao and PRs to main. Installs deps and runs build/lint if available.
- .github/workflows/deploy-firebase.yml — builds and deploys to Firebase Hosting on push to main. Requires repository secrets (see below).

Firebase files
- firebase.json — hosting configuration (serves the single-page app from dist/)
- .firebaserc — placeholder for default project id
- firestore.rules, storage.rules — example security rules for Firestore and Storage (development-friendly)

Required repository secrets (add these in GitHub > Settings > Secrets > Actions):
- VITE_FIREBASE_API_KEY
- VITE_FIREBASE_AUTH_DOMAIN
- VITE_FIREBASE_PROJECT_ID
- VITE_FIREBASE_STORAGE_BUCKET
- VITE_FIREBASE_MESSAGING_SENDER_ID
- VITE_FIREBASE_APP_ID
- FIREBASE_TOKEN  # CI token for firebase deploy (use `firebase login:ci` to generate)

Optional: instead of FIREBASE_TOKEN you can configure a service account and use the FirebaseExtended/action-hosting-deploy action.

Local testing
1. Install dependencies
   npm install
2. Add a local .env.local with VITE_... variables (do NOT commit it).
3. Run dev server
   npm run dev

Notes
- The deploy workflow assumes the production build output is in `dist/`. If your bundler outputs to a different folder (e.g. build/), update firebase.json and workflow build step.
- Review and tighten Firestore/Storage rules before using in production.
