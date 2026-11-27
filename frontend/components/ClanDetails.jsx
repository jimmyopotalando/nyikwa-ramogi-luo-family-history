import React from "react";

export default function ClanDetails({
  clan,
  county,
  description,
  onBack,
}) {
  return (
    <div style={styles.container}>
      <h1>{clan}</h1>

      <h3>{county} County</h3>

      <div style={styles.card}>
        <p>{description}</p>
      </div>

      <button onClick={onBack} style={styles.button}>
        ← Back to Clans
      </button>
    </div>
  );
}

const styles = {
  container: {
    padding: "2rem",
    maxWidth: "900px",
    margin: "auto",
    textAlign: "center",
  },

  card: {
    backgroundColor: "#f7f7f7",
    padding: "1.5rem",
    borderRadius: "10px",
    marginTop: "1rem",
    lineHeight: "1.8",
    textAlign: "left",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  },

  button: {
    marginTop: "2rem",
    padding: "0.8rem 1.5rem",
    border: "none",
    borderRadius: "6px",
    backgroundColor: "#0070f3",
    color: "white",
    cursor: "pointer",
  },
};