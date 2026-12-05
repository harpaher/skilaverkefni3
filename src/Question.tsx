type QuestionProps = {
  question: string;
  options: string[];
  correctIndex: number;
  selectedAnswer: number | null;
  onAnswer: (index: number) => void;
};

function Question({ question, options, correctIndex, selectedAnswer, onAnswer }: QuestionProps) {
  function getAnswerClass(index: number) {
    if (selectedAnswer === null) {
      return "";
    }

    if (index === correctIndex) {
      return "correct";
    }

    if (index === selectedAnswer) {
      return "incorrect";
    }

    return "";
  }

  let feedback = "";

  if (selectedAnswer !== null) {
    if (selectedAnswer === correctIndex) {
      feedback = "Rétt svar!";
    } else {
      feedback = "Rangt svar. Rétta svarið er " + options[correctIndex] + ".";
    }
  }

  return (
    <div className="question">
      <h2>{question}</h2>

      {options.map((option, index) => (
        <button
          key={index}
          autoFocus={index === 0 && selectedAnswer === null}
          onClick={() => onAnswer(index)}
          disabled={selectedAnswer !== null}
          className={getAnswerClass(index)}
        >
          {option}
        </button>
      ))}
      <p role="status">{feedback}</p>
    </div>
  );
}

export default Question;
