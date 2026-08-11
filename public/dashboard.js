if (sessionStorage.getItem("loggedIn") !== "true") {
 window.location.href = "index.html";
}
document.getElementById("welcome").innerText =
 "ยินดีต้อนรับ " + sessionStorage.getItem("name");
// READ
async function loadStudents() {
 const response = await fetch("/api/students");
 const students = await response.json();
 const table = document.getElementById("studentTable");
 table.innerHTML = "";
 students.forEach(student => {
 const row = document.createElement("tr");
 row.innerHTML = `
 <td>${student.studentId}</td>
 <td>${student.name}</td>
 <td>${student.major}</td>
 <td>
 <button onclick='editStudent(${JSON.stringify(student)})'>
 Edit
 </button>
 <button onclick="deleteStudent('${student._id}')">
 Delete
 </button>
 </td>
 `;
 table.appendChild(row);
 });
}

async function saveStudent() {
 const mongoId = document.getElementById("mongoId").value;
 const data = {
 studentId: document.getElementById("studentId").value,
 name: document.getElementById("name").value,
 major: document.getElementById("major").value
 };
 if (mongoId === "") {
 // CREATE
 await fetch("/api/students", {
 method: "POST",
 headers: {
 "Content-Type": "application/json"
 },
 body: JSON.stringify(data)
 });
 } else {
 // UPDATE
 await fetch("/api/students/" + mongoId, {
 method: "PUT",
 headers: {
 "Content-Type": "application/json"
 },
 body: JSON.stringify(data)
 });
 }
 clearForm();
 loadStudents();
}
// นา ขอ้ มูลเดิมมาใส่Form เพื่อแกไ้ข
function editStudent(student) {
 document.getElementById("mongoId").value = student._id;
 document.getElementById("studentId").value = student.studentId;
 document.getElementById("name").value = student.name;
 document.getElementById("major").value = student.major;
}
// DELETE
async function deleteStudent(id) {
 const confirmDelete = confirm("ตอ้งการลบขอ้ มูลน้ีหรือไม่?");
 if (!confirmDelete) return;
 await fetch("/api/students/" + id, {
 method: "DELETE"
 });
 loadStudents();
}
function clearForm() {
 document.getElementById("mongoId").value = "";
 document.getElementById("studentId").value = "";
 document.getElementById("name").value ="";
 document.getElementById("major").value = "";
}
function logout() {
 sessionStorage.clear();
 window.location.href = "index.html";
}
loadStudents();