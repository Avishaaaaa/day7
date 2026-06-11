let students = [];

// Add Student
function addStudent() {

    let name = document.getElementById("name").value;
    let marks = Number(document.getElementById("marks").value);
    let course = document.getElementById("course").value;

    if (name === "" || course === "" || marks === "") {
        alert("Please fill all fields");
        return;
    }

    let student = {
        name: name,
        marks: marks,
        course: course
    };

    students.push(student);

    document.getElementById("name").value = "";
    document.getElementById("marks").value = "";
    document.getElementById("course").value = "";

    showStudents();
}

// Show Students using map()
function showStudents(data = students) {

    let studentList = document.getElementById("studentList");

    studentList.innerHTML = data.map((student, index) => `
        <div class="student">
            <p><strong>Name:</strong> ${student.name}</p>
            <p><strong>Marks:</strong> ${student.marks}</p>
            <p><strong>Course:</strong> ${student.course}</p>

            <button onclick="deleteStudent(${index})">
                Delete
            </button>
        </div>
    `).join("");

    calculateStats();
}

// Filter Above 50
function showAbove50() {

    let filteredStudents = students.filter(student => student.marks > 50);

    showStudents(filteredStudents);
}

// Filter Below 40
function showBelow40() {

    let filteredStudents = students.filter(student => student.marks < 40);

    showStudents(filteredStudents);
}

// Total and Average using reduce()
function calculateStats() {

    let totalMarks = students.reduce(
        (total, student) => total + student.marks,
        0
    );

    let averageMarks =
        students.length > 0
            ? totalMarks / students.length
            : 0;

    document.getElementById("stats").innerHTML = `
        <p>Total Marks: ${totalMarks}</p>
        <p>Average Marks: ${averageMarks.toFixed(2)}</p>
    `;
}

// Delete Student
function deleteStudent(index) {

    students.splice(index, 1);

    showStudents();
}