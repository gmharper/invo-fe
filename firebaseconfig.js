// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDu-WS8Zr_am2v1WTBXLz8eOHbSQzYLzE4",
  authDomain: "inventoryspace-testing.firebaseapp.com",
  projectId: "inventoryspace-testing",
  storageBucket: "inventoryspace-testing.firebasestorage.app",
  messagingSenderId: "887412698455",
  appId: "1:887412698455:web:5f801787d9309a17c8e212",
  measurementId: "G-WGVVF3CDJ1"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const FIRESTORE_DB = getFirestore(app);