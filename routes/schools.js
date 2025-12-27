const express = require("express");
const router = express.Router();
const multer = require("multer");
const pool = require("../db");

// Multer setup (image upload)
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "schoolImages/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

// TEST route (important)
router.get("/test", (req, res) => {
  res.json({ message: "Schools route working" });
});

// ADD SCHOOL
router.post("/", upload.single("image"), async (req, res) => {
  try {
    const { name, address, city, state, contact, email } = req.body;
    const image = req.file.filename;

    await pool.query(
      `INSERT INTO schools
      (name, address, city, state, contact, image, email_id)
      VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [name, address, city, state, contact, image, email]
    );

    res.status(201).json({ message: "School added successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET SCHOOLS
router.get("/", async (req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT name, address, city, image FROM schools"
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router; // 🔥 THIS LINE IS CRITICAL
