import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import questions from "../data/questions";

export default function Quiz({ score, newScore }) {
  const [indexQuestion, newQuestion] = useState(0);
  const navigate = useNavigate();

  const Answer = (option) => {
    if (option === questions[indexQuestion].answer) {
      newScore(score + 1);
    }

    const next = indexQuestion + 1;
    if (next < questions.length) {
      newQuestion(next);
    } else {
      navigate("/result");
    }
  };

  return (
    <div class="quiz">
      <h2>Question {indexQuestion + 1} sur {questions.length}</h2>
      <h3>{questions[indexQuestion].question}</h3>
      <div class="options">
        {questions[indexQuestion].options.map((option, index) => (
          <button key={index} onClick={() => Answer(option)}>
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}
