import { Link } from "react-router-dom";

function QuizCard({ title, question, options, timeLeft = 10 }) {
  return (
    <div
      style={{
        width: 220,
        background: "white",
        border: "1px solid #e8e8e8",
        borderRadius: 14,
        padding: 14,
        boxShadow: "0 10px 25px rgba(0,0,0,0.06)",
      }}
    >
      <div style={{ textAlign: "center", fontWeight: 700 }}>{title}</div>
      <div style={{ textAlign: "center", marginTop: 6 }}>Score: 0</div>
      <div style={{ textAlign: "center", marginTop: 6 }}>Time left: {timeLeft} seconds</div>

      <div style={{ marginTop: 10, textAlign: "center", fontSize: 13 }}>
        {question}
      </div>

      <div style={{ display: "grid", gap: 8, marginTop: 10 }}>
        {options.map((opt) => (
          <button
            key={opt}
            style={{
              padding: "10px 12px",
              borderRadius: 10,
              border: "1px solid #111",
              background: "#111",
              color: "white",
              cursor: "pointer",
            }}
          >
            {opt}
          </button>
        ))}
        <button
          style={{
            padding: "10px 12px",
            borderRadius: 10,
            border: "1px solid #0b7a2c",
            background: "#16a34a",
            color: "white",
            cursor: "pointer",
            fontWeight: 700,
          }}
        >
          Next
        </button>
      </div>
    </div>
  );
}

function Tile({ label }) {
  return (
    <div
      style={{
        width: 220,
        height: 120,
        background: "white",
        border: "1px solid #e8e8e8",
        borderRadius: 14,
        display: "grid",
        placeItems: "center",
        boxShadow: "0 10px 25px rgba(0,0,0,0.06)",
        fontWeight: 800,
      }}
    >
      {label}
    </div>
  );
}

export default function Quizzes() {
  return (
    <div className="container">
      <div style={{ textAlign: "center", marginTop: 10 }}>
        <h1 style={{ marginBottom: 18 }}>Tutor Time Quizzes</h1>
      </div>

      {/* Top quiz cards */}
      <div style={{ display: "flex", gap: 18, justifyContent: "center", flexWrap: "wrap" }}>
        <QuizCard
          title="Country Quiz"
          question="🇫🇷 What is the capital of France?"
          options={["Berlin", "Madrid", "Paris", "Rome"]}
        />
        <QuizCard
          title="Math Quiz"
          question="What is 5 + 5?"
          options={["8", "9", "10", "11"]}
        />
        <QuizCard
          title="Computing Quiz"
          question="Which language is primarily used for web development?"
          options={["Python", "C#", "JavaScript", "Java"]}
        />
        <QuizCard
          title="Quote of the Day"
          question="Who said: “The only limit to our realization of tomorrow is our doubts of today”?"
          options={["Winston Churchill", "Franklin D. Roosevelt", "Barack Obama", "Albert Einstein"]}
        />
        <QuizCard
          title="Word of the Day"
          question="What does “ephemeral” mean?"
          options={["Eternal", "Temporary", "Delightful", "Unchanging"]}
        />
      </div>

      {/* Bottom tiles */}
      <div style={{ marginTop: 28, display: "flex", gap: 18, justifyContent: "center", flexWrap: "wrap" }}>
        <Tile label="ONLINE COURSES" />
        <Tile label="GAMES" />
        <Tile label="EDUCATIONAL WEBSITES" />
        <Tile label="E-BOOKS" />
        <Tile label="DIGITAL WORKSHEETS" />
        <Tile label="LEARNING MANAGEMENT SYSTEMS" />
      </div>

      {/* Optional: link to your new features */}
      <div style={{ marginTop: 26, textAlign: "center" }}>
        <Link
          to="/tasks"
          style={{
            display: "inline-block",
            padding: "10px 14px",
            borderRadius: 10,
            border: "1px solid #111",
            background: "#111",
            color: "white",
          }}
        >
          Go to Tasks (new)
        </Link>
      </div>
    </div>
  );
}
