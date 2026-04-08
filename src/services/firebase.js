// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth , GoogleAuthProvider } from "firebase/auth";



const firebaseConfig = {
    apiKey: "AIzaSyDpCMnbl2jOV7ARP2L8nj_hg9mHKrWU-0s",
    authDomain: "movie-auth-90d49.firebaseapp.com",
    projectId: "movie-auth-90d49",
    storageBucket: "movie-auth-90d49.firebasestorage.app",
    messagingSenderId: "336408702376",
    appId: "1:336408702376:web:2112e3cca68b0c511e819d",
    measurementId: "G-F7DPF4R2BD"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
