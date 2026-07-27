import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyByc1SqpApiLu1n-fRw5yRORK8iQiyBFqk",
  authDomain: "learnloop-baf29.firebaseapp.com",
  projectId: "learnloop-baf29",
  storageBucket: "learnloop-baf29.firebasestorage.app",
  messagingSenderId: "984488596375",
  appId: "1:984488596375:web:fb7ef662aa03ca28722ad2",
};

const app = initializeApp(firebaseConfig);

// Firebase Authentication
export const auth = getAuth(app);

// Firestore Database
export const db = getFirestore(app);

export default app;