import { initializeApp } from "firebase/app";

// const firebaseConfig = {
//   apiKey: process.env.REACT_APP_FIREBASE_API_KEY,
//   authDomain: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN,
//   projectId: process.env.REACT_APP_FIREBASE_PROJECT_ID,
//   storageBucket: process.env.REACT_APP_FIREBASE_STORAGE_BUCKET,
//   messagingSenderId: process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID,
//   appId: process.env.REACT_APP_FIREBASE_APP_ID
// };
const firebaseConfig = {
  apiKey: "AIzaSyDaFhPdI_MVgJelksYf7yRZe_fBXg4ti14",
  authDomain: "auth-example-ab86a.firebaseapp.com",
  projectId: "auth-example-ab86a",
  storageBucket: "auth-example-ab86a.firebasestorage.app",
  messagingSenderId: "504211316404",
  appId: "1:504211316404:web:7da8d2561e52a9ec7001e1",
};

const app = initializeApp(firebaseConfig);
