const express = require("express");
const router = express.Router();
const db = require("../config/db");

// GET: Retrieve all students
router.get("/", (req, res) => {
    const sql = "SELECT * FROM students ORDER BY id DESC";

    db.query(sql, (err, results) => {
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

// GET: Retrieve student by database ID
router.get("/:id", (req, res) => {
    db.query(
        "SELECT * FROM students WHERE id = ?",
        [req.params.id],
        (err, results) => {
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
        }
    );
});

// POST: Register a student
router.post("/", (req, res) => {
    const { studentId, name, email, phone, department, year } = req.body;

    if (!studentId || !name || !email || !phone || !department || !year) {
        return res.status(400).json({
            success: false,
            message: "All student fields are required"
        });
    }

    const sql = `
        INSERT INTO students
        (student_code, name, email, phone, department, academic_year, age, course)
        VALUES (?, ?, ?, ?, ?, ?, 0, ?)
    `;

    db.query(
        sql,
        [
            studentId.trim(),
            name.trim(),
            email.trim().toLowerCase(),
            phone.trim(),
            department,
            year,
            department
        ],
        (err, result) => {
            if (err) {
                return res.status(400).json({
                    success: false,
                    message: err.code === "ER_DUP_ENTRY"
                        ? "Student ID or email already exists"
                        : "Error adding student"
                });
            }

            res.status(201).json({
                success: true,
                message: "Student registered successfully",
                data: {
                    id: result.insertId,
                    studentId,
                    name,
                    email,
                    phone,
                    department,
                    year
                }
            });
        }
    );
});

// PUT: Update a student
router.put("/:id", (req, res) => {
    const { studentId, name, email, phone, department, year } = req.body;

    if (!studentId || !name || !email || !phone || !department || !year) {
        return res.status(400).json({
            success: false,
            message: "All student fields are required"
        });
    }

    const sql = `
        UPDATE students
        SET student_code = ?,
            name = ?,
            email = ?,
            phone = ?,
            department = ?,
            academic_year = ?,
            course = ?
        WHERE id = ?
    `;

    db.query(
        sql,
        [
            studentId.trim(),
            name.trim(),
            email.trim().toLowerCase(),
            phone.trim(),
            department,
            year,
            department,
            req.params.id
        ],
        (err, result) => {
            if (err) {
                return res.status(400).json({
                    success: false,
                    message: err.code === "ER_DUP_ENTRY"
                        ? "Student ID or email already exists"
                        : "Error updating student"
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
        }
    );
});

// DELETE: Delete a student
router.delete("/:id", (req, res) => {
    db.query(
        "DELETE FROM students WHERE id = ?",
        [req.params.id],
        (err, result) => {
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
        }
    );
});

module.exports = router;