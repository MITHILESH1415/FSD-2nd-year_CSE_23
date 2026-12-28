const mongoose = require("mongoose");
const Student = require("../models/Student");

function isValidId(id) {
  return mongoose.Types.ObjectId.isValid(id);
}

// POST /students - Create a student
exports.createStudent = async (req, res) => {
  try {
    const student = await Student.create(req.body);
    return res.status(201).json({
      message: "Student created successfully",
      student
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ message: "Email already exists" });
    }

    if (error.name === "ValidationError") {
      return res.status(400).json({ message: error.message });
    }

    return res.status(500).json({ message: "Server error" });
  }
};

// GET /students?minAge=20 - Get all students, optionally filtered by age
exports.getAllStudents = async (req, res) => {
  try {
    const filter = {};

    if (req.query.minAge !== undefined) {
      const minAge = Number(req.query.minAge);

      if (!Number.isFinite(minAge)) {
        return res.status(400).json({ message: "minAge must be a valid number" });
      }

      filter.age = { $gte: minAge };
    }

    const students = await Student.find(filter).sort({ createdAt: -1 });
    return res.status(200).json({ count: students.length, students });
  } catch (error) {
    return res.status(500).json({ message: "Server error" });
  }
};

// GET /students/:id - Get one student
exports.getStudentById = async (req, res) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ message: "Invalid student ID" });
    }

    const student = await Student.findById(req.params.id);

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    return res.status(200).json({ student });
  } catch (error) {
    return res.status(500).json({ message: "Server error" });
  }
};

// PUT /students/:id - Update student details
exports.updateStudent = async (req, res) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ message: "Invalid student ID" });
    }

    const allowedFields = ["name", "email", "age", "course", "enrollmentDate"];
    const updates = {};

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ message: "Provide at least one field to update" });
    }

    const student = await Student.findByIdAndUpdate(
      req.params.id,
      { $set: updates },
      { new: true, runValidators: true }
    );

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    return res.status(200).json({
      message: "Student updated successfully",
      student
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ message: "Email already exists" });
    }

    if (error.name === "ValidationError") {
      return res.status(400).json({ message: error.message });
    }

    return res.status(500).json({ message: "Server error" });
  }
};

// DELETE /students/:id - Delete a student
exports.deleteStudent = async (req, res) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ message: "Invalid student ID" });
    }

    const student = await Student.findByIdAndDelete(req.params.id);

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    return res.status(200).json({ message: "Student deleted successfully", student });
  } catch (error) {
    return res.status(500).json({ message: "Server error" });
  }
};
