import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Configuração do Firebase
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyCWxYp0IppYfmB-O1tyhDLULvhzCPHdMx0",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "juros-2a1ed.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "juros-2a1ed",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "juros-2a1ed.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "873733012866",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:873733012866:web:56445bd2ce9a51bc38239b",
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);

// Inicializar Auth e Firestore
export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;
