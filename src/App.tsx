import { useState } from "react";
import { questions } from "./questions";
import Results from "./Results";
import Question from "./Question";
import "./App.css";

function App() {
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [showResults, setShowResults] = useState(false);
  const [started, setStarted] = useState(false);

  const currentQuestion = questions[questionIndex];

  if (!started) {
    return (
      <main>
        <h1>Blak Quiz</h1>
        <p>Prófaðu þekkingu þína á blaki!</p>
        <button onClick={() => setStarted(true)}>Byrja quiz</button>
      </main>
    );
  }

  if (showResults) {
    return (
      <Results
        score={score}
        total={questions.length}
        onRestart={() => {
          setQuestionIndex(0);
          setSelectedAnswer(null);
          setScore(0);
          setShowResults(false);
          setStarted(false);
        }}
      />
    );
  }

  return (
    <main>
      <h1>🏐 Blak Quiz 🏐</h1>
      <p>
        Spurning {questionIndex + 1} af {questions.length}
      </p>
      <Question
        key={questionIndex}
        question={currentQuestion.question}
        options={currentQuestion.options}
        correctIndex={currentQuestion.correctIndex}
        selectedAnswer={selectedAnswer}
        onAnswer={(index) => {
          if (selectedAnswer === null) {
            setSelectedAnswer(index);

            if (index === currentQuestion.correctIndex) {
              setScore(score + 1);
            }
          }
        }}
      />
      <button
        key={selectedAnswer === null ? "disabled" : "enabled"}
        autoFocus={selectedAnswer !== null}
        disabled={selectedAnswer === null}
        onClick={() => {
          if (questionIndex === questions.length - 1) {
            setShowResults(true);
          } else {
            setQuestionIndex(questionIndex + 1);
            setSelectedAnswer(null);
          }
        }}
      >
        Næsta spurning
      </button>
    </main>
  );
}

export default App;
