
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const db = require("./db");
const authRoutes = require("./routes/authRoutes");
const purchaseRoutes = require("./routes/purchaseRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// Connect to MySQL
db.connect((err) => {
    if (err) {
        console.error("MySQL connection failed:", err.message);
        return;
    }

    console.log("MySQL Connected Successfully!");
});

// Home route
app.get("/", (req, res) => {
    res.json({
        message: "Welcome to StudyHub API"
    });
});

// Subjects API
app.get("/api/subjects", (req, res) => {
    db.query("SELECT * FROM subjects", (err, results) => {
        if (err) {
            return res.status(500).json({
                error: err.message
            });
        }

        res.json(results);
    });
});

// Notes API
app.get("/api/notes", (req, res) => {
    const sql = `
        SELECT
            id,
            title,
            description,
            subject_id,
            unit,
            price,
            pdf_url,
            syllabus,
            exam_tips,
            technical_tips
        FROM notes
    `;

    db.query(sql, (err, results) => {
        if (err) {
            console.error("Notes fetch error:", err.message);

            return res.status(500).json({
                message: "Unable to fetch notes"
            });
        }

        res.json(results);
    });
});

// Registration and login routes
app.use("/api/auth", authRoutes);

// Purchase routes
app.use("/api/purchases", purchaseRoutes);

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`StudyHub server running on port ${PORT}`);
});
