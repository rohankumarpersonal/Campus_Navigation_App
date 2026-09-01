/**
 * firebase-config.js
 * ──────────────────────────────────────────────────────────────
 * Firebase Initialization for Campus Navigation System
 *
 * SETUP INSTRUCTIONS:
 * 1. Go to https://console.firebase.google.com/
 * 2. Create or open your project → Project Settings → Your apps
 * 3. Register a Web App and copy the firebaseConfig object
 * 4. Replace the placeholder values below with your real config
 * 5. Enable Authentication providers:
 *    Firebase Console → Authentication → Sign-in method
 *    ✅ Email/Password   ✅ Google
 * 6. Create Firestore Database (start in test mode for dev)
 * ──────────────────────────────────────────────────────────────
 */

// ── Firebase Project Configuration ──────────────────────────
// ⚠️  Replace ALL values below with your Firebase project config
const firebaseConfig = {
  apiKey: "AIzaSyBN-ogZxUa-oLZQR8Yi2KyMcFY27BY37zQ",
  authDomain: "campusnavigation-4c46c.firebaseapp.com",
  projectId: "campusnavigation-4c46c",
  storageBucket: "campusnavigation-4c46c.firebasestorage.app",
  messagingSenderId: "4855509618825",
  appId: "1:485550961882:web:cab96f9e2ad4d8ce75a1e3",
  measurementId: "G-0P9NX8NPZM"
};

// ── Initialize Firebase App ──────────────────────────────────
// Guard against double-initialization (in case script loaded twice)
if (!firebase.apps || firebase.apps.length === 0) {
  firebase.initializeApp(firebaseConfig);
}

// ── Firebase Service References ──────────────────────────────
const auth = firebase.auth();          // Authentication
const db = firebase.firestore();     // Firestore Database
const storage = firebase.storage();       // Cloud Storage

// ── Firestore Settings ───────────────────────────────────────
// Enable offline persistence for better UX without connectivity
db.enablePersistence({ synchronizeTabs: true })
  .catch(err => {
    if (err.code === 'failed-precondition') {
      // Multiple tabs open; only one can use persistence
      console.warn('[Firebase] Persistence failed: multiple tabs open');
    } else if (err.code === 'unimplemented') {
      // Browser doesn't support persistence
      console.warn('[Firebase] Persistence not supported in this browser');
    }
  });

// ── Google Auth Provider ─────────────────────────────────────
const googleProvider = new firebase.auth.GoogleAuthProvider();
googleProvider.addScope('profile');
googleProvider.addScope('email');
googleProvider.setCustomParameters({ prompt: 'select_account' });

// ── Firestore Collection References ──────────────────────────
const COLLECTIONS = {
  USERS: 'users',
  BUILDINGS: 'buildings',
  ROUTES: 'routes',
  FEEDBACK: 'feedback',
  EMERGENCY: 'emergencyContacts'
};

// Export for use in other modules (window scope since no bundler)
window.CampusNav = window.CampusNav || {};
window.CampusNav.auth = auth;
window.CampusNav.db = db;
window.CampusNav.storage = storage;
window.CampusNav.googleProvider = googleProvider;
window.CampusNav.COLLECTIONS = COLLECTIONS;

console.log('[Firebase] Initialized successfully ✓');
