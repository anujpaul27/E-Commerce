// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBLY_g1Md6YM_-mjd8HNvJnTHisxQXuink",
  authDomain: "trendycart-e-commers.firebaseapp.com",
  projectId: "trendycart-e-commers",
  storageBucket: "trendycart-e-commers.firebasestorage.app",
  messagingSenderId: "439463389237",
  appId: "1:439463389237:web:0673ff9bc10236ba83297c",
  measurementId: "G-L1FNLVQTC0"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);
export const auth = getAuth(app)