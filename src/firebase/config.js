import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Verified API configuration - Last Updated: 2026-05-16
const firebaseConfig = {
  apiKey: "AIzaSyAVtIQhJh5HL-BS80EU2aF098IJM7NQgds",
  authDomain: "placepilot-e3b1c.firebaseapp.com",
  projectId: "placepilot-e3b1c",
  storageBucket: "placepilot-e3b1c.firebasestorage.app",
  messagingSenderId: "125492076130",
  appId: "1:125492076130:web:e250ad5de0efaa97c37b3b"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

