// Import Firebase SDK modules
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCZ-SCCbjt9K8DrYvqQZZuIjrEMwPWmRG8",
  authDomain: "trellor-task-app.firebaseapp.com",
  projectId: "trellor-task-app",
  storageBucket: "trellor-task-app.firebasestorage.app",
  messagingSenderId: "273990122136",
  appId: "1:273990122136:web:141c1b7665c3a680806eed"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export Firebase services
export const auth = getAuth(app);  // For Authentication
export const db = getFirestore(app); // For Firestore Database
