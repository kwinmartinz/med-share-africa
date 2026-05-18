// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDV3S4-IA_JkvY2vWZOup85zc95mSg1lp4",
  authDomain: "med-share-africa-32d6c.firebaseapp.com",
  projectId: "med-share-africa-32d6c",
  storageBucket: "med-share-africa-32d6c.firebasestorage.app",
  messagingSenderId: "310595387034",
  appId: "1:310595387034:web:a73c210d4c153a141e2923",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
export { db };
