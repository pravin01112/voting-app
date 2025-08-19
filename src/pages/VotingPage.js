import React from "react";
import CandidateCard from "../components/CandidateCard";

function VotingPage() {
  return (
    <div className="container">
      <h2>Vote for Your Candidate</h2>
      <div className="grid">
        <CandidateCard name="Candidate A" candidateKey="candidateA" />
        <CandidateCard name="Candidate B" candidateKey="candidateB" />
        <CandidateCard name="Candidate C" candidateKey="candidateC" />
      </div>
    </div>
  );
}

export default VotingPage;
