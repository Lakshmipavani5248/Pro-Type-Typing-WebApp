import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBfgVcgHh84are1F27v0ES2JcDWpswhNDU",
  authDomain: "protype-typing-test-8a355.firebaseapp.com",
  projectId: "protype-typing-test-8a355",
  storageBucket: "protype-typing-test-8a355.firebasestorage.app",
  messagingSenderId: "921914099464",
  appId: "1:921914099464:web:4dc70cb036378d55228ebd"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth();
export const db = getFirestore();
