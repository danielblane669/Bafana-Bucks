import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
// IMPORTANT: Please double-check that every value here EXACTLY matches the
// configuration object from your Firebase project settings. A small typo,
// especially in `authDomain` or `storageBucket`, will cause connection errors.
const firebaseConfig = {
  apiKey: "AIzaSyA2V6eVUEqJJjbefw_m9Bl9I__U-Zezoz0",
  authDomain: "bafana-bucks.firebaseapp.com",
  projectId: "bafana-bucks",
  storageBucket: "bafana-bucks.firebasestorage.app",
  messagingSenderId: "1006698443064",
  appId: "1:1006698443064:web:af2539e25808125bc111cd"
};

// --- Checklist for Firestore Connection Errors ---
// 1. Have you enabled Firestore in your Firebase project? Go to the Firestore Database section and create a database.
// 2. Do your Firestore Security Rules allow read/write access? This is a very common issue.
//    Go to Firestore -> Rules and ensure they are not blocking clients.
// 3. Does every value in the `firebaseConfig` object above match your project's config 100%?

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);

export default app;