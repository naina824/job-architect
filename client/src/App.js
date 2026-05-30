import React, { useState } from "react";
import "./App.css";

function App() {
  const [skills, setSkills] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSuggestions = async () => {
    if (!skills.trim()) {
      setError("Please enter your skills.");
      return;
    }

    setLoading(true);
    setError("");
    setResult("");

    try {
      const response = await fetch(
        "http://localhost:5000/api/suggestions",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            skills,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Server error");
      }

      setResult(data.suggestions);
    } catch (err) {
      console.error("Fetch Error:", err);
      setError(err.message || "Failed to generate");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h1>JOB ARCHITECT</h1>

      <h2>AI Resume Assistant</h2>

      <p>
        Enter your skills below to receive
        industry-standard resume architecture
        and project roadmaps tailored for you.
      </p>

      <h3>YOUR SKILLSET</h3>

      <textarea
        rows="6"
        value={skills}
        onChange={(e) =>
          setSkills(e.target.value)
        }
        placeholder="e.g. AI, Machine Learning, Python..."
      />

      <button onClick={handleSuggestions}>
        {loading
          ? "Generating..."
          : "GET EXPERT SUGGESTIONS"}
      </button>

      {error && (
        <p className="error">{error}</p>
      )}

      {result && (
        <div className="result">
          {result}
        </div>
      )}
    </div>
  );
}

export default App;