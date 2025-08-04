// src/pages/About.jsx
import React from "react";
import "./About.css";

// Import images
import founderImg from "../assets/founder.webp.png";
import img1 from "../assets/story1.webp"; // replace with your actual file names
import img2 from "../assets/story_2.webp";
import img3 from "../assets/story3.webp";
import img4 from "../assets/story4.webp";
import journeyBg from "../assets/blur_image.webp"; // use a blur background image

function About() {
  return (
    <div className="about-page">
      {/* =================== HERO SECTION =================== */}
      <section className="about-hero">
        <h1>
          About <span>LuxuryStay</span>
        </h1>
        <p>
          Where Elegance Meets Comfort. Experience world-class hospitality with a
          touch of warmth.
        </p>
      </section>

      {/* =================== OUR STORY =================== */}
      <section className="about-section about-story fade-in">
        <div className="about-story-content">
          <div className="about-story-text">
            <h2>Our Story</h2>
            <p>
              LuxuryStay was founded with a vision: to redefine luxury hospitality.
              Starting in 2015 with a cozy 20-room property, we set out to create
              an experience that blends world-class architecture with personalized care.
              Over the years, we’ve grown into a global destination for guests
              who value elegance, comfort, and unforgettable moments.
            </p>
          </div>

          {/* 2x2 Grid of Images */}
          <div className="about-story-gallery">
            <img src={img1} alt="Story 1" />
            <img src={img2} alt="Story 2" />
            <img src={img3} alt="Story 3" />
            <img src={img4} alt="Story 4" />
          </div>
        </div>
      </section>

      {/* =================== OUR JOURNEY =================== */}
      <section
        className="about-section about-journey fade-in"
        style={{ backgroundImage: `url(${journeyBg})` }}
      >
        <h2>Our Journey</h2>
        <p>
          Since 2015, LuxuryStay has transformed from a single boutique property
          into a global brand. Over the years, we have focused on creating
          exceptional guest experiences, expanding to new destinations, and
          setting new standards of luxury and comfort. Our journey is one of
          passion, innovation, and an unwavering commitment to excellence in
          hospitality.
        </p>
      </section>

      {/* =================== FOUNDER MESSAGE =================== */}
      <section className="about-section about-message fade-in">
        <h2>A Message from Our Founder</h2>
        <div className="founder-container">
          <img src={founderImg} alt="Founder" className="founder-photo" />
          <div className="founder-text">
            <blockquote>
              “At LuxuryStay, we don’t just host guests — we craft unforgettable
              experiences. Every guest becomes part of our family. Thank you for
              being a part of our story.”
            </blockquote>

            <blockquote>
              “LuxuryStay is more than a hotel – it’s where comfort meets care,
              and every stay becomes a memory.”
            </blockquote>

            <p className="founder-name">— Anit Das, Founder & CEO</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;
