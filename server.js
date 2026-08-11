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
    console.log(user)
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
app.listen(process.env.PORT, () => {console.log(`Server running at http://localhost:${process.env.PORT}`);
});

