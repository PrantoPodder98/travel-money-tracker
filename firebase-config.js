// ─────────────────────────────────────────────────────────────────────────────
// Firebase settings for cloud sync.
//
// Paste the config from: Firebase console → Project settings → General →
// "Your apps" → your web app → "SDK setup and configuration" → Config.
//
// These values are meant to be public (they identify your project; they are
// not a password). Who can read/write is controlled by firestore.rules.
//
// Leave it as null to run in "this device only" mode.
// ─────────────────────────────────────────────────────────────────────────────
window.FIREBASE_CONFIG = null;

/* Example — replace null above with something like this:
window.FIREBASE_CONFIG = {
  apiKey: "AIza...",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project",
  storageBucket: "your-project.firebasestorage.app",
  messagingSenderId: "1234567890",
  appId: "1:1234567890:web:abc123"
};
*/
