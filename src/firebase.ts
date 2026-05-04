// src/firebase.ts

// Import Firebase core
import { initializeApp } from "firebase/app";

// Import Firestore database
import { getFirestore } from "firebase/firestore";

// Import Firebase Authentication
import { getAuth, GoogleAuthProvider } from "firebase/auth";

// 🔥 Your Firebase configuration (from Firebase Console)
// 🔐 Load config from .env file
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

// 🚀 Initialize Firebase app
const app = initializeApp(firebaseConfig);

// 📦 Initialize Firestore database
export const db = getFirestore(app);

// Firebase Authentication.
export const auth = getAuth(app);

// Google Auth provider for sign-in.
export const googleProvider = new GoogleAuthProvider();