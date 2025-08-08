import React, { useState } from "react";

const Api = () => {
  const [name, setName] = useState("");
  const [data, setData] = useState(null);
  const [guess, setGuess] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [guessed, setGuessed] = useState(false);

  const fetchNationality = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResult("");
    setData(null);
    setGuessed(false);
    setGuess(""); // Clear the guess input when Predict is clicked
    try {
      const res = await fetch(`https://api.nationalize.io?name=${name}`);
      const json = await res.json();
      setData(json);
    } catch {
      setResult("Error fetching data.");
    }
    setLoading(false);
  };

  const handleGuess = () => {
    if (!data || !data.country || data.country.length === 0) return;
    const topCountry = data.country[0].country_id.toLowerCase();
    setGuessed(true);
    if (guess.trim().toLowerCase() === topCountry) {
      setResult("🎉 Correct! You guessed the top country!");
    } else {
      setResult(`❌ Wrong! The top country was: ${topCountry.toUpperCase()}`);
    }
  };

  return (
    <div className="api-center">
      <div className="nationality-box">
        <h2 style={{ color: "#222", marginBottom: 16 }}>
          Nationality Predictor Game
        </h2>
        <form
          onSubmit={fetchNationality}
          style={{
            marginBottom: 16,
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <input
            type="text"
            value={name}
            placeholder="Enter a name"
            onChange={(e) => setName(e.target.value)}
            style={{
              padding: 8,
              width: "70%",
              borderRadius: 6,
              border: "1px solid #ccc",
              marginBottom: 12,
            }}
          />
          <button type="submit" style={{ padding: 8, borderRadius: 6, width: "25%" }}>
            Predict
          </button>
        </form>
        {loading && <p>Loading...</p>}
        {data && data.country && data.country.length > 0 && (
          <div style={{ width: "100%" }}>
            <h4 style={{ color: "#222" }}>
              Guess the top country code for "{name}"
            </h4>
            <input
              type="text"
              value={guess}
              placeholder="e.g. US"
              onChange={(e) => setGuess(e.target.value)}
              style={{
                padding: 6,
                width: "60%",
                borderRadius: 6,
                border: "1px solid #ccc",
                marginRight: 8,
              }}
              disabled={guessed}
            />
            <button
              onClick={handleGuess}
              style={{ padding: 6, borderRadius: 6 }}
              disabled={guessed}
            >
              Guess
            </button>
            {!guessed ? (
              <ul style={{ marginTop: 16, color: "#222" }}>
                {data.country.map((c, i) => (
                  <li key={i}>
                    Option {i + 1}: <b>{c.country_id}</b>
                  </li>
                ))}
              </ul>
            ) : (
              <ul style={{ marginTop: 16, color: "#222" }}>
                {data.country.map((c, i) => (
                  <li key={i}>
                    Rank {i + 1}: <b>{c.country_id}</b> — Probability:{" "}
                    {(c.probability * 100).toFixed(2)}%
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
        {result && <p style={{ marginTop: 16, color: "#222" }}>{result}</p>}
      </div>
    </div>
  );
};

export default Api;