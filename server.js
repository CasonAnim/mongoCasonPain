const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
dotenv.config();
const app = express();
app.use(express.json());
app.use(express.static("public"));
mongoose.connect(process.env.MONGODB_URI)
 .then(() => console.log("MongoDB Connected"))
 .catch((error) => console.log("MongoDB Error:", error));
const userSchema = new mongoose.Schema({
 username: String,
 password: String,
 name: String
});
const User = mongoose.model("User", userSchema);



app.post("/api/login", async (req, res) => {
 const { username, password } = req.body;
 try {
 const user = await User.findOne({
 username: username,
 password: password
});
 if (user) {
 res.json({
 success: true,
 message: "Login successful",
 name: user.name
 });
 } else {
 res.status(401).json({
 success: false,
 message: "Username or password incorrect"
 });
 }
 } catch (error) {
 res.status(500).json({
 success: false,
 message: "Server error"
 });
 }
});

const studentSchema = new mongoose.Schema({
 studentId: String,
 name: String,
 major: String
});
const Student = mongoose.model("Student", studentSchema);
// READ -อ่านนกัศึกษาท้งัหมด
app.get("/api/students", async (req, res) => {
 try {
 const students = await Student.find();
 res.json(students);
 } catch (error) {
 res.status(500).json({ message: error.message });
 }
});
// CREATE - เพิ่มนกัศึกษา
app.post("/api/students", async (req, res) => {
 try {
 const student = await Student.create({
 studentId: req.body.studentId,
 name: req.body.name,
 major: req.body.major
 });
 res.status(201).json(student);
 } catch (error) {
 res.status(500).json({ message: error.message });
 }
});

app.put("/api/students/:id", async (req, res) => {
 try {
 const student = await Student.findByIdAndUpdate(
 req.params.id,
 {
 studentId: req.body.studentId,
 name: req.body.name,
 major: req.body.major
 },
 { new: true }
 );
 res.json(student);
 } catch (error) {
 res.status(500).json({ message: error.message });
 }
});
// DELETE -ลบนักศึกษา
app.delete("/api/students/:id", async (req, res) => {
 try {
 await Student.findByIdAndDelete(req.params.id);
 res.json({ message: "Deleted successfully" });
 } catch (error) {
 res.status(500).json({ message: error.message });
 }
});

app.listen(process.env.PORT, () => {console.log(`Server running at http://localhost:${process.env.PORT}`);
});

