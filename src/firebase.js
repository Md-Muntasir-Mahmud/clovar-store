
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyASUq8QMRxkYEOlWIwt5FkXMNlXDGYMjGY",
  authDomain: "clovar-store.firebaseapp.com",
  projectId: "clovar-store",
  storageBucket: "clovar-store.firebasestorage.app",
  messagingSenderId: "351724230995",
  appId: "1:351724230995:web:a3947aaff78d557dfa69a6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Authentication
export const auth = getAuth(app);
