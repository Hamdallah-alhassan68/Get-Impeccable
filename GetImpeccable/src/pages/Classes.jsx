import React from "react";
import "./Classes.css";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSeedling, faEnvelope, faGlobe, faHandshake,faLocationDot, faSquareCheck, faDiamond, faCartShopping, faMicrophone, faBrain, faArrowDown, faShopLock, faXmark, faStar, faGraduationCap, faCampground, faMicrochip, faRocket, faBook, faComment, faFaceGrinStars, faDiagramSuccessor, faBell, faChildren, faCertificate, faBalanceScaleLeft } from '@fortawesome/free-solid-svg-icons'; // or whichever icon you're using
import heroImage from "../assets/program1.jpg";
import aptMindImg from "../assets/Apt mind1.jpg";
import { IconUsers, IconCart, IconCap, IconClock } from "../component/Icons";

const classes = [
  {
    title: "AI Fundamentals",
    tag: "Tech",
    duration: "6 weeks",
    mode: "Online",
    summary:
      "A beginner-friendly foundation in artificial intelligence — prompt engineering, real-world AI tools, and responsible use you can apply today.",
    image:
      "https://images.rawpixel.com/image_1300/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIyLTA1L2ZsMjE5NzYzOTk2MjMtaW1hZ2UuanBn.jpg",
  },
  {
    title: "Apt Mind: Confidence & Communication",
    tag: "Career Readiness",
    duration: "4 weeks",
    mode: "Live Sessions",
    summary:
      "Master public speaking, self-awareness, and the communication skills great leaders are made of.",
    image: aptMindImg,
  },
  {
    title: "Entrepreneurial Minds",
    tag: "Career Readiness",
    duration: " 8 weeks ",
    mode: "Virtual",
    summary:
      "Turn ideas into ventures — idea validation, business models, branding, and pitching for young founders.Using our Myney platfrom to build a sustainable venture",
    image:
      "https://live.staticflickr.com/1828/43398651242_710c326e83_b.jpg",
  },
    {
    title: "Smart Money: Financial Growth",
    tag: "Career Readiness",
    duration: "3 weeks",
    mode: "Online",
    summary:
      "Learn saving, budgeting, and wealth-building habits that set you up for financial freedom.",
    image:
      "https://live.staticflickr.com/6030/5929558175_51afe31493_b.jpg",
  },
  {
    title: "21 Days Habit Formation",
    tag: "Career readiness",
    duration: "21 days",
    mode: "Guided Challenge",
    summary:
      "A guided 21-day challenge to build the daily habits that make growth the default in your life.",
    image:
      "https://live.staticflickr.com/2782/4504754827_f11071c85e_b.jpg",
  },
];

const reserveLink = (title) =>
  `mailto:getimpeccable.organize@gmail.com?subject=${encodeURIComponent(`Reserve a spot: ${title}`)}`;

const Classes = () => {
  return (
    <>
      {/* ================= 1. HERO ================= */}
      <section className="about-hero" style={{ backgroundImage: `url(${heroImage})` }}>
        <div className="about-hero-overlay" aria-hidden="true" />
        <div className="about-hero-container">
          <h1 className="about-hero-title">
            Take a <span className="about-hero-highlight">Class</span>
          </h1>
          <p className="about-hero-description">
            Practical, affordable classes designed to help young Africans build
            the skills that matter — from AI and entrepreneurship to creativity
            and confident communication.
          </p>
          <div className="about-hero-actions">
            <a href="#classes" className="about-btn-primary">Browse Classes <span aria-hidden="true">→</span></a>
            <a href="mailto:getimpeccable.organize@gmail.com?subject=Interested%20in%20a%20class" className="about-btn-outline">Reserve a Spot <span aria-hidden="true">→</span></a>
          </div>
          <div className="about-hero-features">
            <span><FontAwesomeIcon icon={faChildren} className="icons"/> Youth-focused</span>
            <span><FontAwesomeIcon icon={faBalanceScaleLeft} className="icons"/> Affordable</span>
            <span><FontAwesomeIcon icon={faCertificate} className="icons"/> Certified</span>
          </div>
        </div>
      </section>

      {/* ================= 2. CLASSES GRID ================= */}
      <section className="gi-section gi-section-light" id="classes">
        <div className="gi-header">
          <span className="gi-eyebrow">Learn something new</span>
          <h2 className="gi-title">Our Classes</h2>
          <span className="gi-underline" aria-hidden="true"></span>
          <p className="gi-subtext">
            Our reach is global. Take a class today to strengthen your career readiness. Your career success begins
            when you intentionally pursue growth. Learn, explore, demonstrate your abilities, and become more
            prepared for the future. We certify only individuals who fully complete the course and required projects.
          </p>
        </div>
        <div className="cls-grid">
          {classes.map((c) => (
            <article className="cls-card" key={c.title}>
              <div className="cls-card-img">
                <img src={c.image} alt={c.title} loading="lazy" />
                <span className="cls-card-tag">{c.tag}</span>
              </div>
              <div className="cls-card-body">
                <h3>{c.title}</h3>
                <p>{c.summary}</p>
                <div className="cls-card-meta">
                  <span><IconClock /> {c.duration}</span>
                  <span>{c.mode}</span>
                </div>
                <a href={reserveLink(c.title)} className="cls-card-link">
                  Reserve a Spot <span aria-hidden="true">→</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ================= 3. CLOSING CTA ================= */}
      <section className="gi-apply-band">
        <div className="gi-apply-inner">
          <h2>Ready to grow?</h2>
          <p>
            Classes are capped to keep groups small. Reserve your spot today and
            make growth the default.
          </p>
          <a href="#classes" className="gi-btn-primary gi-btn-full">
            Browse All Classes <span aria-hidden="true">→</span>
          </a>
        </div>
      </section>
    </>
  );
};

export default Classes;