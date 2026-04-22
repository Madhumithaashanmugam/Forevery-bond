import React from "react";
import { useNavigate } from "react-router-dom";
import "./LetterPage.css";

/* IMAGES */
import img1 from "../../assets/1.jpeg";
import img2 from "../../assets/2.jpeg";
import img3 from "../../assets/3.jpeg";
import img4 from "../../assets/4.jpeg";
import img5 from "../../assets/5.jpeg";
import img6 from "../../assets/6.jpeg";
import img7 from "../../assets/7.jpeg";
import img8 from "../../assets/8.jpeg";
import img9 from "../../assets/9.jpeg";
import img10 from "../../assets/10.jpeg";
import img11 from "../../assets/11.jpeg";
import img12 from "../../assets/12.jpeg";

const photos = [
  { src: img1, caption: "the laugh I'd recognize anywhere", tilt: -2.5 },
  { src: img2, caption: "the kiss to remember", tilt: 1.5 },
  { src: img3, caption: "crazy movements", tilt: -1 },
  { src: img4, caption: "summer light", tilt: 2 },
  { src: img5, caption: "being loved", tilt: -2 },
  { src: img6, caption: "the first outing", tilt: 1 },
  { src: img7, caption: "first festival", tilt: -1.5 },
  { src: img8, caption: "midnight whispers", tilt: 2.5 },
  { src: img9, caption: "favorite photo I captured", tilt: -1 },
  { src: img10, caption: "with saree", tilt: 1.8 },
  { src: img11, caption: "the mirror selfie", tilt: -2.2 },
  { src: img12, caption: "my one shirt always fits you", tilt: 1.2 },
];

export default function LetterPage() {
  const navigate = useNavigate();

  return (
    <section className="letter-container">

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

      {/* LETTER */}
      <div className="letter-card fade-in">
        <p className="letter-top">A LETTER FOR YOU</p>

        <h1 className="letter-title shimmer">
          To the half of my heart
        </h1>

        <div className="letter-content">
          <p>
            You came into my life in the most unexpected way… first as a PG mate,
            then a roommate, and slowly, without even realizing it, you became my sister.
            Not by blood, but by heart — and that makes it even more special.
          </p>

          <p>
            You are not just someone I live with, you are someone I feel safe with,
            someone who understands me, supports me, and stands by me like family.
          </p>

          <p>
            In this huge world, finding a person like you is rare… and I’m really lucky
            that I found not just a friend, but a sister in you.
          </p>

          <p className="highlight">
            You are mine — my own sister, in my own way ❤️
          </p>
        </div>
      </div>

      {/* GALLERY */}
      <div className="gallery-section">
        <h2 className="gallery-title">Our little museum</h2>
        <p className="gallery-subtitle">A frame for every memory.</p>

        <div className="gallery-grid">
          {photos.map((p, i) => (
            <div
              key={i}
              className="photo-card"
              style={{
                transform: `rotate(${p.tilt}deg)`,
                animationDelay: `${i * 0.1}s`,
              }}
            >
              <div className="photo-inner">
                <img src={p.src} alt="" />
                <div className="overlay"></div>
              </div>
              <p className="caption">{p.caption}</p>
            </div>
          ))}
        </div>
      </div>

      {/* NEXT BUTTON */}
      <div className="next-section">
        <button
          className="next-btn"
          onClick={() => navigate("/journey")}
        >
          Next: our journey →
        </button>
      </div>

    </section>
  );
}