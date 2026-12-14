
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const db = require("./config/db");
const studentRoutes = require("./routes/studentRoutes");
const examRoutes = require("./routes/examRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// API Routes
app.use("/api/students", studentRoutes);
app.use("/api/exam-marks", examRoutes);

// Welcome route
app.get("/", (req, res) => {
    res.json({
        message: "Welcome to Student Management REST API!",
        status: "Server is running"
    });
});

// Database test route
app.get("/api/db-check", (req, res) => {
    db.query("SELECT 1 AS connection_status", (err, results) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: "Database connection failed"
            });
        }

        res.json({
            success: true,
            message: "Database connection verified!",
            data: results
        });
    });
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
