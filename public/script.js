const form = document.getElementById("loginForm");
form.addEventListener("submit", async (event) => {
 event.preventDefault();
 const username =
 document.getElementById("username").value;
 const password =
 document.getElementById("password").value;
 const response = await fetch("/api/login", {
 method: "POST",
 headers: {
 "Content-Type": "application/json"
 },
 body: JSON.stringify({
 username: username,
 password: password
 })
 });
 const data = await response.json();
 const message = document.getElementById("message");
 if (data.success) {
 message.innerText = "ยินดีต้อนรับ " + data.name;
 sessionStorage.setItem("loggedIn", "true");
 sessionStorage.setItem("name", data.name);
    window.location.href = "dashboard.html";

 } else {
 message.innerText = data.message;

 }
});
