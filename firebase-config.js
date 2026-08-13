// Ganti isi firebaseConfig di bawah dengan konfigurasi Web App dari Firebase Console.
// Project Settings > General > Your apps > Web app > SDK setup and configuration > Config
// Firebase Storage TIDAK diperlukan oleh aplikasi versi ini.

import { initializeApp } from "https://www.gstatic.com/firebasejs/12.17.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.17.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.17.1/firebase-firestore.js";

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDv64QpZ2Otb2bidD3pr7HzT2UPtRHlRXg",
  authDomain: "rapot-kelas-viii-a.firebaseapp.com",
  projectId: "rapot-kelas-viii-a",
  storageBucket: "rapot-kelas-viii-a.firebasestorage.app",
  messagingSenderId: "940006351574",
  appId: "1:940006351574:web:abcce0e1dd99e83a601f77",
  measurementId: "G-2LJ8LNZMBQ"
};

const requiredKeys = ["apiKey","authDomain","projectId","messagingSenderId","appId"];
export const firebaseReady = requiredKeys.every(key => firebaseConfig[key] && !String(firebaseConfig[key]).includes("GANTI_DENGAN"));
export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
