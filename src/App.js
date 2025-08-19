import React, { useState } from "react";

function App() {
  const [votes, setVotes] = useState({ optionA: 0, optionB: 0 });

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>🗳 Voting App</h1>
      <p>Click on your choice:</p>

      <button
        onClick={() => setVotes({ ...votes, optionA: votes.optionA + 1 })}
        style={{ margin: "10px", padding: "10px 20px", fontSize: "18px" }}
      >
        Option A ({votes.optionA})
      </button>

      <button
        onClick={() => setVotes({ ...votes, optionB: votes.optionB + 1 })}
        style={{ margin: "10px", padding: "10px 20px", fontSize: "18px" }}
      >
        Option B ({votes.optionB})
      </button>

      <h2 style={{ marginTop: "30px" }}>📊 Results</h2>
      <p>Option A: {votes.optionA} votes</p>
      <p>Option B: {votes.optionB} votes</p>
    </div>
  );
}

export default App;
