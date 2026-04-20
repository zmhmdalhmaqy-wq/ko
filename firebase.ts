import { initializeApp } from 'firebase/app';
import { getAuth, onAuthStateChanged, signOut, User as FirebaseUser } from 'firebase/auth';
import { getFirestore, doc, getDoc, setDoc, serverTimestamp, onSnapshot, collection, query, where, updateDoc, deleteDoc, getDocs, orderBy, limit, addDoc, Timestamp } from 'firebase/firestore';

// استخدام متغيرات البيئة من Vercel
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyC_ErlEeBP50IpvEPosZYR3W5jtUNpAP8U",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "x-store-19a3b.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "x-store-19a3b",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "x-store-19a3b.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "1057475134840",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:1057475134840:web:9239d86e204028b2ef348d"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
export { onAuthStateChanged, signOut, doc, getDoc, setDoc, serverTimestamp, onSnapshot, collection, query, where, updateDoc, deleteDoc, getDocs, orderBy, limit, addDoc, Timestamp };
export type { FirebaseUser };