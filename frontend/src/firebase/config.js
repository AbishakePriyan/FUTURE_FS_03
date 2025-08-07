import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyBPV6IY_5CgR_yrR04_P9gV1FinvWzt-4g",
  authDomain: "netflix-rebrand.firebaseapp.com",
  projectId: "netflix-rebrand",
  storageBucket: "netflix-rebrand.firebasestorage.app",
  messagingSenderId: "732221284090",
  appId: "1:732221284090:web:345ac49f77182c9c81b343",
  measurementId: "G-6ZH1V00PRC"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);

export default app;