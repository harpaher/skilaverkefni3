type ResultsProps = {
  score: number;
  total: number;
  onRestart: () => void;
};

function Results({ score, total, onRestart }: ResultsProps) {
  return (
    <main>
      <h1>Blak Quiz</h1>
      <h2>Niðurstöður</h2>
      <p>Rétt svör: {score}</p>
      <p>Röng svör: {total - score}</p>
      <button onClick={onRestart}>Reyna aftur</button>
    </main>
  );
}

export default Results;
