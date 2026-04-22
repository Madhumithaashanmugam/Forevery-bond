import React from "react";
import { useNavigate } from "react-router-dom";
import "./JourneyPage.css";

export default function JourneyPage() {
  const navigate = useNavigate();

  return (
    <section className="journey-container">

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

        <h1 className="main-title">💖 To My Beautiful Sister 💖</h1>

        <div className="letter-text">
          <p>
            23 years ago, a princess was born… 👑  
            And on that day, a woman became a mother, and a man became a father for the very first time. 💕
          </p>

          <p>
            They didn’t just give birth to a child…  
            They raised a heart so kind, so strong, and so full of love. 💗
          </p>

          <p>
            In their care, she learned what love truly means…  
            In their presence, she grew with warmth, values, and strength. 🌸
          </p>

          <p>
            Every smile she carries, every kindness she shows…  
            is a reflection of the beautiful souls who raised her. 💞
          </p>

          <p>
            She grew up surrounded by love, care, and protection…  
            And one day, she stepped into a completely unknown city. ✨
          </p>

          <p>
            But even there, she didn’t just live — she created a family again. 🏡💖
          </p>

          <p>
            That same princess gave me something I never expected…  
            A bond so pure, that it turned me into an “Akka”… 💕  
            And in that moment, a sister was born. 💓
          </p>

          <p>
            I don’t know where life will take us…  
            I don’t know how long we’ll stay in the same place… 🌙
          </p>

          <p className="highlight">
            But I promise you this —  
            The love her parents gave her… she passed it on to me. 💖  
            And my heart has already accepted you as my own chelli. ❤️
          </p>
        </div>
      </div>

      {/* TIMELINE */}
      <div className="timeline-section">

        <h2 className="timeline-heading">💫 A little timeline</h2>
        <h3 className="timeline-subheading">The story of us 💕</h3>

        <div className="timeline">

          {[
            ["✨ Started as PG mates", "Two strangers sharing a space…"],
            ["💗 Became roommates", "From sharing rooms to sharing laughs 💕"],
            ["💞 Turned into sisters", "A bond stronger than blood ❤️"],
            ["🏡 Became my home", "My comfort, my safe place 💖"],
            ["💫 Forever", "No matter what… forever 💕"],
          ].map((item, i) => (
            <div
              key={i}
              className="timeline-item reveal"
              style={{ animationDelay: `${i * 0.2}s` }}
            >
              <div className="dot"></div>
              <div className="content">
                <h4>{item[0]}</h4>
                <p>{item[1]}</p>
              </div>
            </div>
          ))}

        </div>
      </div>

      {/* BUTTON */}
      <div className="final-btn-container">
        <button
          className="final-btn"
          onClick={() => navigate("/final")}
        >
          Final Surprise →
        </button>
      </div>

    </section>
  );
}