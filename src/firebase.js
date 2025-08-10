// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from "firebase/storage";
import { getMessaging } from 'firebase/messaging';
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBmRrUsxcNNo-CMq2070U8MV8c77Nyh-hM",
  authDomain: "what-when-where-a06e7.firebaseapp.com",
  projectId: "what-when-where-a06e7",
  storageBucket: "what-when-where-a06e7.firebasestorage.app",
  messagingSenderId: "313855985397",
  appId: "1:313855985397:web:6ed12e7bdf94285262a7bc",
  measurementId: "G-EQDMHTNVZC"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const messaging = getMessaging(app);
export const storage = getStorage(app);