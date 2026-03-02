import { Link, NavLink, useNavigate } from "react-router-dom";
import { getToken, removeToken } from "../../services/token";

export default function Navbar() {
  const navigate = useNavigate();
  const token = getToken();

  const handleLogout = () => {
    removeToken();
    navigate("/login");
  };

  const linkStyle = ({ isActive }) => ({
    padding: "10px 12px",
    borderRadius: 10,
    background: isActive ? "#111" : "transparent",
    color: isActive ? "white" : "#111",
    textDecoration: "none",
  });

  return (
    <header style={{ background: "white", borderBottom: "1px solid #eee" }}>
      <div
        className="container"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          paddingTop: 14,
          paddingBottom: 14,
        }}
      >
        <Link
          to="/"
          style={{
            fontWeight: 800,
            letterSpacing: 0.2,
            textDecoration: "none",
            color: "#111",
          }}
        >
          TutorTime
        </Link>

        <nav style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <NavLink to="/" style={linkStyle} end>
            Home
          </NavLink>

          {!token ? (
            <>
              <NavLink to="/login" style={linkStyle}>
                Login
              </NavLink>
              <NavLink to="/register" style={linkStyle}>
                Register
              </NavLink>
            </>
          ) : (
            <>
              <NavLink to="/dashboard" style={linkStyle}>
                Dashboard
              </NavLink>

              <NavLink to="/tasks" style={linkStyle}>
                Tasks
              </NavLink>

              <button
                onClick={handleLogout}
                style={{
                  padding: "10px 12px",
                  borderRadius: 10,
                  border: "1px solid #ddd",
                  background: "white",
                  cursor: "pointer",
                }}
              >
                Logout
              </button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
