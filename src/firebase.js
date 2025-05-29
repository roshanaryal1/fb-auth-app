import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBApzAyZNna1karX6cXaSR302UEKcn_vl0",
  authDomain: "reactauthprj.firebaseapp.com",
  projectId: "reactauthprj",
  storageBucket: "reactauthprj.appspot.com",
  messagingSenderId: "56086760998",
  appId: "1:56086760998:web:69ed8bfd9bed8a235fa0e7",
  measurementId: "G-S8B6XFGXKK"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export default app;
