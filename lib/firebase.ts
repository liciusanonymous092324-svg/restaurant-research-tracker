import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyC3Axxf7oPNjL_FbomaYrwkkRlgmS8Xw4I",
  authDomain: "restaurant-research-trac-fb9fd.firebaseapp.com",
  projectId: "restaurant-research-trac-fb9fd",
  storageBucket: "restaurant-research-trac-fb9fd.firebasestorage.app",
  messagingSenderId: "903890524852",
  appId: "1:903890524852:web:30571fd187b8d80ffbd5e1",
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);