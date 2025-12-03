const express = require("express");
const Application = require("../models/Application");
const Course = require("../models/Course");
const auth = require("../middleware/auth");
const requireRole = require("../middleware/requireRole");

const router = express.Router();

// Student: apply to a course
router.post("/", auth, async (req, res) => {
  try {
    if (req.user.role !== "student")
      return res.status(403).json({ message: "Only students can apply" });

    const { courseId } = req.body;
    if (!courseId) return res.status(400).json({ message: "courseId required" });

    const course = await Course.findById(courseId);
    if (!course) return res.status(404).json({ message: "Course not found" });

    const existing = await Application.findOne({
      student: req.user._id,
      course: courseId
    });

    if (existing)
      return res.status(400).json({ message: "Already applied for this course" });

    const application = await Application.create({
      student: req.user._id,
      course: courseId,
      status: "submitted"
    });

    res.status(201).json(application);
  } catch (err) {
    console.error("Create application error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// Student: my applications
router.get("/my", auth, async (req, res) => {
  try {
    if (req.user.role !== "student")
      return res.status(403).json({ message: "Only students" });

    const applications = await Application.find({ student: req.user._id })
      .populate("course", "courseName courseCode department")
      .sort("-createdAt");

    res.json(applications);
  } catch (err) {
    console.error("Get my applications error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// Admin: list all applications (with optional filters)
router.get("/", auth, requireRole("admin"), async (req, res) => {
  try {
    const { courseId, status } = req.query;
    const filter = {};
    if (courseId) filter.course = courseId;
    if (status) filter.status = status;

    const applications = await Application.find(filter)
      .populate("student", "name email")
      .populate("course", "courseName courseCode department")
      .sort("-createdAt");

    res.json(applications);
  } catch (err) {
    console.error("Admin get applications error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// Admin: update application status
router.put("/:id/status", auth, requireRole("admin"), async (req, res) => {
  try {
    const { status, remarks } = req.body;
    const application = await Application.findById(req.params.id);

    if (!application) return res.status(404).json({ message: "Not found" });

    if (status) application.status = status;
    if (remarks !== undefined) application.remarks = remarks;

    await application.save();
    res.json(application);
  } catch (err) {
    console.error("Update application status error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
