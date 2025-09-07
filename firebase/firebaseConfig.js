// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import { getStorage } from 'firebase/storage';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyA73dzwOIWobrN4Y3RfkI_EzL_nhq1cLWg",
  authDomain: "sidekick-concepts-db.firebaseapp.com",
  projectId: "sidekick-concepts-db",
  storageBucket: "sidekick-concepts-db.firebasestorage.app",
  messagingSenderId: "182949590398",
  appId: "1:182949590398:web:ac48f9e812a92f4dbd2f2f"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
const db = getFirestore(app);
const auth = getAuth(app);
const storage = getStorage(app);

export { app, db, auth, storage };