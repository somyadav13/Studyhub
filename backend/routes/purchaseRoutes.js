const express = require("express");
const db = require("../db");

const router = express.Router();

// Save purchase
router.post("/", (req, res) => {
    const { user_id, note_id, amount } = req.body;

    if (!user_id || !note_id || amount == null) {
        return res.status(400).json({
            message: "All fields are required"
        });
    }

    const sql = `
        INSERT INTO purchases (user_id, note_id, amount)
        VALUES (?, ?, ?)
    `;

    db.query(sql, [user_id, note_id, amount], (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).json({
                message: "Purchase failed"
            });
        }

        res.status(201).json({
            message: "Purchase saved successfully!",
            purchaseId: result.insertId
        });
    });
});

module.exports = router;