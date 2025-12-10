
import { initializeApp } from "firebase/app";
import {getFirestore} from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyBFAGzw4OqxVolxFvM76ayhntePHWUJfYM",
  authDomain: "seqr-20faa.firebaseapp.com",
  projectId: "seqr-20faa",
  storageBucket: "seqr-20faa.firebasestorage.app",
  messagingSenderId: "285782693336",
  appId: "1:285782693336:web:12e59ea3eb72652c9ccead",
  measurementId: "G-R9FGVBP3NW"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const PasswordDb = getFirestore(app);