// lib/firebase.js
import { initializeApp } from "firebase/app";
import { getDatabase, ref, push, set, onValue } from "firebase/database";

const firebaseConfig = {
    apiKey: "AIzaSyAGEs9GGeXhklwxrEkqhQ5FkPn00ZC35BU",
    authDomain: "sim800l-esp32-bab1f.firebaseapp.com",
    databaseURL:
        "https://sim800l-esp32-bab1f-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "sim800l-esp32-bab1f",
    storageBucket: "sim800l-esp32-bab1f.appspot.com",
    messagingSenderId: "1234567890",
    appId: "1:1234567890:web:xxxxxx",
};

const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
export { ref, push, set, onValue };

