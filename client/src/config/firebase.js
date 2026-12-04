import { initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
} from 'firebase/auth';

const isPlaceholder = (value) =>
  !value ||
  value.includes('your_') ||
  value.includes('placeholder') ||
  value.includes('HERE');

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

const hasValidConfig = Object.values(firebaseConfig).every(
  (value) => !isPlaceholder(value),
);

let app;
let auth;

if (hasValidConfig) {
  app = initializeApp(firebaseConfig);
  auth = getAuth(app);
} else {
  // Graceful local-dev fallback: auth operations will clearly surface
  // that Firebase credentials are not configured instead of crashing.
  auth = null;
  console.warn(
    '[firebase] VITE_FIREBASE_* env vars are placeholders — running in demo mode. ' +
      'Copy client/.env.example to client/.env and fill in real values to enable Auth.',
  );
}

const provider = new GoogleAuthProvider();

export { auth, provider };

export function loginWithGoogle() {
  if (!auth || !hasValidConfig) {
    return Promise.reject(
      new Error('Firebase Auth is not configured — set VITE_FIREBASE_* env vars.'),
    );
  }
  return signInWithPopup(auth, provider);
}

export function logoutUser() {
  if (!auth || !hasValidConfig) {
    return Promise.reject(
      new Error('Firebase Auth is not configured — set VITE_FIREBASE_* env vars.'),
    );
  }
  return signOut(auth);
}

export function subscribeAuth(callback) {
  if (!auth || !hasValidConfig) {
    // Demo mode: invoke once with null so UI can render a signed-out state,
    // then do not keep listening (no Firebase socket to leak).
    if (typeof callback === 'function') {
      callback(null);
    }
    return () => {};
  }
  return onAuthStateChanged(auth, (user) => {
    if (typeof callback === 'function') {
      callback(user);
    }
  });
}

export { hasValidConfig };
