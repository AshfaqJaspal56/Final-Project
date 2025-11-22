const studentsTableBody = document.getElementById('studentsTableBody');
const searchInput = document.getElementById('searchInput');

console.log('students list page');

const studentsList = JSON.parse(localStorage.getItem('studentsList'));
console.log(studentsList);
if (studentsList && studentsList.length > 0) {
    studentsList.forEach((student) => {
        studentsTableBody.innerHTML += `
            <tr>
                <td><input type="checkbox" class="student-checkbox" /></td>
                <td>${student.studentId || ''}</td>
                <td>${student.name || ''}</td>
                <td>${
                    student.campusId === 'C_001'
                        ? 'Lahore Campus'
                        : student.campusId === 'C_002'
                        ? 'Karachi Campus'
                        : 'Islamabad Campus' || ''
                }</td>
                <td>${student.courses?.length || 0}</td>
                <td>${student.email || ''}</td>
            </tr>
        `;
    });
} else {
    studentsTableBody.innerHTML = `
        <tr>
            <td colspan="6" class="text-center text-muted">No students found</td>
        </tr>
    `;
}

const filtered = () => {
    const filterText = searchInput.value.toLowerCase();
    const filteredStudents = studentsList.filter((student) => {
        return student.name.toLowerCase().includes(filterText) || student.studentId.toLowerCase().includes(filterText);
    });
    studentsTableBody.innerHTML = '';
    if (filteredStudents.length > 0) {
        filteredStudents.forEach((student) => {
            studentsTableBody.innerHTML += `
            <tr>
                <td><input type="checkbox" class="student-checkbox" /></td>
                <td>${student.studentId || ''}</td>
                <td>${student.name || ''}</td>
                <td>${
                    student.campusId === 'C_001'
                        ? 'Lahore Campus'
                        : student.campusId === 'C_002'
                        ? 'Karachi Campus'
                        : 'Islamabad Campus' || ''
                }</td>
                <td>${student.courses?.length || 0}</td>
                <td>${student.email || ''}</td>
            </tr>
        `;
        });
    } else {
        studentsTableBody.innerHTML = `
        <tr>
            <td colspan="6" class="text-center text-muted">No students found</td>
        </tr>
    `;
    }
};

searchInput.addEventListener('input', filtered);
