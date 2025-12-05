// src/config/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage"; // optional
import { getAnalytics } from "firebase/analytics";

// Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyArakGKCp7eRgHQFD-tbauCFkvXBMHuFDc",
  authDomain: "agni01-d6607.firebaseapp.com",
  databaseURL: "https://agni01-d6607-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "agni01-d6607",
  storageBucket: "agni01-d6607.firebasestorage.app",
  messagingSenderId: "570649092040",
  appId: "1:570649092040:web:10f4cd28d76d7483542afd",
  measurementId: "G-TMCN7M8WN7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Optional services
export const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app); // optional

export default app;
