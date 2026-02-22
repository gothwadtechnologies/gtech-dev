
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyDJqjH0PdQ3pNUuEVGsiQJpqH4JSnKX4xs",
  authDomain: "gothwad-technologies.firebaseapp.com",
  databaseURL: "https://gothwad-technologies-default-rtdb.firebaseio.com",
  projectId: "gothwad-technologies",
  storageBucket: "gothwad-technologies.firebasestorage.app",
  messagingSenderId: "394390518444",
  appId: "1:394390518444:web:c9f34323167661a0683d09"
};

// Initialize App Singleton
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

// Initialize and Export Services explicitly using the 'app' instance
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export const rtdb = getDatabase(app);

// Providers
export const googleProvider = new GoogleAuthProvider();

// Actions
export const signInWithGoogle = async () => {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    return result.user;
  } catch (error) {
    console.error("Firebase Login Error:", error);
    throw error;
  }
};

export const logoutUser = () => signOut(auth);

export default app;
