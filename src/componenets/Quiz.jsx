import { useState } from "react";
import questions from "../data/questions";
import Result from "./Result";

const Quiz = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [showResult, setShowResult] = useState(false);

  const handleAnswerClick = (option) => {
    setSelectedAnswer(option);
  };

  const handleNext = () => {
    if (selectedAnswer === questions[currentQuestion].answer) {
      setScore(score + 1);
    }

    if (currentQuestion + 1 < questions.length) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer("");
    } else {
      setShowResult(true);
    }
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setSelectedAnswer("");
    setShowResult(false);
  };

  if (showResult) {
    return (
      <Result
        score={score}
        totalQuestions={questions.length}
        restartQuiz={restartQuiz}
      />
    );
  }

  return (
    <div className="quiz-container">
      <h2 className="quiz-title">Interactive Quiz App</h2>

      <p className="progress">
        Question {currentQuestion + 1} of {questions.length}
      </p>

      <div className="progress-bar">
        <div
          className="progress-fill"
          style={{
            width: `${((currentQuestion + 1) / questions.length) * 100}%,`,
          }}
        ></div>
      </div>

      <h3 className="question">{questions[currentQuestion].question}</h3>

      <div className="options">
        {questions[currentQuestion].options.map((option) => (
          <button
            key={option}
            onClick={() => handleAnswerClick(option)}
            className={`option-btn ${
              selectedAnswer === option ? "selected" : ""
            }`}
          >
            {option}
          </button>
        ))}
      </div>

      <div className="button-group">
        <button className="next-btn" onClick={handleNext}>
          Next
        </button>
        <button
          className="skip-btn"
          onClick={() => {
            if (currentQuestion + 1 < questions.length) {
              setCurrentQuestion(currentQuestion + 1);
              setSelectedAnswer("");
            } else {
              setShowResult(true);
            }
          }}
        >
          skip
        </button>
      </div>
    </div>
  );
};

export default Quiz;
