import { useEffect, useMemo, useState } from "react";
import { api } from "../services/api";

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const remaining = useMemo(
    () => tasks.filter((t) => !t.completed).length,
    [tasks]
  );

  // Load tasks
  useEffect(() => {
    let alive = true;

    (async () => {
      try {
        const data = await api.getTasks();
        if (!alive) return;
        setTasks(data.tasks || []);
      } catch (err) {
        if (!alive) return;
        setError(err.message || "Failed to load tasks");
      } finally {
        if (alive) setLoading(false);
      }
    })();

    return () => {
      alive = false;
    };
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;

    try {
      const res = await api.createTask({ title: trimmed });
      setTasks((prev) => [res.task, ...prev]);
      setTitle("");
    } catch (err) {
      alert(err.message || "Failed to add task");
    }
  };

  const toggle = async (task) => {
    try {
      const res = await api.updateTask(task.id, { completed: !task.completed });
      setTasks((prev) => prev.map((t) => (t.id === task.id ? res.task : t)));
    } catch (err) {
      alert(err.message || "Failed to update task");
    }
  };

  const remove = async (id) => {
    if (!confirm("Delete this task?")) return;
    try {
      await api.deleteTask(id);
      setTasks((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      alert(err.message || "Failed to delete task");
    }
  };

  if (loading) {
    return (
      <div className="container">
        <div className="card">Loading tasks...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container">
        <div className="card" style={{ color: "crimson" }}>
          {error}
          <div style={{ marginTop: 8, color: "#111" }}>
            If you’re not logged in, go to Login first.
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="card">
        <h1 style={{ marginTop: 0 }}>Tasks</h1>
        <p>
          You have <b>{remaining}</b> task(s) remaining.
        </p>

        <form onSubmit={handleAdd} style={{ display: "flex", gap: 10 }}>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Add a new task..."
            style={{
              flex: 1,
              padding: 12,
              borderRadius: 10,
              border: "1px solid #ddd",
            }}
          />
          <button
            type="submit"
            style={{
              padding: "12px 14px",
              borderRadius: 10,
              border: "1px solid #111",
              background: "#111",
              color: "white",
              cursor: "pointer",
            }}
          >
            Add
          </button>
        </form>

        <div style={{ marginTop: 16, display: "grid", gap: 10 }}>
          {tasks.length === 0 ? (
            <p>No tasks yet.</p>
          ) : (
            tasks.map((t) => (
              <div
                key={t.id}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: 12,
                  border: "1px solid #eee",
                  borderRadius: 12,
                  background: "white",
                }}
              >
                <label style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <input
                    type="checkbox"
                    checked={!!t.completed}
                    onChange={() => toggle(t)}
                  />
                  <span style={{ textDecoration: t.completed ? "line-through" : "none" }}>
                    {t.title}
                  </span>
                </label>

                <button
                  onClick={() => remove(t.id)}
                  style={{
                    padding: "8px 10px",
                    borderRadius: 10,
                    border: "1px solid #ddd",
                    background: "white",
                    cursor: "pointer",
                  }}
                >
                  Delete
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
