/**
 * db.js
 * ─────────────────────────────────────────────────────────────
 * Firestore Database Module — Campus Navigation System
 * Provides CRUD operations for all collections
 * ─────────────────────────────────────────────────────────────
 */

(function () {
  'use strict';

  const { db, COLLECTIONS } = window.CampusNav;

  // ══════════════════════════════════════════════════════════
  // BUILDINGS
  // ══════════════════════════════════════════════════════════

  /** Fetch all buildings from Firestore */
  async function getBuildings() {
    try {
      const snap = await db.collection(COLLECTIONS.BUILDINGS).orderBy('name').get();
      return snap.docs.map(d => ({ id: d.id, ...d.data() }));
    } catch (e) {
      console.error('[DB] getBuildings error:', e);
      // Fallback to local data if Firestore unavailable
      return window.CampusNav.MapConfig.CAMPUS_BUILDINGS;
    }
  }

  /** Add a new building */
  async function addBuilding(data) {
    try {
      const ref = await db.collection(COLLECTIONS.BUILDINGS).add({
        ...data,
        createdAt: firebase.firestore.FieldValue.serverTimestamp(),
        updatedAt: firebase.firestore.FieldValue.serverTimestamp(),
      });
      return { success: true, id: ref.id };
    } catch (e) {
      return { success: false, error: e.message };
    }
  }

  /** Update an existing building */
  async function updateBuilding(id, data) {
    try {
      await db.collection(COLLECTIONS.BUILDINGS).doc(id).update({
        ...data,
        updatedAt: firebase.firestore.FieldValue.serverTimestamp(),
      });
      return { success: true };
    } catch (e) {
      return { success: false, error: e.message };
    }
  }

  /** Delete a building */
  async function deleteBuilding(id) {
    try {
      await db.collection(COLLECTIONS.BUILDINGS).doc(id).delete();
      return { success: true };
    } catch (e) {
      return { success: false, error: e.message };
    }
  }

  // ══════════════════════════════════════════════════════════
  // FEEDBACK
  // ══════════════════════════════════════════════════════════

  /** Submit user feedback */
  async function submitFeedback(data) {
    try {
      await db.collection(COLLECTIONS.FEEDBACK).add({
        name:      data.name      || 'Anonymous',
        email:     data.email     || '',
        rating:    data.rating    || 5,
        category:  data.category  || 'General',
        message:   data.message   || '',
        userId:    data.userId    || null,
        createdAt: firebase.firestore.FieldValue.serverTimestamp(),
        isRead:    false,
      });
      return { success: true };
    } catch (e) {
      return { success: false, error: e.message };
    }
  }

  /** Get all feedback (admin only) */
  async function getFeedback(limit = 50) {
    try {
      const snap = await db.collection(COLLECTIONS.FEEDBACK)
        .orderBy('createdAt', 'desc')
        .limit(limit)
        .get();
      return snap.docs.map(d => ({ id: d.id, ...d.data() }));
    } catch (e) {
      console.error('[DB] getFeedback error:', e);
      return [];
    }
  }

  /** Mark feedback as read */
  async function markFeedbackRead(id) {
    try {
      await db.collection(COLLECTIONS.FEEDBACK).doc(id).update({ isRead: true });
      return { success: true };
    } catch (e) {
      return { success: false, error: e.message };
    }
  }

  // ══════════════════════════════════════════════════════════
  // EMERGENCY CONTACTS
  // ══════════════════════════════════════════════════════════

  /** Get emergency contacts */
  async function getEmergencyContacts() {
    try {
      const snap = await db.collection(COLLECTIONS.EMERGENCY).orderBy('order').get();
      if (snap.empty) return _defaultEmergencyContacts();
      return snap.docs.map(d => ({ id: d.id, ...d.data() }));
    } catch (e) {
      // Return hardcoded defaults if Firestore unavailable
      return _defaultEmergencyContacts();
    }
  }

  /** Update an emergency contact */
  async function updateEmergencyContact(id, data) {
    try {
      await db.collection(COLLECTIONS.EMERGENCY).doc(id).set({
        ...data,
        updatedAt: firebase.firestore.FieldValue.serverTimestamp(),
      }, { merge: true });
      return { success: true };
    } catch (e) {
      return { success: false, error: e.message };
    }
  }

  /** Default emergency contacts (shown when Firestore is not configured) */
  function _defaultEmergencyContacts() {
    return [
      { id: 'security',    icon: '🛡️', title: 'Security Office',  phone: '+91 40 2345 9100', description: 'Campus security control room. Available 24/7 for any security-related emergencies.', color: '#1d4ed8', bg: '#dbeafe', order: 1 },
      { id: 'medical',     icon: '🏥', title: 'Medical Center',    phone: '+91 40 2345 9101', description: 'On-campus clinic with first aid facilities, doctor on duty, and ambulance service.', color: '#059669', bg: '#d1fae5', order: 2 },
      { id: 'fire',        icon: '🔥', title: 'Fire Emergency',    phone: '101',              description: 'For fire emergencies on campus. Fire extinguishers located on every floor of every building.', color: '#dc2626', bg: '#fee2e2', order: 3 },
      { id: 'admin',       icon: '📋', title: 'Administration',    phone: '+91 40 2345 9102', description: 'Administrative office for urgent academic or non-emergency campus matters.', color: '#7c3aed', bg: '#ede9fe', order: 4 },
      { id: 'warden',      icon: '🏠', title: 'Hostel Warden',     phone: '+91 40 2345 9103', description: 'Hostel warden office for residential emergencies, lockouts, and welfare concerns.', color: '#be185d', bg: '#fce7f3', order: 5 },
    ];
  }

  // ══════════════════════════════════════════════════════════
  // USERS (Admin)
  // ══════════════════════════════════════════════════════════

  /** Get all users (admin only) */
  async function getAllUsers(limit = 100) {
    try {
      const snap = await db.collection(COLLECTIONS.USERS)
        .orderBy('createdAt', 'desc')
        .limit(limit)
        .get();
      return snap.docs.map(d => ({ id: d.id, ...d.data() }));
    } catch (e) {
      console.error('[DB] getAllUsers error:', e);
      return [];
    }
  }

  /** Update user role */
  async function updateUserRole(uid, role) {
    try {
      await db.collection(COLLECTIONS.USERS).doc(uid).update({ role });
      return { success: true };
    } catch (e) {
      return { success: false, error: e.message };
    }
  }

  // ══════════════════════════════════════════════════════════
  // STATS (Admin Dashboard)
  // ══════════════════════════════════════════════════════════

  /** Get summary stats for admin dashboard */
  async function getDashboardStats() {
    try {
      const [usersSnap, buildingsSnap, feedbackSnap] = await Promise.all([
        db.collection(COLLECTIONS.USERS).get(),
        db.collection(COLLECTIONS.BUILDINGS).get(),
        db.collection(COLLECTIONS.FEEDBACK).get(),
      ]);
      return {
        totalUsers:     usersSnap.size,
        totalBuildings: buildingsSnap.size,
        totalFeedback:  feedbackSnap.size,
        unreadFeedback: feedbackSnap.docs.filter(d => !d.data().isRead).length,
      };
    } catch (e) {
      return { totalUsers: 0, totalBuildings: 0, totalFeedback: 0, unreadFeedback: 0 };
    }
  }

  // ══════════════════════════════════════════════════════════
  // ROUTES
  // ══════════════════════════════════════════════════════════

  /** Save a route for later (e.g., favorite routes) */
  async function saveRoute(data) {
    try {
      await db.collection(COLLECTIONS.ROUTES).add({
        ...data,
        createdAt: firebase.firestore.FieldValue.serverTimestamp(),
      });
      return { success: true };
    } catch (e) {
      return { success: false, error: e.message };
    }
  }

  // ── Export ───────────────────────────────────────────────────
  window.CampusNav.DB = {
    // Buildings
    getBuildings,
    addBuilding,
    updateBuilding,
    deleteBuilding,
    // Feedback
    submitFeedback,
    getFeedback,
    markFeedbackRead,
    // Emergency
    getEmergencyContacts,
    updateEmergencyContact,
    // Users
    getAllUsers,
    updateUserRole,
    // Stats
    getDashboardStats,
    // Routes
    saveRoute,
  };

  console.log('[DB] Module loaded ✓');
})();
