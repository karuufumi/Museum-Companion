// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyA85K1Iopf6COzULNOJaMY3ot4OGqsC2VA",
  authDomain: "museumcompanion-4e8fc.firebaseapp.com",
  projectId: "museumcompanion-4e8fc",
  storageBucket: "museumcompanion-4e8fc.firebasestorage.app",
  messagingSenderId: "842632411789",
  appId: "1:842632411789:web:1f859636be282b41c180c4",
  measurementId: "G-B2WD44C4RP"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);