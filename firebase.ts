// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyAuh4YGASX_DLppbPqaMiJAU-_nsdIn_QQ",
    authDomain: "music-social-platform.firebaseapp.com",
    databaseURL: "https://music-social-platform-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "music-social-platform",
    storageBucket: "music-social-platform.appspot.com",
    messagingSenderId: "498806750519",
    appId: "1:498806750519:web:3424a6961865a0b8f6eeb2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export default app;
