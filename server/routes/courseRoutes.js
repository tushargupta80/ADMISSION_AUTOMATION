const express = require("express");
const Course = require("../models/Course");
const auth = require("../middleware/auth");
const requireRole = require("../middleware/requireRole");

const router = express.Router();

// Public: list all active courses
router.get("/", async (req, res) => {
  try {
    const courses = await Course.find({ isActive: true }).sort("courseName");
    res.json(courses);
  } catch (err) {
    console.error("Get courses error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// Admin: create course
router.post("/", auth, requireRole("admin"), async (req, res) => {
  try {
    const course = await Course.create(req.body);
    res.status(201).json(course);
  } catch (err) {
    console.error("Create course error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// Admin: update course
router.put("/:id", auth, requireRole("admin"), async (req, res) => {
  try {
    const course = await Course.findByIdAndUpdate(req.params.id, req.body, {
      new: true
    });
    res.json(course);
  } catch (err) {
    console.error("Update course error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// Admin: delete course
router.delete("/:id", auth, requireRole("admin"), async (req, res) => {
  try {
    await Course.findByIdAndDelete(req.params.id);
    res.json({ message: "Course deleted" });
  } catch (err) {
    console.error("Delete course error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
