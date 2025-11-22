import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.13.0/firebase-app.js';
import { getAuth } from 'https://www.gstatic.com/firebasejs/10.13.0/firebase-auth.js';
import { getFirestore } from 'https://www.gstatic.com/firebasejs/10.13.0/firebase-firestore.js';
import { getStorage } from 'https://www.gstatic.com/firebasejs/10.13.0/firebase-storage.js';
// import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-analytics.js";

const firebaseConfig = {
    apiKey: 'AIzaSyCY6mGvzvDaBrfCcxmQnQgwrQ6oLdhs0EQ',
    authDomain: 'saylani-final-project-c348e.firebaseapp.com',
    projectId: 'saylani-final-project-c348e',
    storageBucket: 'saylani-final-project-c348e.firebasestorage.app',
    messagingSenderId: '222194280683',
    appId: '1:222194280683:web:24f99fd1987c2929af76ae',
    measurementId: 'G-5ZH5MQGNNE',
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

export { auth, db, storage };
// const analytics = getAnalytics(app);
