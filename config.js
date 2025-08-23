import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";
import { getAuth } from "firebase/auth"; 
import { getAnalytics } from "firebase/analytics";


const firebaseConfig = {
  apiKey: "AIzaSyBrCQlX8dKlnZwW2KL7KmOugwW-M5mJNoY",
  authDomain: "chisend-pos008.firebaseapp.com",
  databaseURL: "https://chisend-pos008-default-rtdb.firebaseio.com",
  projectId: "chisend-pos008",
  storageBucket: "chisend-pos008.firebasestorage.app",
  messagingSenderId: "653804998004",
  appId: "1:653804998004:web:82acd7d769c451f018f021",
  measurementId: "G-8KF8PMH3QX"
};


const app = initializeApp(firebaseConfig);

// Initialize Firebase services using the modular SDK
const db = getDatabase(app);

// Initialize Firebase Auth with React Native persistence
const auth = getAuth(app);

export { db, auth };


