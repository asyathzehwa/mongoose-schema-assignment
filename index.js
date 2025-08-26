// index.js
const express = require("express");
const mongoose = require("mongoose");
const { resolve } = require("path");

// Import our Student and Course models
const { Student, Course } = require("./schema");

const app = express();
const port = 3010;

// Middleware
app.use(express.json()); // parse JSON request body
app.use(express.static("static"));

// ------------------- MongoDB Connection -------------------
mongoose
  .connect("mongodb://127.0.0.1:27017/course_enrollment", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error("❌ MongoDB Connection Error:", err));

// ------------------- Routes -------------------

// Home page (static index.html)
app.get("/", (req, res) => {
  res.sendFile(resolve(__dirname, "pages/index.html"));
});

// Create a new Course
app.post("/courses", async (req, res) => {
  try {
    const course = new Course(req.body);
    await course.save();
    res.status(201).json(course);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Create a new Student
app.post("/students", async (req, res) => {
  try {
    const student = new Student(req.body);
    await student.save();
    res.status(201).json(student);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get all Students with their enrolled courses
app.get("/students", async (req, res) => {
  const students = await Student.find().populate("courses");
  res.json(students);
});

// Get all Courses
app.get("/courses", async (req, res) => {
  const courses = await Course.find();
  res.json(courses);
});

// ------------------- Start Server -------------------
app.listen(port, () => {
  console.log(`🚀 Server running at http://localhost:${port}`);
});
