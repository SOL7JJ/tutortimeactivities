import { Link } from "react-router-dom";
import { getToken } from "../services/token";

export default function Home() {
  const token = getToken();

  return (
    <div className="container">
      <div className="card">
        <h1>Welcome to TutorTime</h1>
        <p>Plan activities, manage tasks, and keep everything organized.</p>

        {!token && (
          <p>
            <Link to="/login">Login</Link> or{" "}
            <Link to="/register">Register</Link>
          </p>
        )}
      </div>
    </div>
  );
}
