import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";
import { getAuth } from "firebase/auth"; 
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyDlKKhQ12ed7H_c5Woze7UCugioUjbX6nk",
  authDomain: "chisendd.firebaseapp.com",
  databaseURL: "https://chisendd-default-rtdb.firebaseio.com",
  projectId: "chisendd",
  storageBucket: "chisendd.firebasestorage.app",
  messagingSenderId: "185163765220",
  appId: "1:185163765220:web:94b64a5978de00545ba3f1",
  measurementId: "G-S86RHLB4F5"
};


const app = initializeApp(firebaseConfig);

// Initialize Firebase services using the modular SDK
const db = getDatabase(app);

// Initialize Firebase Auth with React Native persistence
const auth = getAuth(app);

export { db, auth };


