import React, { useContext } from "react";
import { VoteContext } from "../context/VoteContext";

function ResultsPage() {
  const { votes } = useContext(VoteContext);

  const totalVotes = Object.values(votes).reduce((a, b) => a + b, 0);
  const leading = Object.keys(votes).reduce((a, b) =>
    votes[a] > votes[b] ? a : b
  );

  return (
    <div className="container">
      <h2>Results</h2>
      <p>Candidate A: {votes.candidateA}</p>
      <p>Candidate B: {votes.candidateB}</p>
      <p>Candidate C: {votes.candidateC}</p>
      <h3>Leading Candidate: {leading.replace("candidate", "Candidate ")}</h3>
      <p>Total Votes: {totalVotes}</p>
    </div>
  );
}

export default ResultsPage;
