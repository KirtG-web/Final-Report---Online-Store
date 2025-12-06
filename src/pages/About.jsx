// src/pages/About.jsx
import { useState } from "react";

function About() {
  const [showEmail, setShowEmail] = useState(true);

  return (
    <div className="container text-center mt-5">
      <h1>About Us</h1>
      <p>
        Welcome to Men's Cologne Store — your destination for premium fragrances.
      </p>
      
      {showEmail ? (
        <p>Email: Kirt.German@sdgku.edu</p>
      ) : (
        <p>Email is hidden</p>
      )}
      
      <button
        className="btn btn-dark"
        onClick={() => setShowEmail(!showEmail)}
      >
        {showEmail ? "Hide my email" : "Show my email"}
      </button>
    </div>
  );
}

export default About;


