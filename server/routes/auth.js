const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const db = require("../db");
const auth = require("../middleware/auth");

const router = express.Router();

// POST /register
router.post("/register", async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ message: "name, email, password required" });
  }

  try {
    const password_hash = await bcrypt.hash(password, 10);

    const stmt = db.prepare(
      `INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)`
    );

    const info = stmt.run(name, email, password_hash);

    const user = { id: info.lastInsertRowid, email };
    const token = jwt.sign(user, process.env.JWT_SECRET, { expiresIn: "7d" });

    return res.status(201).json({
      message: "Registered successfully",
      token,
      user: { id: user.id, name, email },
    });
  } catch (err) {
    if (String(err).includes("UNIQUE")) {
      return res.status(409).json({ message: "Email already exists" });
    }
    return res.status(500).json({ message: "Server error" });
  }
});

// POST /login
router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: "email, password required" });
  }

  const userRow = db.prepare(`SELECT * FROM users WHERE email = ?`).get(email);
  if (!userRow) return res.status(401).json({ message: "Invalid credentials" });

  const match = await bcrypt.compare(password, userRow.password_hash);
  if (!match) return res.status(401).json({ message: "Invalid credentials" });

  const user = { id: userRow.id, email: userRow.email };
  const token = jwt.sign(user, process.env.JWT_SECRET, { expiresIn: "7d" });

  return res.json({
    message: "Logged in",
    token,
    user: { id: userRow.id, name: userRow.name, email: userRow.email },
  });
});

// GET /me
router.get("/me", auth, (req, res) => {
  const row = db
    .prepare(`SELECT id, name, email, created_at FROM users WHERE id = ?`)
    .get(req.user.id);

  if (!row) return res.status(404).json({ message: "User not found" });
  return res.json({ user: row });
});

module.exports = router;
