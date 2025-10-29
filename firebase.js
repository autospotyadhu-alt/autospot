// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-analytics.js";
import { getDatabase, ref, set, get, child } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-database.js";
import { onValue } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-database.js";
import {update} from "./updater.js"
  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  const firebaseConfig = {
    apiKey: "AIzaSyBpnxjI9EFfa733bc105nNfr-txwWlzny0",
    authDomain: "autospot-1f97e.firebaseapp.com",
    databaseURL: "https://autospot-1f97e-default-rtdb.firebaseio.com",
    projectId: "autospot-1f97e",
    storageBucket: "autospot-1f97e.firebasestorage.app",
    messagingSenderId: "1064630539515",
    appId: "1:1064630539515:web:20a42f53e2106773418c5e",
    measurementId: "G-QXRQCYC85Q"
  };

  // Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

document.addEventListener("DOMContentLoaded", () => {
  const status = ref(db, "Live/status");
  const past = ref(db, "Live/past");
  onValue(status, update);
  //onValue(past, past_matches);

});