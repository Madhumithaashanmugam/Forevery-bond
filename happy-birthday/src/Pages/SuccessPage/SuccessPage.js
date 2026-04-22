import React from "react";
import { useNavigate } from "react-router-dom";
import "./SuccessPage.css";

export default function SuccessPage() {
  const navigate = useNavigate();

  return (
    <section className="success-container">

      {/* floating hearts */}
      <div className="floating-hearts">
        <span>💖</span>
        <span>💗</span>
        <span>💞</span>
        <span>💘</span>
        <span>💓</span>
      </div>

      <div className="success-content fade-up">

        <div className="heart">💖</div>

        <h1 className="success-title">
          <span className="gradient-text">I knew it.</span>
        </h1>

        <p className="success-subtitle">
          Sisters. Always. Forever.
        </p>

        <button
          className="success-btn"
          onClick={() => navigate("/letter")}
        >
          Read my letter →
        </button>

      </div>
    </section>
  );
}