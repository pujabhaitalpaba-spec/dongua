import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD_pyhlxe5qkWS-tAK50uKcp2ihUqEp284",
  authDomain: "donghua-anime.firebaseapp.com",
  databaseURL: "https://donghua-anime-default-rtdb.firebaseio.com",
  projectId: "donghua-anime",
  storageBucket: "donghua-anime.firebasestorage.app",
  messagingSenderId: "10111114133",
  appId: "1:10111114133:web:7366d2c384da38b380349c",
  measurementId: "G-LJD0GHS68N"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
