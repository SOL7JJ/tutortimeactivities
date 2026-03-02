const express = require("express");
const db = require("../db");
const auth = require("../middleware/auth");

const router = express.Router();

// GET /tasks
router.get("/tasks", auth, (req, res) => {
  const rows = db
    .prepare(`SELECT * FROM tasks WHERE user_id = ? ORDER BY created_at DESC`)
    .all(req.user.id);

  // Convert 0/1 to boolean for frontend convenience
  const tasks = rows.map((t) => ({ ...t, completed: !!t.completed }));
  res.json({ tasks });
});

// POST /tasks
router.post("/tasks", auth, (req, res) => {
  const { title, description = "" } = req.body;
  if (!title) return res.status(400).json({ message: "title required" });

  const info = db
    .prepare(
      `INSERT INTO tasks (user_id, title, description, completed) VALUES (?, ?, ?, 0)`
    )
    .run(req.user.id, title, description);

  const task = db.prepare(`SELECT * FROM tasks WHERE id = ?`).get(info.lastInsertRowid);
  task.completed = !!task.completed;

  res.status(201).json({ task });
});

// PUT /tasks/:id
router.put("/tasks/:id", auth, (req, res) => {
  const { id } = req.params;
  const { title, description, completed } = req.body;

  const existing = db
    .prepare(`SELECT * FROM tasks WHERE id = ? AND user_id = ?`)
    .get(id, req.user.id);

  if (!existing) return res.status(404).json({ message: "Task not found" });

  const newTitle = title ?? existing.title;
  const newDesc = description ?? existing.description;
  const newCompleted =
    typeof completed === "boolean" ? (completed ? 1 : 0) : existing.completed;

  db.prepare(
    `UPDATE tasks
     SET title = ?, description = ?, completed = ?, updated_at = CURRENT_TIMESTAMP
     WHERE id = ? AND user_id = ?`
  ).run(newTitle, newDesc, newCompleted, id, req.user.id);

  const task = db.prepare(`SELECT * FROM tasks WHERE id = ?`).get(id);
  task.completed = !!task.completed;

  res.json({ task });
});

// DELETE /tasks/:id
router.delete("/tasks/:id", auth, (req, res) => {
  const { id } = req.params;

  const info = db
    .prepare(`DELETE FROM tasks WHERE id = ? AND user_id = ?`)
    .run(id, req.user.id);

  if (info.changes === 0) return res.status(404).json({ message: "Task not found" });

  res.json({ message: "Task deleted" });
});

module.exports = router;
