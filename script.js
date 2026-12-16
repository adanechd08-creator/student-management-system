
let students = JSON.parse(
    localStorage.getItem("students")
) || [];

let editingId = null;

const studentForm = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");
const totalStudents = document.getElementById("totalStudents");
const search = document.getElementById("search");

function displayStudents(data = students) {
    studentList.innerHTML = "";

    data.forEach(function(student) {
        let row = document.createElement("tr");

        [
            student.id,
            student.name,
            student.email,
            student.department,
            student.year
        ].forEach(function(value) {
            let cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        let actions = document.createElement("td");

        let editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "edit-btn";
        editButton.onclick = function() {
            editStudent(student.id);
        };

        let deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";
        deleteButton.onclick = function() {
            deleteStudent(student.id);
        };

        actions.appendChild(editButton);
        actions.appendChild(deleteButton);
        row.appendChild(actions);

        studentList.appendChild(row);
    });

    totalStudents.textContent = students.length;
}

studentForm.addEventListener("submit", function(event) {
    event.preventDefault();

            let name = document.getElementById("name").value.trim();
            let email = document.getElementById("email").value.trim();
            let department = document.getElementById("department").value.trim();
            let year = Number(document.getElementById("year").value);

    if (!name || !email || !department || year < 1 || year > 5) {
        alert("Please enter valid student information.");
        return;
    }

    if (editingId !== null) {
        let student = students.find(s => s.id === editingId);

        student.name = name;
        student.email = email;
        student.department = department;
        student.year = year;

        editingId = null;
        document.getElementById("submitBtn").textContent = "Add Student";
        document.getElementById("formTitle").textContent = "Add New Student";

    } else {
        let newStudent = {
            id: Date.now(),
            name: name,
            email: email,
            department: department,
            year: year
        };

        students.push(newStudent);
    }

    saveStudents();
    studentForm.reset();
    displayStudents();
});

function editStudent(id) {
    let student = students.find(s => s.id === id);

    document.getElementById("name").value = student.name;
    document.getElementById("email").value = student.email;
    document.getElementById("department").value = student.department;
    document.getElementById("year").value = student.year;

    editingId = id;

    document.getElementById("submitBtn").textContent = "Update Student";
    document.getElementById("formTitle").textContent = "Edit Student";

    window.scrollTo({ top: 0, behavior: "smooth" });
}

function deleteStudent(id) {
    if (confirm("Are you sure you want to delete this student?")) {
        students = students.filter(s => s.id !== id);
        saveStudents();
        displayStudents();
    }
}

function saveStudents() {
    localStorage.setItem("students", JSON.stringify(students));
}

search.addEventListener("input", function() {
    let keyword = search.value.toLowerCase();

    let filtered = students.filter(function(student) {
        return student.name.toLowerCase().includes(keyword) ||
            String(student.id).includes(keyword) ||
            student.email.toLowerCase().includes(keyword) ||
            student.department.toLowerCase().includes(keyword);
    });

    displayStudents(filtered);
});

displayStudents();
