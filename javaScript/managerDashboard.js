import { auth, db } from '../javaScript/firebase-config.js';
import {
    collection,
    query,
    where,
    getDocs,
    doc,
    getDoc,
} from 'https://www.gstatic.com/firebasejs/10.13.0/firebase-firestore.js';
const name = document.getElementById('name');
const campus = document.getElementById('campus');
const students = document.getElementById('students');
const courses = document.getElementById('courses');
// const msg = document.getElementById('msg');

const studentData = JSON.parse(localStorage.getItem('manager'));
console.log(studentData);

if (studentData) {
    name.innerHTML = `<strong>Manager name:</strong> ${studentData.name}`;
    campus.innerHTML = `<strong>Campus:</strong> ${
        studentData.campusId === 'C_001'
            ? 'Lahore Campus'
            : studentData.campusId === 'C_002'
            ? 'Karachi Campus'
            : 'Islamabad Campus'
    }`;
}

async function fetchStudentsCount() {
    const studentsCount = document.getElementById('students-count');
    const coursesCount = document.getElementById('courses-count');
    try {
        const studentsRef = collection(db, 'students');
        // const courseRef = collection(db, 'courses');
        const q = query(studentsRef, where('campusId', '==', studentData.campusId));
        const qCourses = query(collection(db, 'courses'), where('campusIds', 'array-contains', studentData.campusId));

        const querySnap = await getDocs(q);
        const coursesQuerySnap = await getDocs(qCourses);

        if (querySnap.empty) {
            console.log('No students found for your campus.', 'warning');
            return;
        }
        if (coursesQuerySnap.empty) {
            console.log('No courses found for your campus.', 'warning');
            return;
        }

        const studentsList = querySnap.docs.map((doc) => doc.data());
        const coursesList = coursesQuerySnap.docs.map((doc) => doc.data());

        studentsCount.innerText = studentsList.length;
        coursesCount.innerText = coursesList.length;

        localStorage.setItem('studentsList', JSON.stringify(studentsList));
    } catch (err) {
        console.error('Error loading students:', err);
    }
}
fetchStudentsCount();
// });
