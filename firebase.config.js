// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { initializeAuth, getReactNativePersistence, getAuth } from "firebase/auth";
import ReactNativeAsyncStorage from "@react-native-async-storage/async-storage";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCn9LN3L311jhAUSUQuYtNBhRaOkHv5wPc",
  authDomain: "cleaning-app-5c5c0.firebaseapp.com",
  projectId: "cleaning-app-5c5c0",
  storageBucket: "cleaning-app-5c5c0.firebasestorage.app",
  messagingSenderId: "791675882374",
  appId: "1:791675882374:web:98d309bb9f4f6ecfacba07",
  measurementId: "G-NG3LLZV5DK"
};

// Initialize Firebase
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

/** @type {import("firebase/auth").Auth} */ //
let auth;
try{
  auth = initializeAuth(app, {
    persistence: getReactNativePersistence(ReactNativeAsyncStorage),
  });
} catch (e){
  auth = getAuth(app);
}

export const db = getFirestore(app);
export {app, auth};