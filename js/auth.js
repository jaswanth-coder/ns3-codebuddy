/**
 * ns-3 CodeBuddy Cloud Authentication & Progress Sync (Firebase v10 CDN)
 * - Supports Google (Gmail) Sign-In on static GitHub Pages
 * - Quota-safe Firestore writes (syncs on login, solve, test run, or manual sync — never per keystroke)
 * - Automatic Guest-to-Cloud progress merge (never loses local solved challenges)
 * - Graceful offline / unconfigured fallback to localStorage
 */

const CloudAuth = (() => {
  const FIREBASE_VERSION = "10.12.2";
  const CDN_BASE = `https://www.gstatic.com/firebasejs/${FIREBASE_VERSION}`;

  let app = null;
  let auth = null;
  let db = null;
  let sdk = null;
  let currentUser = null;
  let initialized = false;
  let syncStatus = "guest"; // 'guest' | 'syncing' | 'synced' | 'offline' | 'error'

  let callbacks = {
    onAuthChange: () => {},
    onSyncStatusChange: () => {},
    onCloudDataLoaded: () => {},
    onNotConfigured: () => {},
    onError: () => {}
  };

  function setSyncStatus(status, detail = "") {
    syncStatus = status;
    callbacks.onSyncStatusChange(status, detail);
  }

  async function loadFirebaseSdk() {
    if (sdk) return sdk;
    const [appMod, authMod, firestoreMod] = await Promise.all([
      import(`${CDN_BASE}/firebase-app.js`),
      import(`${CDN_BASE}/firebase-auth.js`),
      import(`${CDN_BASE}/firebase-firestore.js`)
    ]);
    sdk = { ...appMod, ...authMod, ...firestoreMod };
    return sdk;
  }

  /**
   * Initialize Firebase Auth & Firestore if configured.
   */
  async function init(userCallbacks = {}) {
    callbacks = { ...callbacks, ...userCallbacks };

    if (typeof window.isFirebaseConfigured !== "function" || !window.isFirebaseConfigured()) {
      setSyncStatus("guest", "Local storage mode");
      callbacks.onAuthChange(null);
      return false;
    }

    try {
      const fb = await loadFirebaseSdk();
      app = fb.initializeApp(window.NS3_FIREBASE_CONFIG);
      auth = fb.getAuth(app);
      db = fb.getFirestore(app);
      initialized = true;

      fb.onAuthStateChanged(auth, async (user) => {
        currentUser = user || null;
        callbacks.onAuthChange(currentUser);

        if (currentUser) {
          await loadAndMergeCloudProgress();
        } else {
          setSyncStatus("guest", "Signed out");
        }
      });

      return true;
    } catch (err) {
      console.error("Firebase initialization failed:", err);
      setSyncStatus("error", "Auth init error");
      callbacks.onError("Could not initialize Google Sign-In. Running in offline Guest Mode.");
      return false;
    }
  }

  /**
   * Trigger Google Sign-In popup.
   */
  async function signInWithGoogle() {
    if (typeof window.isFirebaseConfigured !== "function" || !window.isFirebaseConfigured()) {
      callbacks.onNotConfigured();
      return null;
    }

    if (!initialized) {
      const ok = await init(callbacks);
      if (!ok) return null;
    }

    try {
      setSyncStatus("syncing", "Signing in...");
      const provider = new sdk.GoogleAuthProvider();
      provider.setCustomParameters({ prompt: "select_account" });
      const result = await sdk.signInWithPopup(auth, provider);
      return result.user;
    } catch (err) {
      if (err.code === "auth/popup-closed-by-user" || err.code === "auth/cancelled-popup-request") {
        setSyncStatus("guest", "Sign-in cancelled");
        return null;
      }
      console.error("Google Sign-In error:", err);
      setSyncStatus("error", "Sign-in failed");
      const hint = err.code === "auth/unauthorized-domain"
        ? "Add this domain to Firebase Console -> Authentication -> Settings -> Authorized domains."
        : (err.message || "Google Sign-In failed.");
      callbacks.onError(hint);
      return null;
    }
  }

  /**
   * Sign out of Google account (keeps local progress intact).
   */
  async function signOut() {
    if (!initialized || !auth) return;
    try {
      await sdk.signOut(auth);
      currentUser = null;
      setSyncStatus("guest", "Signed out");
    } catch (err) {
      console.error("Sign-out error:", err);
    }
  }

  /**
   * Gather all local drafts from localStorage (keyed by challenge ID).
   */
  function collectLocalDrafts(challengeList) {
    const drafts = {};
    (challengeList || []).forEach((ch) => {
      const val = localStorage.getItem(`ns3_code_${ch.id}`);
      if (val && val !== ch.starterCode) {
        drafts[ch.id] = val;
      }
    });
    return drafts;
  }

  /**
   * Read user progress from Firestore, merge with local guest progress,
   * and notify the app controller.
   */
  async function loadAndMergeCloudProgress() {
    if (!initialized || !currentUser || !db) return;

    setSyncStatus("syncing", "Loading cloud progress...");
    try {
      const userRef = sdk.doc(db, "users", currentUser.uid);
      const snap = await sdk.getDoc(userRef);

      const cloudData = snap.exists() ? snap.data() : {
        solvedChallenges: [],
        drafts: {},
        lastChallengeId: null
      };

      callbacks.onCloudDataLoaded(cloudData, !snap.exists());
      setSyncStatus("synced", "Cloud Synced");
    } catch (err) {
      console.error("Failed to load cloud progress:", err);
      setSyncStatus("offline", "Offline (saved locally)");
    }
  }

  /**
   * Quota-safe save to Cloud Firestore.
   * Only call on solve, test run, merge, or explicit user sync.
   */
  async function saveProgressToCloud({ solvedIds, totalXp, drafts, lastChallengeId }) {
    if (!initialized || !currentUser || !db) return false;

    setSyncStatus("syncing", "Saving to cloud...");
    try {
      const userRef = sdk.doc(db, "users", currentUser.uid);
      await sdk.setDoc(
        userRef,
        {
          email: currentUser.email || "",
          displayName: currentUser.displayName || "",
          photoURL: currentUser.photoURL || "",
          solvedChallenges: Array.from(solvedIds || []),
          totalXp: Number(totalXp) || 0,
          drafts: drafts || {},
          lastChallengeId: lastChallengeId || null,
          updatedAt: sdk.serverTimestamp()
        },
        { merge: true }
      );
      setSyncStatus("synced", "Cloud Synced");
      return true;
    } catch (err) {
      console.error("Cloud save failed:", err);
      setSyncStatus("offline", "Sync failed (saved locally)");
      return false;
    }
  }

  return {
    init,
    signInWithGoogle,
    signOut,
    saveProgressToCloud,
    collectLocalDrafts,
    getCurrentUser: () => currentUser,
    getSyncStatus: () => syncStatus,
    isConfigured: () => typeof window.isFirebaseConfigured === "function" && window.isFirebaseConfigured()
  };
})();

if (typeof module !== "undefined" && module.exports) {
  module.exports = { CloudAuth };
}
