const Result = ({ score, totalQuestions, restartQuiz }) => {
  const Percentage = (score / totalQuestions) * 100;

  let message = "";
  if (Percentage >= 80) {
    message = "Excellent!";
  } else if (Percentage >= 50) {
    message = "Good Job!";
  } else {
    message = "Keep Practicing!";
  }

  return (
    <div className="quiz-container result">
      <h2>Quiz Completed 🎉</h2>

      <h3>
        Your Score: {score} / {totalQuestions}
      </h3>

      <p>Percentage: {((score / totalQuestions) * 100).toFixed(0)}%</p>

      <h2>{message}</h2>

      <button className="restart-btn" onClick={restartQuiz}>
        Restart Quiz
      </button>
    </div>
  );
};

export default Result;
