import { doc, setDoc, serverTimestamp } from 'https://www.gstatic.com/firebasejs/10.13.0/firebase-firestore.js';
import { auth, db } from '../javaScript/firebase-config.js'; // apna firebase config import karo
import { createUserWithEmailAndPassword } from 'https://www.gstatic.com/firebasejs/10.13.0/firebase-auth.js';
// import { showMessage } from './registerUser.js';

const studentForm = document.getElementById('studentForm');
const managerForm = document.getElementById('managerForm');

const msg = document.getElementById('msg');

function showMessage(text, type = 'info') {
    msg.innerHTML = `<div class="alert alert-${type}">${text}</div>`;
}

// Student data save karne ka function
studentForm.addEventListener('submit', async function createStudent(e) {
    e.preventDefault();

    const studentName = document.getElementById('name');
    const studentEmail = document.getElementById('email');
    const studentId = document.getElementById('studentId');
    const studentFatherName = document.getElementById('fatherName');
    const studentDob = document.getElementById('dob');
    const studentGender = document.getElementById('gender');
    const studentPhone = document.getElementById('phone');
    const studentBatch = document.getElementById('batch');
    const studentAddress = document.getElementById('address');
    const studentCampusId = document.getElementById('campusId');
    const studentStatus = document.getElementById('status');
    const courses = document.getElementById('courses');

    const selectedCourses = Array.from(courses.selectedOptions).map((course) => course.value);

    const student = {
        name: studentName.value,
        email: studentEmail.value,
        studentId: studentId.value,
        fatherName: studentFatherName.value,
        dob: studentDob.value,
        gender: studentGender.value,
        phone: studentPhone.value,
        batch: studentBatch.value,
        address: studentAddress.value,
        campusId: studentCampusId.value,
        status: studentStatus.value,
        courses: selectedCourses,
    };

    try {
        // document reference (custom ID: studentId)
        const studentRef = doc(db, 'students', student.studentId);

        await setDoc(studentRef, {
            name: student.name,
            fatherName: student.fatherName,
            dob: student.dob,
            gender: student.gender,
            phone: student.phone,
            email: student.email,
            address: student.address,
            batch: Number(student.batch),
            campusId: student.campusId,
            studentId: student.studentId,
            courses: student.courses,
            status: student.status,
            createdAt: serverTimestamp(),
        });

        showMessage('Student record successfully stored!', 'success');
    } catch (error) {
        showMessage(`Error: ${error.message}`, 'danger');
    }
});
// ......................

// Manager data save karne ka function
managerForm.addEventListener('submit', async function createStudent(e) {
    e.preventDefault();

    const managerName = document.getElementById('manager-name');
    const managerEmail = document.getElementById('manager-email');
    const managerPassword = document.getElementById('manager-password');
    const managerCampusId = document.getElementById('manager-campusId');
    const managerStatus = document.getElementById('manager-status');

    const manager = {
        name: managerName.value,
        email: managerEmail.value,
        password: managerPassword.value,
        campusId: managerCampusId.value,
    };

    const { email, password } = manager;

    try {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;

        await setDoc(doc(db, 'users', user.uid), {
            uid: user.uid,
            name: manager.name,
            email: email,
            role: 'manager',
            campusId: manager.campusId,
            createdAt: serverTimestamp(),
        });

        showMessage('Manager record successfully stored!', 'success');
    } catch (error) {
        showMessage(`Error: ${error.message}`, 'danger');
    }
});
