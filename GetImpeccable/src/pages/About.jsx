import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faSeedling, 
  faHandshake, 
  faTrophy, 
  faRocket, 
  faChildren, 
  faPersonBurst, 
  faEarthAfrica 
} from '@fortawesome/free-solid-svg-icons';
import "./About.css";
import Vision from "../component/Vision";
import TeamCard from "../component/TeamCard";
import TeamModal from "../component/TeamModal";
import teamMembers from "../data/team";
import heroImage from "../assets/slide7.jpg";

// SDG Image Imports
import sdg4 from "../assets/sdg4.jpg";
import sdg5 from "../assets/sdg5.jpg";
import sdg8 from "../assets/sdg8.jpg";
import sdg10 from "../assets/sdg17.jpg";

/* ---------------- Content ---------------- */

const featuredTeam = teamMembers.slice(0, 3);

const pillars = [
  {
    icon: faSeedling,
    title: "Career Readineness",
    text: "Through the Career Accelerator Academy, participants undertake a structured journey from self-discovery and career definition to practical application, industry immersion, entrepreneurial thinking and successful workforce transition.",
  },
  {
    icon: faHandshake,
    title: "Digital Readiness",
    text: "Through the Digital Unite flagship program, we bridge the digital divide by equipping participants with essential digital skills, tools, and competencies needed to thrive, remain productive, and compete in today's technology-driven world of work",
  },
  {
    icon: faTrophy,
    title: "Creative Empowerment",
    text: "Through Artistic Impacts, we empower young creatives with the skills, exposure, and opportunities needed to grow their artistic talents, express their creativity, and build sustainable careers in the creative industry",
  }
];

/* SDG Array with imported images */
const sdgs = [
  { image: sdg4, title: "Quality Education", text: "Inclusive, equitable education and lifelong learning for all." },
  { image: sdg5, title: "Gender Equality", text: "Equal rights and opportunities for all women and girls." },
  { image: sdg8, title: "Decent Work & Economic Growth", text: "Productive, decent work and sustainable economic growth for all." },
  { image: sdg10, title: "Reduced Inequalities", text: "Reducing inequality within and among countries." },
];

/* ---------------- Page ---------------- */

const About = () => {
  const [selected, setSelected] = useState(null);

  return (
    <>
      {/* ================= 1. HERO ================= */}
      <section className="about-hero" style={{ backgroundImage: `url(${heroImage})` }}>
        <div className="about-hero-overlay" aria-hidden="true" />

        <div className="about-hero-container">
          <h1 className="about-hero-title">
            About <span className="about-hero-highlight">Get Impeccable</span>
          </h1>

          <p className="about-hero-description">
            Get Impeccable empowers career-seeking youth in remote African communities by bridging the gap between aspiration and opportunity through
            career exposure and workforce readiness.
          </p>

          <div className="about-hero-actions">
            <Link to="/opportunities" className="about-btn-primary">
              Join Our Community <span aria-hidden="true">→</span>
            </Link>
            <a href="#pillars" className="about-btn-outline">
              Explore Our Pillars <span aria-hidden="true">→</span>
            </a>
          </div>

          <div className="about-hero-features">
            <span className="feature-item"><FontAwesomeIcon icon={faChildren} className="icons"/> Youth-led.</span>
            <span className="feature-item"><FontAwesomeIcon icon={faPersonBurst} className="icons"/> Impact driven.</span>
            <span className="feature-item"><FontAwesomeIcon icon={faEarthAfrica} className="icons"/> Africa focused.</span>
          </div>
        </div>
      </section>

      {/* ================= 2. OUR STORY ================= */}
      <section className="about-story" id="our-story">
        <div className="about-section-header">
          <span className="about-eyebrow">Who we are</span>
          <h2 className="about-section-title">Our Story</h2>
          <span className="about-underline" aria-hidden="true"></span>
        </div>

        <blockquote className="about-founder-quote">
          <p>
            Get Impeccable began its first ever flagship progam: Artistic Impacts in July of 2024,
             designed to empower art-career seeking young people who have limited access to opportunities and platform needed to evolve.
             Since then, Get Impeccable has worked directly with young people ages 15 - 35 in the most dedicated way possible to ensure that their
             dreams are not killed by their community/ backgroung limitiations and stigmas.
          </p>

          <p>
            As of 2026, we developed our key ready to empower program: Career Accelerator Academy. 
            The Get Impeccable Career Accelerator Academy is a structured career-readiness program 
            that equips career-seeking youths aged 15 – 35 years in remote African communities 
            with the professional exposure needed to successfully transition into lifelong career growth opportunities.
  
          </p>

          <footer className="about-founder-signature">
            — The Founders, Get Impeccable
          </footer>
        </blockquote>
      </section>

      {/* ================= 3. CORE PILLARS ================= */}
      <section className="about-pillars" id="pillars">
        <div className="about-section-header">
          <span className="about-eyebrow">What drives us</span>
          <h2 className="about-section-title">Our Core Pillars</h2>
          <span className="about-underline" aria-hidden="true"></span>
          <p className="about-section-text">
            Everything we do is built on three pillars of growth that guide young
            people toward their desired career.
          </p>
        </div>

        <div className="about-pillars-grid">
          {pillars.map((pillar) => (
            <article className="about-pillar-card" key={pillar.title}>
              <span className="about-pillar-icon" aria-hidden="true">
                <FontAwesomeIcon icon={pillar.icon} />
              </span>
              <h3>{pillar.title}</h3>
              <p>{pillar.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ================= 4. SDGs ================= */}
      <section className="about-sdgs" id="sdgs">
        <div className="about-section-header">
          <span className="about-eyebrow">Global goals</span>
          <h2 className="about-section-title">The SDGs We Work On</h2>
          <span className="about-underline" aria-hidden="true"></span>
          <p className="about-section-text">
            Our programs directly contribute to these United Nations Sustainable
            Development Goals.
          </p>
        </div>

        <div className="about-sdgs-grid">
          {sdgs.map((sdg, index) => (
            <article className="about-sdg-card" key={index}>
              <div className="about-sdg-img-wrapper">
                <img src={sdg.image} alt={sdg.title} className="about-sdg-img" />
              </div>
              <h3>{sdg.title}</h3>
              <p>{sdg.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ================= 5. VISION / MISSION / MOTTO ================= */}
      <Vision />

      {/* ================= 6. MEET OUR TEAM ================= */}
      <section className="about-team" id="team">
        <div className="about-section-header">
          <span className="about-eyebrow">Meet the people</span>
          <h2 className="about-section-title">Meet Our Team</h2>
          <span className="about-underline" aria-hidden="true"></span>
          <p className="about-section-text">
            Tap a photo to read a short story about each team member, or connect
            directly on LinkedIn.
          </p>
        </div>

        <div className="team-grid">
          {featuredTeam.map((member) => (
            <TeamCard key={member.name} member={member} onSelect={setSelected} />
          ))}
        </div>

        <div className="about-team-cta">
          <Link to="/team">
            Get to know all the team members <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      {/* ================= TEAM MEMBER MODAL ================= */}
      {selected && <TeamModal member={selected} onClose={() => setSelected(null)} />}
    </>
  );
};

export default About;