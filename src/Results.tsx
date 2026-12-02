type ResultsProps = {
  score: number;
  total: number;
  onRestart: () => void;
};

function Results({ score, total, onRestart }: ResultsProps) {
  return (
    <div>
      <h1>Niðurstöður</h1>
      <p>Rétt svör: {score}</p>
      <p>Röng svör: {total - score}</p>
      <button onClick={onRestart}>Reyna aftur</button>
    </div>
  );
}

export default Results;
