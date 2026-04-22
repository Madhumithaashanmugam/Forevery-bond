import React from "react";
import "./FinalPage.css";

import img1 from "../../assets/final1.jpeg";
import img2 from "../../assets/final2.jpeg";
import img3 from "../../assets/final3.jpeg";
import img4 from "../../assets/final4.jpeg";

export default function FinalPage() {
  return (
    <section className="final-container">

      {/* BACKGROUND GLOW BLOBS */}
      <div className="bg-blob blob1"></div>
      <div className="bg-blob blob2"></div>

      {/* FLOATING HEARTS */}
      <div className="hearts">
        <span>💖</span>
        <span>💗</span>
        <span>💞</span>
        <span>💘</span>
        <span>💓</span>
      </div>

      {/* FLOATING PHOTOS */}
      <img src={img1} alt="" className="floating-photo top-left" />
      <img src={img2} alt="" className="floating-photo top-right" />
      <img src={img3} alt="" className="floating-photo bottom-left" />
      <img src={img4} alt="" className="floating-photo bottom-right" />

      {/* MAIN CARD */}
      <div className="birthday-card">

        <div className="cake">🎂</div>

        <p className="small-heading">TODAY IS YOURS</p>

        <h1 className="birthday-title">
          Happy Birthday,<br />
          my sister.
        </h1>

        <p className="birthday-message">
          May your year be soft like morning light, full of the kind of joy
          that sneaks up on you, and held — always — by the people
          who love you most.
        </p>

        <p className="signature">
          And by me. Especially by me. 💖
        </p>

        <div className="footer-line">
          <span></span>
          <p>FOREVER</p>
          <span></span>
        </div>

      </div>

    </section>
  );
}