type QuestionProps = {
  question: string;
  options: string[];
  selectedAnswer: number | null;
  onAnswer: (index: number) => void;
  getAnswerClass: (index: number) => string;
};

function Question({ question, options, selectedAnswer, onAnswer, getAnswerClass }: QuestionProps) {
  return (
    <div>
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
