import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Milestones.css";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faChildren, 
  faPersonBurst, 
  faEarthAfrica 
} from '@fortawesome/free-solid-svg-icons';

import img2023a from "../assets/motto.jpg";
import heroImage from "../assets/body1.jpg";
import img2024 from "../assets/program1.jpg";
import img2025 from "../assets/Kenya Delegates.jpg";
import img2026 from "../assets/body3.jpg";
import img2023b from "../assets/Apt mind1.jpg";
import imgFuture from "../assets/vision.jpg";

/* Journey from where we started to where we are going */
const milestones = [
  {
    year: "Apr 2023",
    title: "It Started With a Message",
    image: img2023a,
    text: "Get Impeccable Podcasts is launched spreading messages of self-empowerment, career success, relationship management and financial improvement.", future: false
  },
  {
    year: "2023",
    title: "A Movement Is Born",
    image: img2023b,
    text: "The audience becomes a community. The channel grows into a youth-led movement championing life skills empowerment for young people in Africa and beyond.",
    future: false,
  },
  {
    year: "2024",
    title: "Programs Take Off",
    image: img2024,
    text: "We launch Artistic Impact, and virtual online sessions on self growth",
    future: false,
  },
  {
    year: "2025",
    title: "Products, Podcast & Classes",
    image: img2025,
    text: "From the Periodic Maker and virtual classes — we expand how and where young people learn.",
    future: false,
  },
  {
    year: "2026",
    title: "Ensuring every young person lands their dream career",
    image: img2026,
    text: " With the Career Accelarator Academy launched, the gap between learning and earning is sure to close.",
    future: false,
  },
  {
    year: "2027+",
    title: "The Road Ahead",
    image: imgFuture,
    text: "By 2032, Get Impeccable aims to be a leading African organization in career readiness and workforce transition, influencing policies, systems, and curricula that prepare young people for meaningful careers. We envision a future where every youth, regardless of their location or background, has the skills, opportunities, and support needed to drive the socio-economic growth of Africa.",
    future: true,
  },
];

const Milestones = () => {
  const [selected, setSelected] = useState(null);

  return (
    <>
      {/* ================= HERO ================= */}
      <section
        className="about-hero"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="about-hero-overlay" aria-hidden="true" />

        <div className="about-hero-container">
          <h1 className="about-hero-title">
            Our Milestones
            <span className="about-hero-highlight">
              {" "}
              | Where we started
            </span>
          </h1>

          <p className="about-hero-description">
              Get Impeccable empowers career-seeking youth in remote African communities by bridging the gap between aspiration and opportunity through
            career exposure and workforce readiness.
          </p>

          <div className="about-hero-actions">
            <Link to="/opportunities" className="about-btn-primary">
              Join Our Community <span aria-hidden="true">→</span>
            </Link>

            <Link to="/about" className="about-btn-outline">
              Explore Our Pillars <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="about-hero-features">
            <span className="feature-item"><FontAwesomeIcon icon={faChildren} className="icons"/> Youth-led.</span>
            <span className="feature-item"><FontAwesomeIcon icon={faPersonBurst} className="icons"/> Impact driven.</span>
            <span className="feature-item"><FontAwesomeIcon icon={faEarthAfrica} className="icons"/> Africa focused.</span>
          </div>
        </div>
      </section>

      {/* ================= JOURNEY ================= */}

      <div id="ostory">
        <h2 id="ourstory">Our Story</h2>

        <span className="overline"></span>

        <p className="mission-text">
          To empower career-seeking youth in remote African communities with the skills,
           exposure, and support needed to transition from learning to earning.
        </p>
      </div>
      <section className="roadmap-section">
        <div className="roadmap-header"></div>

        <div className="roadmap">

          {/* ROAD SVG */}
          <svg
            className="road-svg"
            viewBox="0 0 1400 300"
            preserveAspectRatio="none"
          >
            <path
              d="
                M0 180
                C150 120,250 250,400 180
                S650 120,800 180
                S1050 250,1200 180
                S1350 120,1400 180
              "
            />
          </svg>

          {/* MILESTONES */}
          {milestones.map((m) => (
            <div
              className={`roadmap-step ${
                m.future ? "future-milestone" : ""
              }`}
              key={m.title}
            >
              <div className="roadmap-image">
                <img src={m.image} alt={m.title} />
              </div>

              <div className="roadmap-hill">
                <span className="roadmap-year">{m.year}</span>
              </div>

              <div className="roadmap-content">
                <h3>{m.title}</h3>
                <p>{m.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default Milestones;