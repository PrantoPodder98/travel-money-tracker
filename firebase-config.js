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
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyCoaPt4NOiTokDUBVse8LfPkNssoekL65c",
  authDomain: "travel-money-tracker-ec64d.firebaseapp.com",
  projectId: "travel-money-tracker-ec64d",
  storageBucket: "travel-money-tracker-ec64d.firebasestorage.app",
  messagingSenderId: "433938183213",
  appId: "1:433938183213:web:2e5f75f1b99ac7901734a4",
  measurementId: "G-KBNM4DSWM4"
};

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
