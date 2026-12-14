
const express = require("express");
const router = express.Router();
const db = require("../config/db");

// GET: Retrieve all exam marks with student details
router.get("/", (req, res) => {
    const sql = `
        SELECT
            em.*,
            s.name AS student_name,
            s.student_code,
            s.department
        FROM exam_marks em
        INNER JOIN students s ON em.student_id = s.id
        ORDER BY em.exam_date DESC, em.id DESC
    `;

    db.query(sql, (err, results) => {
        if (err) {
            console.error("Fetch exam marks error:", err);
            return res.status(500).json({
                success: false,
                message: "Error retrieving exam marks"
            });
        }

        res.status(200).json({
            success: true,
            count: results.length,
            data: results
        });
    });
});

// GET: Retrieve exam marks for one student
router.get("/student/:studentId", (req, res) => {
    const sql = `
        SELECT
            em.*,
            s.name AS student_name,
            s.student_code,
            s.department
        FROM exam_marks em
        INNER JOIN students s ON em.student_id = s.id
        WHERE em.student_id = ?
        ORDER BY em.exam_date DESC
    `;

    db.query(sql, [req.params.studentId], (err, results) => {
        if (err) {
            console.error("Student exam marks error:", err);
            return res.status(500).json({
                success: false,
                message: "Error retrieving student exam marks"
            });
        }

        res.status(200).json({
            success: true,
            count: results.length,
            data: results
        });
    });
});

// POST: Add new exam marks
router.post("/", (req, res) => {
    const {
        student_id,
        exam_name,
        subject,
        semester,
        marks_obtained,
        max_marks,
        exam_date
    } = req.body;

    const obtained = Number(marks_obtained);
    const maximum = Number(max_marks);

    if (
        student_id === undefined ||
        !Number.isInteger(Number(student_id)) ||
        Number(student_id) <= 0 ||
        !exam_name?.trim() ||
        !subject?.trim() ||
        !semester?.trim() ||
        marks_obtained === undefined ||
        marks_obtained === "" ||
        max_marks === undefined ||
        max_marks === "" ||
        !exam_date
    ) {
        return res.status(400).json({
            success: false,
            message: "Please provide all exam details"
        });
    }

    if (
        !Number.isFinite(obtained) ||
        !Number.isFinite(maximum) ||
        obtained < 0 ||
        maximum <= 0 ||
        obtained > maximum
    ) {
        return res.status(400).json({
            success: false,
            message: "Marks must be valid, and obtained marks cannot exceed maximum marks"
        });
    }

    const sql = `
        INSERT INTO exam_marks
        (
            student_id,
            exam_name,
            subject,
            semester,
            marks_obtained,
            max_marks,
            exam_date
        )
        VALUES (?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [
            Number(student_id),
            exam_name.trim(),
            subject.trim(),
            semester.trim(),
            obtained,
            maximum,
            exam_date
        ],
        (err, result) => {
            if (err) {
                console.error("Add exam marks error:", err);

                return res.status(400).json({
                    success: false,
                    message: err.code === "ER_NO_REFERENCED_ROW_2"
                        ? "Student ID does not exist"
                        : "Error adding exam marks"
                });
            }

            res.status(201).json({
                success: true,
                message: "Exam marks added successfully",
                data: {
                    id: result.insertId,
                    student_id: Number(student_id),
                    exam_name,
                    subject,
                    semester,
                    marks_obtained: obtained,
                    max_marks: maximum,
                    exam_date
                }
            });
        }
    );
});

// PUT: Update existing exam marks
router.put("/:id", (req, res) => {
    const {
        student_id,
        exam_name,
        subject,
        semester,
        marks_obtained,
        max_marks,
        exam_date
    } = req.body;

    const obtained = Number(marks_obtained);
    const maximum = Number(max_marks);

    if (
        student_id === undefined ||
        !Number.isInteger(Number(student_id)) ||
        Number(student_id) <= 0 ||
        !exam_name?.trim() ||
        !subject?.trim() ||
        !semester?.trim() ||
        marks_obtained === undefined ||
        marks_obtained === "" ||
        max_marks === undefined ||
        max_marks === "" ||
        !exam_date
    ) {
        return res.status(400).json({
            success: false,
            message: "Please provide all exam details"
        });
    }

    if (
        !Number.isFinite(obtained) ||
        !Number.isFinite(maximum) ||
        obtained < 0 ||
        maximum <= 0 ||
        obtained > maximum
    ) {
        return res.status(400).json({
            success: false,
            message: "Invalid marks. Obtained marks cannot exceed maximum marks"
        });
    }

    const sql = `
        UPDATE exam_marks
        SET
            student_id = ?,
            exam_name = ?,
            subject = ?,
            semester = ?,
            marks_obtained = ?,
            max_marks = ?,
            exam_date = ?
        WHERE id = ?
    `;

    db.query(
        sql,
        [
            Number(student_id),
            exam_name.trim(),
            subject.trim(),
            semester.trim(),
            obtained,
            maximum,
            exam_date,
            req.params.id
        ],
        (err, result) => {
            if (err) {
                console.error("Update exam marks error:", err);

                return res.status(400).json({
                    success: false,
                    message: "Error updating exam marks"
                });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    success: false,
                    message: "Exam record not found"
                });
            }

            res.status(200).json({
                success: true,
                message: "Exam marks updated successfully"
            });
        }
    );
});

// DELETE: Remove exam marks
router.delete("/:id", (req, res) => {
    db.query(
        "DELETE FROM exam_marks WHERE id = ?",
        [req.params.id],
        (err, result) => {
            if (err) {
                console.error("Delete exam marks error:", err);

                return res.status(500).json({
                    success: false,
                    message: "Error deleting exam marks"
                });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    success: false,
                    message: "Exam record not found"
                });
            }

            res.status(200).json({
                success: true,
                message: "Exam marks deleted successfully"
            });
        }
    );
});

module.exports = router;
