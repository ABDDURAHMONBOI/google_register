import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAgFyRKvztMzZeIB-4ITBm8Ey5x2YawNtc",
  authDomain: "auth-9f260.firebaseapp.com",
  projectId: "auth-9f260",
  storageBucket: "auth-9f260.firebasestorage.app",
  messagingSenderId: "646790344759",
  appId: "1:646790344759:web:7fbf64da8aaf91f43e0fb2",
  measurementId: "G-TBDF4SJWKS",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();