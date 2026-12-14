
const express = require("express");
const router = express.Router();
const db = require("../config/db");

// GET: Retrieve all students
router.get("/", (req, res) => {
    db.query("SELECT * FROM students ORDER BY id DESC", (err, results) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: "Error retrieving students"
            });
        }

        res.status(200).json({
            success: true,
            count: results.length,
            data: results
        });
    });
});

// GET: Retrieve a student by ID
router.get("/:id", (req, res) => {
    const { id } = req.params;

    db.query("SELECT * FROM students WHERE id = ?", [id], (err, results) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: "Error retrieving student"
            });
        }

        if (results.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Student not found"
            });
        }

        res.status(200).json({
            success: true,
            data: results[0]
        });
    });
});

// POST: Add a new student
router.post("/", (req, res) => {
    const { name, email, age, course } = req.body;

    if (!name || !email || !age || !course) {
        return res.status(400).json({
            success: false,
            message: "All fields are required"
        });
    }

    const sql = "INSERT INTO students (name, email, age, course) VALUES (?, ?, ?, ?)";

    db.query(sql, [name, email, age, course], (err, result) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: "Error adding student",
                error: err.code === "ER_DUP_ENTRY"
                    ? "Email already exists"
                    : err.message
            });
        }

        res.status(201).json({
            success: true,
            message: "Student added successfully",
            studentId: result.insertId
        });
    });
});

// PUT: Update a student
router.put("/:id", (req, res) => {
    const { id } = req.params;
    const { name, email, age, course } = req.body;

    if (!name || !email || !age || !course) {
        return res.status(400).json({
            success: false,
            message: "All fields are required"
        });
    }

    const sql = `
        UPDATE students
        SET name = ?, email = ?, age = ?, course = ?
        WHERE id = ?
    `;

    db.query(sql, [name, email, age, course, id], (err, result) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: "Error updating student",
                error: err.code === "ER_DUP_ENTRY"
                    ? "Email already exists"
                    : err.message
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Student not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Student updated successfully"
        });
    });
});

// DELETE: Remove a student
router.delete("/:id", (req, res) => {
    const { id } = req.params;

    db.query("DELETE FROM students WHERE id = ?", [id], (err, result) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: "Error deleting student"
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Student not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Student deleted successfully"
        });
    });
});

module.exports = router;