import { useState } from "react";
import { questions } from "./questions";

function App() {
  const [questionIndex, setQuestionIndex] = useState(0);
  return (
    <div>
      <h1>Quiz App</h1>
    </div>
  );
}

export default App;
