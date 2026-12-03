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

  return (
    <div className="question">
      <h2>{question}</h2>

      {options.map((option, index) => (
        <button key={index} onClick={() => onAnswer(index)} disabled={selectedAnswer !== null} className={getAnswerClass(index)}>
          {option}
        </button>
      ))}
    </div>
  );
}

export default Question;
