import React, { useState } from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSeedling, faEnvelope, faGlobe, faHandshake,faLocationDot, faSquareCheck, faDiamond, faCartShopping, faMicrophone, faBrain, faArrowDown, faShopLock, faXmark, faStar, faGraduationCap, faCampground, faMicrochip, faRocket, faBook, faComment, faFaceGrinStars, faDiagramSuccessor, faBell } from '@fortawesome/free-solid-svg-icons'; // or whichever icon you're using
import "./Opportunities.css";
import heroImage from "../assets/Kenya Delegates.jpg";
import submitForm from "../utils/api";
import {
  IconMic,
  IconHandshake,
  IconBook,
  IconSpeech,
  IconPin,
  IconCap,
  IconDiamond,
  IconRocket,
  IconBell,
  IconGlobe,
} from "../component/Icons";

const openings = [
  {
    icon: faMicrophone,
    title: "Become a Delegate",
    location: "Kenya · Cameroon",
    type: "Apply",
    tag: "Open now",
    to: "/delegate",
    text: "Represent Get Impeccable at events and grow your leadership.",
  },
  {
    icon: faHandshake,
    title: "Ghana Launch Partners",
    location: "Ghana",
    type: "Apply",
    tag: "Hot",
    to: "/partner",
    text: "We are coming to Ghana — partner with us to co-create the launch.",
  },
  {
    icon: faBook,
    title: "Class Facilitators",
    location: "Remote / Online",
    type: "Apply",
    tag: "Open now",
    to: "/contact",
    text: "Facilitate AI, entrepreneurship, or communication classes for youth.",
  },
  {
    icon: faComment,
    title: "Campaign Volunteers",
    location: "Pan-African",
    type: "Apply",
    tag: "Rolling",
    to: "/contact",
    text: "Join the Annual Menstrual Health Campaign and other drives.",
  },
];

const upcoming = [
  {
    icon: faFaceGrinStars,
    badge: "Coming to",
    title: "Ghana",
    text: "Launching delegates, partners, and programs in Ghana — the start of our West African expansion.",
    when: "This year",
  },
  {
    icon: faDiagramSuccessor,
    badge: "Next cohort",
    title: "Entrepreneurial Minds",
    text: "Applications open soon for the next entrepreneur cohort across three countries.",
    when: "Soon",
  },
  {
    icon: faMicrophone,
    badge: "New season",
    title: "SemaTu Show",
    text: "A brand new episode season drops soon — subscribe so you don't miss it.",
    when: "Soon",
  },
];

