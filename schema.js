// schema.js
const mongoose = require("mongoose");

// ---------------- Student Schema ----------------
const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true, // removes extra spaces
    minlength: 2,
    maxlength: 100,
  },
  email: {
    type: String,
    required: true,
    unique: true, // each student must have a unique email
    lowercase: true,
    match: [/^\S+@\S+\.\S+$/, "Please provide a valid email"],
  },
  enrollmentDate: {
    type: Date,
    default: Date.now, // auto set when student is created
  },
  courses: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Course", // reference to Course collection
    },
  ],
});

// ---------------- Course Schema ----------------
const courseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  description: {
    type: String,
    maxlength: 500,
  },
  durationWeeks: {
    type: Number,
    required: true,
    min: 1, // at least 1 week long
  },
  instructor: {
    type: String,
    required: true,
    trim: true,
  },
});

// ---------------- Compile Models ----------------
const Student = mongoose.model("Student", studentSchema);
const Course = mongoose.model("Course", courseSchema);

module.exports = { Student, Course };
