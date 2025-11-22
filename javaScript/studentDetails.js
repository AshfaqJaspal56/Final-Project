const name = document.getElementById('name');
const email = document.getElementById('email');
const studentId = document.getElementById('st-id');
const dob = document.getElementById('dob');
const campus = document.getElementById('campus');
const phone = document.getElementById('phone');
const fatherName = document.getElementById('father-name');
const address = document.getElementById('address');
const gender = document.getElementById('gender');
const batch = document.getElementById('batch');

// Student ka data localStorage se lo
const studentData = JSON.parse(localStorage.getItem('student'));
if (studentData) {
    name.innerHTML = `<strong>Name:</strong> ${studentData.name}`;
    email.innerHTML = `<strong>Email:</strong> ${studentData.email}`;
    studentId.innerHTML = `<strong>Student ID:</strong> ${studentData.studentId}`;
    dob.innerHTML = `<strong>Date of birth:</strong> ${studentData.dob}`;
    phone.innerHTML = `<strong>Phone no:</strong> ${studentData.phone}`;
    fatherName.innerHTML = `<strong>Father name:</strong> ${studentData.fatherName}`;
    address.innerHTML = `<strong>Address:</strong> ${studentData.address}`;
    gender.innerHTML = `<strong>Gender:</strong> ${studentData.gender}`;
    batch.innerHTML = `<strong>Batch:</strong> ${studentData.batch}`;
    campus.innerHTML = `<strong>Campus:</strong> ${
        studentData.campusId === 'C_001'
            ? 'Lahore Campus'
            : studentData.campusId === 'C_002'
            ? 'Karachi Campus'
            : 'Islamabad Campus'
    }`;
    studentData.courses?.forEach((course) => {
        const courseCard = document.getElementById('courses');
        courseCard.innerHTML += `
        <div class="col-md-4">
                    <div class="card h-100 text-center">
                        <div class="card-body">
                            <h5 class="card-title">${course}</h5>
                        </div>
                    </div>
                </div>`;
    });
}
