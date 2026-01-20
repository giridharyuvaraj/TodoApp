// Import the functions you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Your Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyCt...6QY",
  authDomain: "todolist-817d2.firebaseapp.com",
  projectId: "todolist-817d2",
  storageBucket: "todolist-817d2.appspot.com",
  messagingSenderId: "645100462570",
  appId: "1:645100462570:web:4112d117cf11150e2bd293",
  measurementId: "G-6TFHR6CN9K"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore
export const db = getFirestore(app);
