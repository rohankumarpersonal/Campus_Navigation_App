/**
 * auth.js
 * ─────────────────────────────────────────────────────────────
 * Firebase Authentication Module — Campus Navigation System
 * Handles: Sign-in, Sign-up, Google auth, Sign-out, Session
 * ─────────────────────────────────────────────────────────────
 */

(function () {
  'use strict';

  const { auth, db, googleProvider, COLLECTIONS } = window.CampusNav;

  // ── Auth State Observer ──────────────────────────────────────
  // Fires on every page load; redirect logic handled per-page via utils.js
  auth.onAuthStateChanged(async (user) => {
    if (user) {
      // Merge user profile into Firestore (upsert)
      try {
        await db.collection(COLLECTIONS.USERS).doc(user.uid).set({
          uid:         user.uid,
          email:       user.email,
          displayName: user.displayName || '',
          photoURL:    user.photoURL || '',
          lastLogin:   firebase.firestore.FieldValue.serverTimestamp(),
        }, { merge: true });
      } catch (e) {
        console.warn('[Auth] Could not update user doc:', e.message);
      }

      // Broadcast event so pages can react
      document.dispatchEvent(new CustomEvent('authStateChanged', { detail: { user } }));
    } else {
      document.dispatchEvent(new CustomEvent('authStateChanged', { detail: { user: null } }));
    }
  });

  // ── Sign In with Email & Password ────────────────────────────
  async function signInWithEmail(email, password) {
    try {
      const result = await auth.signInWithEmailAndPassword(email, password);
      return { success: true, user: result.user };
    } catch (error) {
      return { success: false, error: _humanizeError(error) };
    }
  }

  // ── Register with Email & Password ──────────────────────────
  async function registerWithEmail(email, password, displayName, role = 'student') {
    try {
      const result = await auth.createUserWithEmailAndPassword(email, password);
      const user   = result.user;

      // Update profile display name
      await user.updateProfile({ displayName });

      // Create user document in Firestore
      await db.collection(COLLECTIONS.USERS).doc(user.uid).set({
        uid:         user.uid,
        email:       user.email,
        displayName,
        role,                           // student | teacher | visitor | admin
        photoURL:    '',
        createdAt:   firebase.firestore.FieldValue.serverTimestamp(),
        lastLogin:   firebase.firestore.FieldValue.serverTimestamp(),
        isActive:    true,
      });

      return { success: true, user };
    } catch (error) {
      return { success: false, error: _humanizeError(error) };
    }
  }

  // ── Sign In with Google ──────────────────────────────────────
  async function signInWithGoogle(role = 'visitor') {
    try {
      const result = await auth.signInWithPopup(googleProvider);
      const user   = result.user;

      // Sync user doc in Firestore without blocking sign-in redirect if Firestore is slow/offline
      try {
        const docRef = db.collection(COLLECTIONS.USERS).doc(user.uid);
        const syncProfile = async () => {
          const doc = await docRef.get();
          if (!doc.exists) {
            await docRef.set({
              uid:         user.uid,
              email:       user.email,
              displayName: user.displayName || '',
              photoURL:    user.photoURL || '',
              role,
              createdAt:   firebase.firestore.FieldValue.serverTimestamp(),
              lastLogin:   firebase.firestore.FieldValue.serverTimestamp(),
              isActive:    true,
            });
          } else {
            await docRef.update({ lastLogin: firebase.firestore.FieldValue.serverTimestamp() });
          }
        };
        await Promise.race([
          syncProfile(),
          new Promise(resolve => setTimeout(resolve, 2500))
        ]);
      } catch (dbErr) {
        console.warn('[Auth] Could not sync Google user profile:', dbErr.message);
      }

      return { success: true, user };
    } catch (error) {
      return { success: false, error: _humanizeError(error) };
    }
  }

  // ── Sign Out ─────────────────────────────────────────────────
  async function signOut() {
    try {
      await auth.signOut();
      // Clear any cached data
      localStorage.removeItem('campus_nav_user');
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  // ── Password Reset ───────────────────────────────────────────
  async function sendPasswordReset(email) {
    try {
      await auth.sendPasswordResetEmail(email);
      return { success: true };
    } catch (error) {
      return { success: false, error: _humanizeError(error) };
    }
  }

  // ── Get Current User ─────────────────────────────────────────
  function getCurrentUser() {
    return auth.currentUser;
  }

  // ── Get User Role from Firestore ─────────────────────────────
  async function getUserRole(uid) {
    try {
      const doc = await db.collection(COLLECTIONS.USERS).doc(uid).get();
      return doc.exists ? (doc.data().role || 'visitor') : 'visitor';
    } catch {
      return 'visitor';
    }
  }

  // ── Error Code → Human Message ───────────────────────────────
  function _humanizeError(error) {
    console.error('[Auth Error]', error);
    const code = error.code || '';
    const messages = {
      'auth/user-not-found':         'No account found with this email.',
      'auth/wrong-password':         'Incorrect password. Please try again.',
      'auth/invalid-email':          'Please enter a valid email address.',
      'auth/email-already-in-use':   'This email is already registered.',
      'auth/weak-password':          'Password must be at least 6 characters.',
      'auth/too-many-requests':      'Too many attempts. Please try again later.',
      'auth/network-request-failed': 'Network error. Check your connection.',
      'auth/popup-closed-by-user':   'Sign-in popup was closed. Please try again.',
      'auth/cancelled-popup-request':'Only one sign-in popup allowed at a time.',
      'auth/invalid-credential':     'Invalid credentials. Please check and try again.',
      'auth/operation-not-allowed':  'Email/Password sign-in is not enabled in Firebase Console.',
    };
    return messages[code] || error.message || 'An error occurred. Please try again.';
  }

  // ── Export to Global Namespace ───────────────────────────────
  window.CampusNav.Auth = {
    signInWithEmail,
    registerWithEmail,
    signInWithGoogle,
    signOut,
    sendPasswordReset,
    getCurrentUser,
    getUserRole,
  };

  console.log('[Auth] Module loaded ✓');
})();
