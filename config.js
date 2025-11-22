import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";
import { getAuth } from "firebase/auth"; 
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyBvE9xjV5_OfVcy2BxzVhUd4QBB3oxdvzo",
  authDomain: "chisendwebpos.firebaseapp.com",
  databaseURL: "https://chisendwebpos-default-rtdb.firebaseio.com",
  projectId: "chisendwebpos",
  storageBucket: "chisendwebpos.firebasestorage.app",
  messagingSenderId: "687559562262",
  appId: "1:687559562262:web:0c89a55726985b8ef89137",
  measurementId: "G-KR2P8JKVVP"
};

const app = initializeApp(firebaseConfig);

// Initialize Firebase services using the modular SDK
const db = getDatabase(app);

// Initialize Firebase Auth with React Native persistence
const auth = getAuth(app);

export { db, auth };


