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
import sdg3 from "../assets/SDG3-1024x1024.png";
import sdg4 from "../assets/sdg4.jpg";
import sdg5 from "../assets/sdg5.jpg";
import sdg8 from "../assets/sdg8.jpg";
import sdg10 from "../assets/sdg17.jpg";

/* ---------------- Content ---------------- */

const featuredTeam = teamMembers.slice(0, 3);

const pillars = [
  {
    icon: faSeedling,
    title: "Self Improvement",
    text: "Building self-awareness, confidence, and daily habits that make personal growth the default.",
  },
  {
    icon: faHandshake,
    title: "Relationship Enhancement",
    text: "Strengthening communication, empathy, and meaningful connections in family, work, and community.",
  },
  {
    icon: faTrophy,
    title: "Career Success",
    text: "Equipping young people with skills, mentorship, and direction to thrive professionally.",
  },
  {
    icon: faRocket,
    title: "Financial Growth",
    text: "Teaching smart money habits, saving, and wealth-building foundations for a secure future.",
  },
];

/* SDG Array with imported images */
const sdgs = [
  { image: sdg3, title: "Good Health & Well-Being", text: "Healthy lives and well-being for everyone, at every age." },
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
            Get Impeccable is a Pan-African youth-led organization driving
            personal, social, and economic transformation through direct youth
            empowerment.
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
            Get Impeccable began in April 2023 as a YouTube channel dedicated
            to spreading messages of self-empowerment and self-love. The impact
            of this platform inspired us to grow into a youth-led movement,
            championing life skills empowerment for young Africans who aspire to
            become better versions of themselves, as well as underserved
            communities seeking greater self and economic development.
          </p>

          <p>
            Thinking globally while acting locally, Get Impeccable is evolving
            into a Pan-African initiative. We focus on young people aged 13–35,
            equipping them with tools for personal growth, career success,
            financial improvement, and relationship enhancement. By
            interconnecting youth across diverse regions, we aim to co-create
            solutions to Africa’s most pressing challenges and build a future
            where growth is the default.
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
            Everything we do is built on four pillars of growth that guide young
            people toward a fuller, more capable life.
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