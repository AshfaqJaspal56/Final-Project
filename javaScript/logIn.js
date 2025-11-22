import { auth, db } from '../javaScript/firebase-config.js';
import { signInWithEmailAndPassword } from 'https://www.gstatic.com/firebasejs/10.13.0/firebase-auth.js';
import {
    doc,
    getDoc,
    getDocs,
    collection,
    query,
    where,
} from 'https://www.gstatic.com/firebasejs/10.13.0/firebase-firestore.js';
// import { showMessage } from './registerUser.js';

const loginForm = document.getElementById('login-form');

const msg = document.getElementById('msg');

function showMessage(text, type = 'info') {
    msg.innerHTML = `<div class="alert alert-${type}">${text}</div>`;
}

loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    try {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;

        // Get role from Firestore
        const docRef = doc(db, 'users', user.uid);
        const userSnap = await getDoc(docRef);

        if (userSnap.exists()) {
            const userData = userSnap.data();

            showMessage('Login successful! Redirecting...', 'success');

            if (userData.role === 'student') {
                const studentsRef = collection(db, 'students');
                const q = query(studentsRef, where('uid', '==', userData.uid));
                const studentSnap = await getDocs(q);

                if (!studentSnap.empty) {
                    const studentDoc = studentSnap.docs[0];
                    const studentData = studentDoc.data();

                    localStorage.setItem('student', JSON.stringify(studentData));
                    window.location.href = 'student-dashboard.html';
                }
            } else if (userData.role === 'manager') {
                localStorage.setItem('manager', JSON.stringify(userData));
                window.location.href = 'manager-dashboard.html';
            } else {
                localStorage.setItem('admin', JSON.stringify(userData));
                window.location.href = 'admin-dashboard.html';
            }
        } else {
            showMessage('User not found in database!', 'danger');
        }
    } catch (err) {
        showMessage(err.message, 'danger');
    }
});
