import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCSKQ9teD4_-6fIeepaAkEL0fLsT05rtJc",
  authDomain: "catalogo-web-d7ba0.firebaseapp.com",
  projectId: "catalogo-web-d7ba0",
  storageBucket: "catalogo-web-d7ba0.firebasestorage.app",
  messagingSenderId: "970949166057",
  appId: "1:970949166057:web:7a1a040ea049dbb1964178"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);