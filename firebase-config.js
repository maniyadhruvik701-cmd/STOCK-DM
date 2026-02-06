// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth, signInAnonymously, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getDatabase, ref, push, set, onValue, update, remove, get } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-analytics.js";

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyBniwfHn-OwB0pq1BFVXbeTSHtdBQ1z-s0",
    authDomain: "stock-app-230a4.firebaseapp.com",
    databaseURL: "https://stock-app-230a4-default-rtdb.firebaseio.com",
    projectId: "stock-app-230a4",
    storageBucket: "stock-app-230a4.firebasestorage.app",
    messagingSenderId: "615033120100",
    appId: "1:615033120100:web:ff517d29bcba9c08650671",
    measurementId: "G-CMGQ6HQ7EQ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);
const db = getDatabase(app);

// Export services and functions for script.js
export { auth, db, signInAnonymously, onAuthStateChanged, ref, push, set, onValue, update, remove, get };
