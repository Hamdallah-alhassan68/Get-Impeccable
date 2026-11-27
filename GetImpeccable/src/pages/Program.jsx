import React from "react";
import { Link } from "react-router-dom";
import "./Program.css";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSeedling, faEnvelope, faGlobe, faHandshake,faLocationDot, faSquareCheck, faDiamond, faCartShopping, faMicrophone, faBrain, faArrowDown, faShopLock, faXmark, faStar, faGraduationCap, faCampground, faMicrochip, faRocket, faBook, faComment, faFaceGrinStars, faDiagramSuccessor, faBell, faTrophy, faUserGraduate } from '@fortawesome/free-solid-svg-icons'; // or whichever icon you're using

import {
  IconCap,
  IconSpeech,
  IconHandshake,
  IconClock,
} from "../component/Icons";

import heroImage from "../assets/slide1.jpg";
import imgAptMind from "../assets/Apt mind1.jpg";
import imgEntMinds from "../assets/body2.jpg";
import imgAi from "../assets/program1.jpg";
import imgCareer from "../assets/Kenya Delegates.jpg";
import imgFinance from "../assets/body3.jpg";
import imgResearch from "../assets/motto.jpg";
import imgMenstrual from "../assets/sdg5.jpg";
import imgHabits from "../assets/slide7.jpg";
import imgArt from "../assets/slide2.jpg";
import imgUbumani from "../assets/slide3.jpg";
import imgPointZero from "../assets/slide4.jpg";
import imgExchange from "../assets/slide5.jpg";

const trainings = [
  {
    tag: "Training",
    title: "Apt Mind",
    text: "Confidence, communication, and life skills workshops that help young people think clearly and speak boldly.",
    duration: "4-6 weeks",
    mode: "Live sessions",
    image: imgAptMind,
  },
  {
    tag: "Training",
    title: "Entrepreneurial Minds",
    text: "Move from idea to venture — business models, branding, pitching, and mentorship for young founders.",
    duration: "8 weeks",
    mode: "Hybrid",
    image: imgEntMinds,
  },
  {
    tag: "Training",
    title: "AI Fundamentals",
    text: "Pick up real-world AI and digital skills — prompt engineering, responsible use, and everyday productivity.",
    duration: "6 weeks",
    mode: "Online",
    image: imgAi,
  },
  {
    tag: "Training",
    title: "Career Accelerator Academy",
    text: "areer readiness and workforce transition program that guides participants rom self-discovery and career exploration to practical experience, mentorship, and career action planning.",
    duration: " 10 weeks",
    mode: "Coaching",
    image: imgCareer,
  },
  {
    tag: "Training",
    title: "Financial Literacy",
    text: "Budgeting, saving, and smart money habits that set young people up for financial freedom.",
    duration: "3 weeks",
    mode: "Online",
    image: imgFinance,
  },
  {
    tag: "Training",
    title: "Effective Research Guidance",
    text: "Hands-on mentoring in research methods, referencing, and academic writing for students and innovators.",
    duration: "4 weeks",
    mode: "online",
    image: imgResearch,
  },
];

const campaigns = [
  {
    tag: "Campaign",
    title: "Annual Menstrual Health Campaign",
    text: "Dignity, education, and access for every girl — breaking taboos and providing menstrual health support.",
    duration: "Annual",
    mode: "Pan-African",
    image: imgMenstrual,
  },
  {
    tag: "Campaign",
    title: "21 Days Habit Formation",
    text: "A guided 21-day challenge that builds the daily habits which make growth the default.",
    duration: "21 days",
    mode: "Challenge",
    image: imgHabits,
  },
  {
    tag: "Training",
    title: "Artistic Impact",
    text: "Through Artistic Impacts, we empower young creatives with the skills, exposure, and opportunities needed to grow their artistic talents, express their creativity, and build sustainable careers in the creative industry.",
    duration: "6 weeks",
    mode: "Creative",
    image: imgArt,
  },
  {
    tag: "Campaign",
    title: "Point Zero",
    text: "Bold re-starts and mindset resets — supporting young people to begin again with purpose Key element: digital declutter.",
    duration: "Ongoing",
    mode: "Workshops",
    image: imgPointZero,
  },
  {
    tag: "Campaign",
    title: "Peer Exchange & Delegations",
    text: "Youth exchange, continental dialogues, and leadership delegations that connect young Africans.",
    duration: "Year-round",
    mode: "Pan-African",
    image: imgExchange,
  },
];

