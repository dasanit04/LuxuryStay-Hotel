// src/Firebase.js
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyClR1HibgXAk1kotrNtPdd9DNPXxNdK5iY",
  authDomain: "luxury-hotel-2140a.firebaseapp.com",
  projectId: "luxury-hotel-2140a",
  storageBucket: "luxury-hotel-2140a.appspot.com", // fixed .app → .appspot.com
  messagingSenderId: "422705424604",
  appId: "1:422705424604:web:95d90627d4fee4222f6c19",
  measurementId: "G-WWW2R1VFL5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();
const db = getFirestore(app);

export { app, auth, provider, db };
