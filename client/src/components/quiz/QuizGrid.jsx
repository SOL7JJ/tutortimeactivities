// src/components/QuizGrid.jsx
import QuizBox from "./QuizBox";
import { quizMeta } from "../../data/questions";

export default function QuizGrid() {
  return (
    <>
      <h1>Tutor Time Quizzes</h1>
      <div className="quiz-container">
        {quizMeta.map((q) => (
          <QuizBox key={q.key} categoryKey={q.key} title={q.title} />
        ))}
      </div>
    </>
  );
}
