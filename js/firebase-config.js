/**
 * Firebase Configuration for ns-3 CodeBuddy (100% Free Spark Plan)
 *
 * SETUP INSTRUCTIONS (3 minutes, NO credit card required):
 * 1. Go to https://console.firebase.google.com/ and click "Create a project"
 * 2. Enable Authentication -> Sign-in method -> Google
 * 3. In Authentication -> Settings -> Authorized domains, add:
 *    jaswanth-coder.github.io
 * 4. Create a Cloud Firestore database (Production mode) and set Rules:
 *      rules_version = '2';
 *      service cloud.firestore {
 *        match /databases/{database}/documents {
 *          match /users/{userId} {
 *            allow read, write: if request.auth != null && request.auth.uid == userId;
 *          }
 *        }
 *      }
 * 5. Register a Web App (</>) in Project Settings and paste your config below.
 *
 * Note: Firebase web config keys are safe to commit in public repos because
 * access is strictly enforced server-side by Firestore Security Rules above.
 */

window.NS3_FIREBASE_CONFIG = {
  apiKey: "AIzaSyCFOuTREi72EMW56GBxWUjv6j-3MN3j4jk",
  authDomain: "ns3-codebuddy.firebaseapp.com",
  projectId: "ns3-codebuddy",
  storageBucket: "ns3-codebuddy.firebasestorage.app",
  messagingSenderId: "814139456603",
  appId: "1:814139456603:web:2ae827ff325fb88707137e",
  measurementId: "G-TZPTRT0XTC"
};

window.isFirebaseConfigured = function () {
  const cfg = window.NS3_FIREBASE_CONFIG;
  return Boolean(
    cfg &&
    cfg.apiKey &&
    cfg.apiKey !== "YOUR_API_KEY" &&
    cfg.projectId &&
    cfg.projectId !== "YOUR_PROJECT_ID"
  );
};
