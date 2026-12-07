import { initializeApp } from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js';
import { getFirestore } from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js';
export const firebaseConfig = {
  apiKey: "AIzaSyABj9NdVPtQKBVmgVqUlg0AvUkPCqhKuPc",
  authDomain: "navidad-ico.firebaseapp.com",
  projectId: "navidad-ico",
  storageBucket: "navidad-ico.firebasestorage.app",
  messagingSenderId: "1042738080419",
  appId: "1:1042738080419:web:0d55b4870124312faaed16"
};
export const app = initializeApp(firebaseConfig, location.pathname.endsWith('/admin.html') ? 'moderacion' : location.pathname.endsWith('/arbol.html') ? 'pantalla' : 'participante');
export const db = getFirestore(app);
