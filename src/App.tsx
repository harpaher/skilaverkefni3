import { useState } from "react";
import { questions } from "./questions";
import "./App.css";

function App() {
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [showResults, setShowResults] = useState(false);
  const [started, setStarted] = useState(false);

  const currentQuestion = questions[questionIndex];

  function getAnswerClass(index: number) {
    if (selectedAnswer === null) {
      return "";
    }

    if (index === currentQuestion.correctIndex) {
      return "correct";
    }

    if (index === selectedAnswer) {
      return "incorrect";
    }

    return "";
  }
  if (!started) {
    return (
      <div>
        <h1>Blak Quiz</h1>
        <p>Prófaðu þekkingu þína á blaki!</p>
        <button onClick={() => setStarted(true)}>Byrja quiz</button>
      </div>
    );
  }
  if (showResults) {
    return (
      <div>
        <h1>Niðurstöður</h1>
        <p>Rétt svör: {score}</p>
        <p>Röng svör: {questions.length - score}</p>
        <button
          onClick={() => {
            setQuestionIndex(0);
            setSelectedAnswer(null);
            setScore(0);
            setShowResults(false);
            setStarted(false);
          }}
        >
          Reyna aftur
        </button>
      </div>
    );
  }

  return (
    <div>
      <h1>Quiz App</h1>
      <p>
        Spurning {questionIndex + 1} af {questions.length}
      </p>
      <h2>{currentQuestion.question}</h2>

      {currentQuestion.options.map((option, index) => (
        <button
          key={index}
          onClick={() => {
            setSelectedAnswer(index);

            if (index === currentQuestion.correctIndex) {
              setScore(score + 1);
            }
          }}
          disabled={selectedAnswer !== null}
          className={getAnswerClass(index)}
        >
          {option}
        </button>
      ))}

      <button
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
    </div>
  );
}

export default App;
