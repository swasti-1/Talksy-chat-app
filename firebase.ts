import {getApp , getApps , initializeApp} from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getFunctions } from "firebase/functions";


// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD5G6P0PW9_rkWTcXxMc2UDBBtbFjRQl6U",
  authDomain: "saas-chat-app-3d883.firebaseapp.com",
  projectId: "saas-chat-app-3d883",
  storageBucket: "saas-chat-app-3d883.firebasestorage.app",
  messagingSenderId: "346776317969",
  appId: "1:346776317969:web:6375f08761f63c718b01b0"
};

// Initialize Firebase
const app = getApps().length?getApp():initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const functions = getFunctions(app);

export {app , auth,db , functions}