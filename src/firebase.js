// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDat1H13GHdYbWrPkNZq0_QpcGqt54l_q0",
  authDomain: "mi-app-modular-rtt.firebaseapp.com",
  projectId: "mi-app-modular-rtt",
  storageBucket: "mi-app-modular-rtt.firebasestorage.app",
  messagingSenderId: "425466277851",
  appId: "1:425466277851:web:873efa1ae1828daac041fe",
  measurementId: "G-TMH3X0CDYK"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

// Exporta las funciones de Firestore directamente desde aquí
export { 
  collection, 
  addDoc, 
  getDocs, 
  updateDoc, 
  deleteDoc, 
  doc, 
  onSnapshot 
} from "firebase/firestore";