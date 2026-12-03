import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAY-PNn6h029mm1tGdisd9-nfrDTlSP79o",
  authDomain: "webprogramming-ab2d5.firebaseapp.com",
  projectId: "webprogramming-ab2d5",
  storageBucket: "webprogramming-ab2d5.firebasestorage.app",
  messagingSenderId: "298343707366",
  appId: "1:298343707366:web:4a35ff6b36af23829b4127"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);