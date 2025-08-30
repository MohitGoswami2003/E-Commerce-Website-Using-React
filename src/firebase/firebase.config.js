// src/firebase/firebase.config.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// 👉 Replace these with your Firebase project config from Firebase Console
const firebaseConfig = {
  apiKey: "AIzaSyAjXrES0SJ5rFaiHC7tyflm1iewoZF7ZZY",
  authDomain: "mg-shopping-2d7bc.firebaseapp.com",
  projectId: "mg-shopping-2d7bc",
  storageBucket: "mg-shopping-2d7bc.firebasestorage.app",
  messagingSenderId: "188061908832",
  appId: "1:188061908832:web:11bfb063c422dd7689e805",
  measurementId: "G-8P0PSY9DTQ"
};
// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export auth instance
export const auth = getAuth(app);

export default app;
