
let students = [];

const form = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");
const count = document.getElementById("count");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    let student = {
        name: document.getElementById("name").value.trim(),
        age: document.getElementById("age").value,
        email: document.getElementById("email").value.trim(),
        phone: document.getElementById("phone").value,
        gender: document.getElementById("gender").value,
        course: document.getElementById("course").value
    };

    students.push(student);

    displayStudents();

    form.reset();

});

function displayStudents() {

    studentList.innerHTML = "";

    students.forEach(function(student, index) {

        let row = document.createElement("tr");

        let values = [
            index + 1,
            student.name,
            student.age,
            student.email,
            student.phone,
            student.gender,
            student.course
        ];

        values.forEach(function(value) {
            let cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        let actionCell = document.createElement("td");

        let deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", function() {
            deleteStudent(index);
        });

        actionCell.appendChild(deleteButton);
        row.appendChild(actionCell);

        studentList.appendChild(row);

    });

    count.textContent = "Total Students: " + students.length;

}

function deleteStudent(index) {

    students.splice(index, 1);

    displayStudents();

}
