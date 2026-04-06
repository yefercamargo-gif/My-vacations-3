"use client";
import { useState } from "react";

// 🧠 Questions
const questions = [
  { q: "We ____ visit Tayrona Park", options: ["are going to", "will"], answer: 0 },
  { q: "I ____ try local food!", options: ["am going to", "will"], answer: 1 },
  { q: "We ____ relax on the beach", options: ["are going to", "will"], answer: 0 }
];

export default function UltimateApp() {
  const [screen, setScreen] = useState("menu");
  const [qIndex, setQIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [hearts, setHearts] = useState(3);
  const [selected, setSelected] = useState(null);

  const current = questions[qIndex];

  const check = () => {
    if (selected === null) return;

    if (selected === current.answer) {
      setScore(score + 10);
    } else {
      setHearts(hearts - 1);
    }

    setTimeout(() => {
      if (hearts - (selected !== current.answer ? 1 : 0) <= 0) {
        setScreen("gameover");
        return;
      }
      if (qIndex + 1 < questions.length) {
        setQIndex(qIndex + 1);
        setSelected(null);
      } else {
        setScreen("map");
      }
    }, 800);
  };

  // 🦉 Avatar reactions
  const avatar = hearts === 3 ? "😄" : hearts === 2 ? "😐" : "😢";

  // MENU
  if (screen === "menu") {
    return (
      <div style={styles.center}>
        <h1>🦉 Travel Adventure Pro</h1>
        <p>Learn English with a real trip!</p>
        <div style={{ fontSize: 60 }}>{avatar}</div>
        <button style={styles.green} onClick={() => setScreen("game")}>Start</button>
      </div>
    );
  }

  // GAME
  if (screen === "game") {
    return (
      <div style={styles.container}>
        <div style={styles.top}>
          ❤️ {hearts} ⭐ {score} <span style={{ fontSize: 30 }}>{avatar}</span>
        </div>

        <div style={styles.card}>
          <h2>{current.q}</h2>

          {current.options.map((opt, i) => (
            <button
              key={i}
              onClick={() => setSelected(i)}
              style={{
                ...styles.option,
                background: selected === i ? "#add8e6" : "white"
              }}
            >
              {opt}
            </button>
          ))}

          <button style={styles.blue} onClick={check}>Check</button>
        </div>
      </div>
    );
  }

  // 🗺️ MAP SCREEN
  if (screen === "map") {
    return (
      <div style={styles.center}>
        <h2>🗺️ Your Trip</h2>
        <div style={styles.map}>
          <p>📍 Bogotá ✈️ ➡️ 🌴 Santa Marta</p>
          <p>🏝️ Tayrona Park</p>
          <p>🏖️ El Rodadero</p>
        </div>
        <button style={styles.green} onClick={() => setScreen("drag")}>Next Game</button>
      </div>
    );
  }

  // 🧩 DRAG-LIKE GAME (simple match)
  if (screen === "drag") {
    return (
      <div style={styles.center}>
        <h2>🧩 Match the correct form</h2>
        <p>Plan → ?</p>
        <button onClick={() => setScore(score + 5)}>going to</button>
        <button onClick={() => setHearts(hearts - 1)}>will</button>

        <p>Decision now → ?</p>
        <button onClick={() => setScore(score + 5)}>will</button>
        <button onClick={() => setHearts(hearts - 1)}>going to</button>

        <br /><br />
        <button style={styles.blue} onClick={() => setScreen("win")}>Finish</button>
      </div>
    );
  }

  // WIN
  if (screen === "win") {
    return (
      <div style={styles.center}>
        <h2>🎉 You Win!</h2>
        <p>Score: {score}</p>
        <div style={{ fontSize: 60 }}>😎</div>
        <button style={styles.green} onClick={() => location.reload()}>Play Again</button>
      </div>
    );
  }

  // GAME OVER
  if (screen === "gameover") {
    return (
      <div style={styles.center}>
        <h2>💔 Game Over</h2>
        <button style={styles.red} onClick={() => location.reload()}>Retry</button>
      </div>
    );
  }
}

const styles = {
  container: { padding: 20, maxWidth: 500, margin: "auto" },
  center: { height: "100vh", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", gap: 20 },
  card: { background: "#f9f9f9", padding: 20, borderRadius: 12, textAlign: "center" },
  option: { display: "block", width: "100%", margin: 10, padding: 10, borderRadius: 8 },
  green: { background: "green", color: "white", padding: 10, borderRadius: 8 },
  blue: { background: "blue", color: "white", padding: 10, borderRadius: 8 },
  red: { background: "red", color: "white", padding: 10, borderRadius: 8 },
  top: { display: "flex", justifyContent: "space-between" },
  map: { background: "#eef", padding: 20, borderRadius: 10 }
};
