import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore, collection, addDoc, getDocs, onSnapshot } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyA4-pcx5JrtGygiCwtznJzXbQSQfNC5ET8",
  authDomain: "dandy-store-ff21b.firebaseapp.com",
  projectId: "dandy-store-ff21b",
  storageBucket: "dandy-store-ff21b.firebasestorage.app",
  messagingSenderId: "11687823564",
  appId: "1:11687823564:web:0babb4c3538e1661b35a69"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db, collection, addDoc, getDocs, onSnapshot };