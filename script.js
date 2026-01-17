import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
  query,
  orderBy,
  onSnapshot,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// Firebase config
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// HTML elements
const form = document.getElementById("surveyForm");
const list = document.getElementById("commentList");

// Realtime display
const q = query(collection(db, "comments"), orderBy("createdAt", "desc"));

onSnapshot(q, (snapshot) => {
  list.innerHTML = "";
  snapshot.forEach((doc) => {
    const data = doc.data();
    const li = document.createElement("li");
    
  });
});

/​​/Submit
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  await addDoc(collection(db, "comments"), {
    name: document.getElementById("name").value,
    comment: document.getElementById("comment").value,
    createdAt: serverTimestamp()
  });

  form.reset();
});