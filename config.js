import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";
import { getAuth } from "firebase/auth"; 
import { getAnalytics } from "firebase/analytics";


const firebaseConfig = {
  apiKey: "AIzaSyClyvXkGtTFdvvVUV6KXj5hOIf85MPInhU",
  authDomain: "chisend-web2-920fd.firebaseapp.com",
  databaseURL: "https://chisend-web2-920fd-default-rtdb.firebaseio.com",
  projectId: "chisend-web2-920fd",
  storageBucket: "chisend-web2-920fd.firebasestorage.app",
  messagingSenderId: "402742958970",
  appId: "1:402742958970:web:d655aa96d9f0cac72214c3",
  measurementId: "G-3BK7HCXGFZ"
};


const app = initializeApp(firebaseConfig);

// Initialize Firebase services using the modular SDK
const db = getDatabase(app);

// Initialize Firebase Auth with React Native persistence
const auth = getAuth(app);

export { db, auth };


