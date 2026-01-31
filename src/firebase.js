import { initializeApp } from 'firebase/app';
import { getAuth , createUserWithEmailAndPassword, GoogleAuthProvider, signOut } from "firebase/auth";
import { getDatabase, ref, push } from "firebase/database";
import { getFirestore } from "firebase/firestore";
const firebaseConfig = {
  apiKey: "AIzaSyB0hCVd0w69HPLyEEnMEdj3hkGDxKnbkBE",
  authDomain: "hackathon-555db.firebaseapp.com",
  projectId: "hackathon-555db",
  storageBucket: "hackathon-555db.firebasestorage.app",
  messagingSenderId: "1076915265522",
  appId: "1:1076915265522:web:1ef11fc4afec2e14cbd56b",
  measurementId: "G-R333R8JQWM"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
