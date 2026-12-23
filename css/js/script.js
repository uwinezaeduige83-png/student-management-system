
function addStudent() {
    let name = document.getElementById("studentName").value;

    if (name === "") {
        alert("Please enter a student name!");
        return;
    }

    let student = document.createElement("li");

    student.textContent = name;

    document.getElementById("studentList").appendChild(student);

    document.getElementById("studentName").value = "";
}
