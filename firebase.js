// นำเข้า Firebase SDK
import { initializeApp } from "firebase/app";
import { getDatabase, ref, push, onValue, set } from "firebase/database";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD4HiqeKJvslcu_BX39Srgy4s5YzZUMyN8",
  authDomain: "cruld-cord.firebaseapp.com",
  projectId: "cruld-cord",
  storageBucket: "cruld-cord.firebasestorage.app",
  messagingSenderId: "574623581093",
  appId: "1:574623581093:web:cdbbb9aaed860117a45e4c",
  databaseURL: "https://cruld-cord-default-rtdb.asia-southeast1.firebasedatabase.app" // ตรวจสอบ URL ให้ถูกต้อง
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Realtime Database
const database = getDatabase(app);

// ส่งออกฟังก์ชันและตัวแปรที่จำเป็น
export { database, ref, push, onValue, set };
