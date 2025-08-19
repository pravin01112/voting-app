import React, { useContext } from "react";
import { VoteContext } from "../context/VoteContext";

function CandidateCard({ name, candidateKey }) {
  const { votes, addVote } = useContext(VoteContext);

  return (
    <div className="card glass">
      <h3>{name}</h3>
      <p>Votes: {votes[candidateKey]}</p>
      <button onClick={() => addVote(candidateKey)}>Vote</button>
    </div>
  );
}

export default CandidateCard;
