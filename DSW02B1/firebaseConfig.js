// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyB8HDxMJj3dwVbUQgn-TeUtWYbL0xv1rL8",
  authDomain: "final-eb5c4.firebaseapp.com",
  projectId: "final-eb5c4",
  storageBucket: "final-eb5c4.firebasestorage.app",
  messagingSenderId: "1022820264191",
  appId: "1:1022820264191:web:08908b2e3e4820b0a984ca",
  measurementId: "G-MPW3ECE3P6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);