const Program = () => {
  return (
    <>
      {/* ================= 1. HERO ================= */}
      <section className="about-hero" style={{ backgroundImage: `url(${heroImage})` }}>
        <div className="about-hero-overlay" aria-hidden="true" />
        <div className="about-hero-container">
          <h1 className="about-hero-title">
            Our <span className="about-hero-highlight">Programs</span>
          </h1>
          <p className="about-hero-description">
            From hands-on trainings to continent-wide campaigns, our programs
            turn potential into impact — one young African at a time.
          </p>
          <div className="about-hero-actions">
            <a href="#training" className="about-btn-primary">Explore Trainings <span aria-hidden="true">→</span></a>
            <a href="#campaigns" className="about-btn-outline">See Our Campaigns <span aria-hidden="true">→</span></a>
          </div>
          <div className="about-hero-features">
            <span><FontAwesomeIcon icon={faUserGraduate}  className="icons"/> Trainings</span>
            <span><FontAwesomeIcon icon={faMicrophone}  className="icons"/> Campaigns</span>
            <span><FontAwesomeIcon icon={faHandshake}  className="icons"/> Mentorship</span>
          </div>
        </div>
      </section>

      {/* ================= 2. TRAININGS & CLASSES ================= */}
      <section className="wd-section wd-section-light" id="training">
        <div className="gi-header">
          <span className="gi-eyebrow">Skill up</span>
          <h2 className="gi-title">Training & Classes</h2>
          <span className="gi-underline" aria-hidden="true"></span>
          <p className="gi-subtext">
            Practical trainings that build the skills young Africans need to
            grow, earn, and lead.
          </p>
        </div>
        <div className="wd-grid">
          {trainings.map((t) => (
            <article className="wd-card" key={t.title}>
              <div className="wd-card-img">
                <img src={t.image} alt={t.title} loading="lazy" />
                <span className="wd-card-tag">{t.tag}</span>
              </div>
              <div className="wd-card-body">
                <h3>{t.title}</h3>
                <p>{t.text}</p>
                <div className="wd-card-meta">
                  <span><IconClock /> {t.duration}</span>
                  <span>{t.mode}</span>
                </div>
                <Link to="/classes" className="wd-card-link">Join a Cohort <span aria-hidden="true">→</span></Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ================= 3. CAMPAIGNS ================= */}
      <section className="wd-section wd-section-gold" id="campaigns">
        <div className="gi-header">
          <span className="gi-eyebrow">Move the community</span>
          <h2 className="gi-title">Campaigns</h2>
          <span className="gi-underline" aria-hidden="true"></span>
          <p className="gi-subtext">
            Movement-building campaigns that raise awareness, change behavior,
            and put young voices at the center.
          </p>
        </div>
        <div className="wd-grid">
          {campaigns.map((c) => (
            <article className="wd-card" key={c.title}>
              <div className="wd-card-img">
                <img src={c.image} alt={c.title} loading="lazy" />
                <span className="wd-card-tag">{c.tag}</span>
              </div>
              <div className="wd-card-body">
                <h3>{c.title}</h3>
                <p>{c.text}</p>
                <div className="wd-card-meta">
                  <span><IconClock /> {c.duration}</span>
                  <span>{c.mode}</span>
                </div>
                <Link to="/opportunities" className="wd-card-link">Take Part <span aria-hidden="true">→</span></Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ================= 4. CLOSING CTA ================= */}
      <section className="wd-cta-band">
        <div className="wd-cta-inner">
          <h2>Ready to grow with us?</h2>
          <p>
            Join a program, take part in a campaign, or get involved in your
            community today.
          </p>
          <Link to="/opportunities" className="gi-btn-primary gi-btn-full">
            Get Involved <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </>
  );
};

export default Program;