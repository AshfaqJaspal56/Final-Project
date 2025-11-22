import { auth, db } from '../javaScript/firebase-config.js';
import { createUserWithEmailAndPassword } from 'https://www.gstatic.com/firebasejs/10.13.0/firebase-auth.js';
import {
    collection,
    query,
    where,
    getDocs,
    doc,
    setDoc,
    updateDoc,
    serverTimestamp,
} from 'https://www.gstatic.com/firebasejs/10.13.0/firebase-firestore.js';
// import { showMessage } from './registerUser.js';

const form = document.getElementById('register-form');
const msg = document.getElementById('msg');

function showMessage(text, type = 'info') {
    msg.innerHTML = `<div class="alert alert-${type}">${text}</div>`;
}

form.addEventListener('submit', async (e) => {
    e.preventDefault();
    showMessage('Checking details, please wait...');

    const email = document.getElementById('email').value.trim().toLowerCase();
    const studentId = document.getElementById('student-id').value.trim();
    const password = document.getElementById('password').value;

    if (password.length < 6) {
        showMessage('Password kam az kam 6 characters ka hona chahiye.', 'warning');
        return;
    }

    try {
        // 1) Search students collection for matching email + studentId + active status
        const studentsRef = collection(db, 'students');
        const q = query(
            studentsRef,
            where('email', '==', email),
            where('studentId', '==', studentId),
            where('status', '==', 'active')
        );

        const querySnap = await getDocs(q);

        if (querySnap.empty) {
            showMessage('Record nahi mila ya student activate nahi hai. Admin se rabta karein.', 'danger');
            return;
        }

        const studentDoc = querySnap.docs[0];
        const studentData = studentDoc.data();

        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;

        await setDoc(doc(db, 'users', user.uid), {
            uid: user.uid,
            name: studentData.name,
            email: email,
            role: 'student',
            campusId: studentData.campusId || null,
            createdAt: serverTimestamp(),
        });

        await updateDoc(doc(db, 'students', studentDoc.id), {
            uid: user.uid,
            authLinked: true,
            updatedAt: serverTimestamp(),
        });

        localStorage.setItem(
            'student',
            JSON.stringify({
                name: studentData.name,
                email: email,
                uid: user.uid,
                studentId: studentData.studentId,
                role: 'student',
                campusId: studentData.campusId,
            })
        );

        showMessage('Registration successful! Redirecting...', 'success');
        // optional redirect after short delay
        setTimeout(() => {
            window.location.href = 'student-dashboard.html';
        }, 1200);
    } catch (err) {
        console.error('Signup error:', err);
        // common errors: auth/email-already-in-use, auth/invalid-email, auth/weak-password
        const code = err.code || '';
        if (code.includes('auth/email-already-in-use')) {
            showMessage('Ye email already use ho chuki hai. Agar aap pehle se registered hain to login karein.', 'warning');
        } else {
            showMessage(err.message || 'Kuch ghalat ho gaya. Console dekhein.', 'danger');
        }
    }
});
