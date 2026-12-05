import React, { useState } from "react";
import { Link } from "react-router-dom";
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
    image: "https://images.pexels.com/photos/16850257/pexels-photo-16850257.jpeg?auto=compress&cs=tinysrgb&w=960",
    imageAlt: "A mentor guiding young learners through hands-on carpentry training",
    title: "Career Readiness",
    text: "Through the Career Accelerator Academy, participants undertake a structured journey from self-discovery and career definition to practical application, industry immersion, entrepreneurial thinking and successful workforce transition.",
  },
  {
    image: "https://images.pexels.com/photos/30879378/pexels-photo-30879378.jpeg?auto=compress&cs=tinysrgb&w=960",
    imageAlt: "African learners developing digital skills in a computer lab",
    title: "Digital Readiness",
    text: "Through the Digital Unite flagship program, we bridge the digital divide by equipping participants with essential digital skills, tools, and competencies needed to thrive, remain productive, and compete in today's technology-driven world of work.",
  },
  {
    image: "https://images.pexels.com/photos/5928293/pexels-photo-5928293.jpeg?auto=compress&cs=tinysrgb&w=960",
    imageAlt: "An African artist painting a colorful canvas in his studio",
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
           
            <a href="#pillars" className="about-btn-outline">
              Explore Our Pillars <span aria-hidden="true">→</span>
            </a>
          </div>

          
        </div>
      </section>

      {/* ================= 2. OUR STORY ================= */}
      <section className="about-story" id="our-story">
        <div className="about-section-header">

          <h2 className="about-section-title">Our Story</h2>
          <span className="about-underline" aria-hidden="true"></span>
        </div>

        <blockquote className="about-founder-quote">
          <p>
            Get Impeccable launched its first flagship program, Artistic Impacts, in July 2024.
            It was designed to empower young people pursuing careers in the arts who have limited access
            to opportunities and the platforms needed to develop. Since then, Get Impeccable has worked
            directly with young people aged 15–35 to help ensure that their dreams are not limited by
            community barriers or stigmas.
          </p>

          <p>
            In 2026, we developed our flagship Career Accelerator Academy.
            The Get Impeccable Career Accelerator Academy is a structured career-readiness program
            that equips career-seeking young people aged 15–35 in remote African communities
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
          <h2 className="about-section-title">Our Core Pillars</h2>
          
          <span className="about-underline" aria-hidden="true"></span>
          
        </div>

        <div className="about-pillars-grid">
          {pillars.map((pillar) => (
            <article className="about-pillar-card" key={pillar.title}>
              <img
                className="about-pillar-image"
                src={pillar.image}
                alt={pillar.imageAlt}
                loading="lazy"
                decoding="async"
              />
              <h3>{pillar.title}</h3>
              <p>{pillar.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ================= 4. SDGs ================= */}
      <section className="about-sdgs" id="sdgs">
        <div className="about-section-header">

          <h2 className="about-section-title">The SDGs We Work On</h2>
          <span className="about-underline" aria-hidden="true"></span>
          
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

          <h2 className="about-section-title">Meet Our Team</h2>
          <span className="about-underline" aria-hidden="true"></span>
          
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