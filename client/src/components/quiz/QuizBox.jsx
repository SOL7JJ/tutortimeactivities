// src/components/QuizBox.jsx
import { useMemo, useState } from "react";
import { questionsByCategory } from "../../data/questions";

export default function QuizBox({ categoryKey, title }) {
  const questions = useMemo(() => questionsByCategory[categoryKey] ?? [], [categoryKey]);

  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);

  const current = questions[index];

  const handleSelect = (option) => {
    if (!current) return;

    if (option === current.correctAnswer) {
      window.alert("✅ Correct!");
      setScore((s) => s + 1);
    } else {
      window.alert("❌ Wrong Answer!");
    }
  };

  const nextQuestion = () => {
    if (questions.length === 0) return;
    setIndex((i) => (i + 1) % questions.length);
  };

  return (
    <div className="quiz-box">
      <h2>{title}</h2>
      <h3>
        Score: <span>{score}</span>
      </h3>

      {/* You had timers in HTML but no timer logic. We’ll add timers next if you want. */}
      <p>
        Time left: <span>10</span> seconds
      </p>

      {!current ? (
        <p>No questions found for this category.</p>
      ) : (
        <>
          <p>{current.question}</p>
          <div className="options">
            {current.options.map((opt) => (
              <button key={opt} onClick={() => handleSelect(opt)}>
                {opt}
              </button>
            ))}
          </div>

          <button className="next-button" onClick={nextQuestion}>
            Next
          </button>
        </>
      )}
    </div>
  );
}
