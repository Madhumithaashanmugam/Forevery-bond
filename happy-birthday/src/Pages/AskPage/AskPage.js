import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "./AskPage.css";

const teases = [
  "Are you sure? 🥺",
  "Think again, sissy...",
  "Don't break my heart 💔",
  "Not even a little? 🌸",
  "You can't escape me 😜",
  "I'll cry forever 😭",
  "Pleaseee?",
  "Last chance!",
];

export default function AskPage() {
  const [tease, setTease] = useState(0);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const wrapRef = useRef(null);
  const navigate = useNavigate();

  const dodge = () => {
    setTease((t) => (t + 1) % teases.length);

    const w = wrapRef.current?.getBoundingClientRect();
    if (!w) return;

    const x = (Math.random() - 0.5) * Math.min(w.width * 0.9, 400);
    const y = (Math.random() - 0.5) * 200 - 50;

    setPos({ x, y });
  };

  return (
    <section className="container">

      {/* BACKGROUND BLOBS */}
      <div className="blob blob1"></div>
      <div className="blob blob2"></div>

      {/* FLOATING HEARTS */}
      <div className="hearts">
        <span>💖</span>
        <span>💗</span>
        <span>💞</span>
        <span>💘</span>
        <span>💓</span>
      </div>

      <div ref={wrapRef} className="card fade-in">

        <p className="top-text">A LITTLE QUESTION</p>

        <h1 className="main-text shimmer">
          Do you want to be my{" "}
          <span className="gradient italic">sister</span>{" "}
          <span className="gradient-light italic">forever?</span>
        </h1>

        <div className="tease-box">
          <p key={tease} className="fade-up tease">
            {teases[tease]}
          </p>
        </div>

        <div className="button-row">
          <button
            onClick={() => navigate("/success")}
            className="yes-btn"
          >
            Yes 💕
          </button>

          <button
            onMouseEnter={dodge}
            onClick={dodge}
            onTouchStart={dodge}
            style={{
              transform: `translate(${pos.x}px, ${pos.y}px)`,
            }}
            className="no-btn"
          >
            No
          </button>
        </div>

        <p className="bottom-text">
          (the no button is a little shy)
        </p>
      </div>
    </section>
  );
}