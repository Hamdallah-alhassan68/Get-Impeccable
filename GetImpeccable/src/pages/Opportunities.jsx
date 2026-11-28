import React, { useState } from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLocationDot, faXmark, faBell } from "@fortawesome/free-solid-svg-icons";
import "./Opportunities.css";
import heroImage from "../assets/Kenya Delegates.jpg";
import imgDelegate from "../assets/slide1.jpg";
import ghanaFlag from "../assets/ghana-flag.svg";
import imgFacilitator from "../assets/body1.jpg";
import imgCampaign from "../assets/sdg5.jpg";
import imgEntrepreneurship from "../assets/body2.jpg";
import imgPodcast from "../assets/slide2.jpg";
import submitForm from "../utils/api";

const openings = [
  {
    image: imgDelegate,
    title: "Become a Delegate",
    location: "Kenya · Cameroon",
    type: "Apply",
    tag: "Open now",
    to: "/delegate",
    text: "Represent Get Impeccable at events and grow your leadership.",
  },
  {
    image: ghanaFlag,
    title: "Ghana Launch Partners",
    location: "Ghana",
    type: "Apply",
    tag: "Hot",
    to: "/partner",
    text: "We are coming to Ghana — partner with us to co-create the launch.",
  },
  {
    image: imgFacilitator,
    title: "Class Facilitators",
    location: "Remote / Online",
    type: "Apply",
    tag: "Open now",
    to: "/contact",
    text: "Facilitate AI, entrepreneurship, or communication classes for youth.",
  },
  {
    image: imgCampaign,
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
    image: ghanaFlag,
    badge: "Coming to",
    title: "Ghana",
    text: "Launching delegates, partners, and programs in Ghana — the start of our West African expansion.",
    when: "This year",
  },
  {
    image: imgEntrepreneurship,
    badge: "Next cohort",
    title: "Entrepreneurial Minds",
    text: "Applications open soon for the next entrepreneur cohort across three countries.",
    when: "Soon",
  },
  {
    image: imgPodcast,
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
            <a href="#openings" className="about-btn-primary">Notify me <meta /> <span aria-hidden="true">→</span></a>
            
          </div>
          
        </div>
      </section>

      {/* ================= 2. CURRENT OPENINGS ================= */}
      <section className="op-section op-section-white" id="openings">
        <div className="gi-header">

          <h2 className="gi-title">Current Opportunities</h2>
          <span className="gi-underline" aria-hidden="true"></span>
          
        </div>
        <div className="op-openings-grid">
          {openings.map((o) => (
            <article className="op-opening-card" key={o.title}>
              <span className="op-tag">{o.tag}</span>
              <img className="op-card-image" src={o.image} alt="" loading="lazy" />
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
          
          <h2 className="gi-title gi-title-on-dark">Incoming Programs</h2>
          <span className="gi-underline" aria-hidden="true"></span>
          
        </div>
        <div className="op-upcoming-grid">
          {upcoming.map((u) => (
            <article className="op-upcoming-card" key={u.title}>
              <span className="op-upcoming-badge">{u.badge} {u.when}</span>
              <div className="op-upcoming-row">
                <img className="op-upcoming-image" src={u.image} alt="" loading="lazy" />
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

          <h2 className="gi-title">Get Notified</h2>
          <span className="gi-underline" aria-hidden="true"></span>
          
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
                  <label htmlFor="email">Email Address  </label>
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