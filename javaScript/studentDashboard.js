const name = document.getElementById('name');
const email = document.getElementById('email');
const studentId = document.getElementById('studentId');
const courses = document.getElementById('courses-enrolled');
const campus = document.getElementById('campus');

// Student ka data localStorage se lo
const studentData = JSON.parse(localStorage.getItem('student'));
if (studentData) {
    name.innerHTML = `<strong>Name:</strong> ${studentData.name}`;
    email.innerHTML = `<strong>Email:</strong> ${studentData.email}`;
    studentId.innerHTML = `<strong>Student ID:</strong> ${studentData.studentId}`;
    courses.innerHTML = `<strong>${studentData.courses ? studentData.courses.length : 0}</strong>`;
    campus.innerHTML = `<strong>Campus:</strong> ${
        studentData.campusId === 'C_001'
            ? 'Lahore Campus'
            : studentData.campusId === 'C_002'
            ? 'Karachi Campus'
            : 'Islamabad Campus'
    }`;
}

console.log('🎯 Student Dashboard Loaded', studentData);
