import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyAx2ZQ_Y_l0oOx2o3nRStCnBhPWtt5skOA",
  authDomain: "alfajrdentalclinic.firebaseapp.com",
  projectId: "alfajrdentalclinic",
  storageBucket: "alfajrdentalclinic.firebasestorage.app",
  messagingSenderId: "1011443929937",
  appId: "1:1011443929937:web:99bfc5e47c420f94c3b970",
  measurementId: "G-7X7JFF8SSV",
  databaseURL: "https://alfajrdentalclinic-default-rtdb.asia-southeast1.firebasedatabase.app/" 
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Auth
export const auth = getAuth(app);

// Realtime Database
export const db = getDatabase(app);
