
// firebase.js
const firebaseConfig = {
  apiKey: "AIzaSyBOgQNHRVNPiuRPnyvkupuawahbu_dfyzQ",
  authDomain: "tripigo-partner-crm.firebaseapp.com",
  projectId: "tripigo-partner-crm",
  storageBucket: "tripigo-partner-crm.firebasestorage.app",
  messagingSenderId: "1078291483736",
  appId: "1:1078291483736:web:2b5742bdf812a2eef2ce2d",
  measurementId: "G-JS147LRQK6"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();
