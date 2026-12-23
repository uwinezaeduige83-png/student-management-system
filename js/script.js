let totalStudents = 0;

function addStudent() {
    let name = document.getElementById("studentName").value;

    if (name.trim() === "") {
        alert("Please enter a student name!");
        return;
    }

    let student = document.createElement("li");

    student.textContent = name;

    document.getElementById("studentList").appendChild(student);

    totalStudents++;

    document.getElementById("total").textContent = totalStudents;

    document.getElementById("studentName").value = "";
}

function sayHello() {
    alert("Hello! JavaScript is working!");
}

console.log("Student Management System is working!");