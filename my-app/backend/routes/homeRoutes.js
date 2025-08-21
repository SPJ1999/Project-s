const express = require("express");
const pool = require("../db");
const router = express.Router();

// Save home page details
router.post("/", async (req, res) => {
  const { name, age, userId } = req.body;
  try {
    await pool.query(
      "INSERT INTO details (name, age, user_id) VALUES ($1, $2, $3)",
      [name, age, userId]
    );
    res.json({ success: true, message: "Details saved!" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Error saving details" });
  }
});

module.exports = router;
