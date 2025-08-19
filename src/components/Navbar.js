import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>🗳 Voting App</h2>
      <div>
        <Link to="/">Vote</Link>
        <Link to="/results">Results</Link>
      </div>
    </nav>
  );
}

export default Navbar;
