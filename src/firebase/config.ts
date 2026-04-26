import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { getAnalytics, isSupported } from "firebase/analytics";

/**
 * Firebase Configuration
 * For Firebase JS SDK v7.20.0 and later, measurementId is optional
 * 
 * All services are initialized:
 * - Authentication (Email, Google, GitHub, Phone)
 * - Firestore (Database)
 * - Storage (File uploads, certificates)
 * - Analytics (Usage tracking)
 * 
 * IMPORTANT: All environment variables are REQUIRED
 * Create .env.production with proper values before deploying
 */

// Development fallback values (used only in development)
const devDefaults = {
  apiKey: "AIzaSyAeC19EdIEguzrzb5QCQXlf17-GEPvo6eY",
  authDomain: "skill-coders-48476.firebaseapp.com",
  projectId: "skill-coders-48476",
  storageBucket: "skill-coders-48476.firebasestorage.app",
  messagingSenderId: "406339300833",
  appId: "1:406339300833:web:283903626c0c68999676a0",
  measurementId: "G-6729JQN6M6",
};

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || (import.meta.env.DEV ? devDefaults.apiKey : undefined),
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || (import.meta.env.DEV ? devDefaults.authDomain : undefined),
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || (import.meta.env.DEV ? devDefaults.projectId : undefined),
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || (import.meta.env.DEV ? devDefaults.storageBucket : undefined),
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || (import.meta.env.DEV ? devDefaults.messagingSenderId : undefined),
  appId: import.meta.env.VITE_FIREBASE_APP_ID || (import.meta.env.DEV ? devDefaults.appId : undefined),
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || (import.meta.env.DEV ? devDefaults.measurementId : undefined),
};

// Validate configuration in production
if (import.meta.env.PROD) {
  const required = ['apiKey', 'authDomain', 'projectId', 'appId'];
  for (const key of required) {
    if (!firebaseConfig[key as keyof typeof firebaseConfig]) {
      console.error(`❌ CRITICAL: Missing required Firebase configuration: ${key}`);
      console.error(`Set VITE_FIREBASE_${key.toUpperCase()} in your .env.production file`);
    }
  }
}

// Initialize Firebase App
const app = initializeApp(firebaseConfig);

// Initialize Authentication Service
export const auth = getAuth(app);

// Initialize Firestore Database
export const db = getFirestore(app);

// Initialize Storage Service
export const storage = getStorage(app);

// Initialize Analytics (optional, only if supported in browser)
let analytics: any = null;
isSupported().then(supported => {
  if (supported) {
    analytics = getAnalytics(app);
  }
});

export { analytics };
export default app;
