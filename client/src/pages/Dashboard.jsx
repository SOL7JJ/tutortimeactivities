import { Link } from "react-router-dom";

export default function Dashboard() {
  return (
    <div className="container">
      <div className="card">
        <h1 style={{ marginTop: 0 }}>Dashboard</h1>
        <p>Welcome back. Manage your tasks and activities here.</p>

        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <Link
            to="/tasks"
            style={{
              padding: "10px 14px",
              borderRadius: 10,
              border: "1px solid #111",
              background: "#111",
              color: "white",
            }}
          >
            Go to Tasks
          </Link>

          <Link
            to="/"
            style={{
              padding: "10px 14px",
              borderRadius: 10,
              border: "1px solid #ddd",
              background: "white",
            }}
          >
            Back Home
          </Link>
        </div>
      </div>
    </div>
  );
}