const Opportunities = () => {
  const [status, setStatus] = useState("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleNotify = async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));
    data.interest = data.interest || "Ghana launch";
    const res = await submitForm("opportunity", data);
    if (res.ok) {
      setStatus("ok");
      e.target.reset();
    } else {
      setStatus("error");
      setErrorMsg(res.data.error || "Could not sign you up right now.");
    }
  };

  return (
    <>
      {/* ================= 1. HERO ================= */}
      <section className="about-hero" style={{ backgroundImage: `url(${heroImage})` }}>
        <div className="about-hero-overlay" aria-hidden="true" />
        <div className="about-hero-container">
          <h1 className="about-hero-title">
            <span className="about-hero-highlight">Opportunities</span> to Grow
          </h1>
          <p className="about-hero-description">
            Join a delegation, volunteer for a campaign, or be first in line for
            our newest programs — including our exciting launch in Ghana.
          </p>
          <div className="about-hero-actions">
            <a href="#openings" className="about-btn-primary">See Openings <span aria-hidden="true">→</span></a>
            <a href="#notify" className="about-btn-outline">Notify Me <span aria-hidden="true">→</span></a>
          </div>
          <div className="about-hero-features">
            <span><FontAwesomeIcon icon={faDiamond}  className="icons"/> Openings now</span>
            <span><FontAwesomeIcon icon={faRocket}  className="icons"/> Incoming programs</span>
            <span><FontAwesomeIcon icon={faFaceGrinStars}  className="icons"/> Ghana launch</span>
          </div>
        </div>
      </section>

      {/* ================= 2. CURRENT OPENINGS ================= */}
      <section className="op-section op-section-white" id="openings">
        <div className="gi-header">
          <span className="gi-eyebrow">Apply today</span>
          <h2 className="gi-title">Current Opportunities</h2>
          <span className="gi-underline" aria-hidden="true"></span>
          <p className="gi-subtext">
            Roles and programs that are open right now.
          </p>
        </div>
        <div className="op-openings-grid">
          {openings.map((o) => (
            <article className="op-opening-card" key={o.title}>
              <span className="op-tag">{o.tag}</span>
              <span className="op-card-icon" aria-hidden="true"><FontAwesomeIcon icon={o.icon} /></span>
              <h3>{o.title}</h3>
              <p>{o.text}</p>
              <div className="op-meta"><FontAwesomeIcon icon={faLocationDot}  className="icons"/>  {o.location}</div>
              <a href={o.to} className="op-link">Apply Now <span aria-hidden="true">→</span></a>
            </article>
          ))}
        </div>
      </section>

      {/* ================= 3. INCOMING PROGRAMS (EXCITING) ================= */}
      <section className="op-section op-section-dark" id="upcoming">
        <div className="gi-header">
          <span className="gi-eyebrow op-eyebrow-light">Something exciting is coming</span>
          <h2 className="gi-title gi-title-on-dark">Incoming Programs</h2>
          <span className="gi-underline" aria-hidden="true"></span>
          <p className="gi-subtext gi-subtext-on-dark">
            Be the first to know — big things are on the way.
          </p>
        </div>
        <div className="op-upcoming-grid">
          {upcoming.map((u) => (
            <article className="op-upcoming-card" key={u.title}>
              <span className="op-upcoming-badge">{u.badge} {u.when}</span>
              <div className="op-upcoming-row">
                <span className="op-upcoming-emoji" aria-hidden="true"><FontAwesomeIcon icon={u.icon} /></span>
                <div>
                  <h3>{u.title}</h3>
                  <p>{u.text}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ================= 4. NOTIFY ME ================= */}
      <section className="op-section op-section-gold" id="notify">
        <div className="gi-header">
          <span className="gi-eyebrow">Don't miss out</span>
          <h2 className="gi-title">Get Notified</h2>
          <span className="gi-underline" aria-hidden="true"></span>
          <p className="gi-subtext">
            Leave your details and we will ping you when new opportunities open.
          </p>
        </div>
        <div className="op-notify-wrap">
          {status === "ok" ? (
            <div className="op-success" role="status">
              <span aria-hidden="true"><FontAwesomeIcon icon={faBell}  className="icons"/> </span>
              <h3>You are on the list!</h3>
              <p>We will notify you as soon as the next opportunity opens.</p>
              <button type="button" className="op-btn" onClick={() => setStatus("idle")}>Add Another Email</button>
            </div>
          ) : (
            <form className="op-notify" onSubmit={handleNotify}>
              <div className="op-notify-row">
                <div className="op-form-group">
                  <label htmlFor="name">Full Name</label>
                  <input id="name" name="name" type="text" placeholder="Your full name" />
                </div>
                <div className="op-form-group">
                  <label htmlFor="email">Email Address <FontAwesomeIcon icon={faStar}  className="icons"/> </label>
                  <input id="email" name="email" type="email" required placeholder="you@example.com" />
                </div>
              </div>
              <div className="op-form-group">
                <label htmlFor="interest">What excites you the most? (optional)</label>
                <input id="interest" name="interest" type="text" placeholder="e.g. Ghana launch, delegations, classes..." />
              </div>
              {status === "error" && (
                <p className="op-form-error" role="alert">
                  <FontAwesomeIcon icon={faXmark}  className="icons"/>  {errorMsg} <a href="mailto:getimpeccable.organize@gmail.com">Email us instead</a>.
                </p>
              )}
              <button type="submit" className="op-btn op-btn-full">Notify Me</button>
            </form>
          )}
        </div>
      </section>
    </>
  );
};

export default Opportunities;