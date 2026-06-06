import { initializeApp } from "firebase/app";


import {
  getAuth
} from "firebase/auth";

import {
  getFirestore
} from "firebase/firestore";


const firebaseConfig = {
  apiKey: "AIzaSyDfDJIrfd8l5yJtdTRfZZlD0jXIS4l5GM4",
  authDomain: "nakami-daddc.firebaseapp.com",
  projectId: "nakami-daddc",
  storageBucket: "nakami-daddc.firebasestorage.app",
  messagingSenderId: "852077191991",
  appId: "1:852077191991:web:697534faefc651d759f0b2",
  measurementId: "G-KVKBVFWW1K"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export const db = getFirestore(app);