import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faDiamond,
} from "@fortawesome/free-solid-svg-icons";
import "./Delegate.css";
import heroImage from "../assets/Kenya Delegates.jpg";
import imgEvent from "../assets/slide1.jpg";
import imgWorkshop from "../assets/program1.jpg";
import imgCommunity from "../assets/slide2.jpg";
import imgCampaign from "../assets/sdg5.jpg";
import submitForm from "../utils/api";

const roles = [
  {
    image: imgEvent,
    title: "Event Representation",
    text: "Represent Get Impeccable at conferences, summits, and panels — sharing our mission with new audiences.",
  },
  {
    image: imgWorkshop,
    title: "Workshop Facilitation",
    text: "Design and lead youth sessions via our specific inaugural trainings.",
  },
  {
    image: imgCommunity,
    title: "Community Building",
    text: "Start and grow local Get Impeccable clubs in your school, campus, or neighborhood.",
  },
  {
    image: imgCampaign,
    title: "Campaign Advocacy",
    text: "Lead destigmatization campaigns that help young people in remote communities pursue their careers and reach their full potential.",
  },
];

const benefits = [
  "Leadership and public speaking training that levels up your confidence.",
  "Access to exclusive events, conferences, and continental networks.",
  "Certification and letters of recommendation for applications and careers.",
  "Mentorship from experienced professionals across every field.",
  "Possibilities Delegation and travel opportunities across Cameroon, Kenya, Ghana, and beyond.",
];

const Delegate = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));
    const res = await submitForm("delegate", data);
    if (res.ok) {
      setSubmitted(true);
      e.target.reset();
    } else {
      setFormError(res.data.error || "We could not submit right now — please email us instead.");
    }
  };

  return (
    <>
      {/* ================= 1. HERO ================= */}
      <section className="about-hero" style={{ backgroundImage: `url(${heroImage})` }}>
        <div className="about-hero-overlay" aria-hidden="true" />
        <div className="about-hero-container">
          <h1 className="about-hero-title">
            Become a <span className="about-hero-highlight">Delegate</span>
          </h1>
          <p className="about-hero-description">
            Delegates are the heartbeat of Get Impeccable — the young leaders,
            facilitators, and storytellers who represent our movement at events
            and in communities across the continent.
          </p>
          <div className="about-hero-actions">
            <a href="#apply" className="about-btn-primary">Apply to Be a Delegate <span aria-hidden="true">→</span></a>

          </div>
         
        </div>
      </section>

      {/* ================= 2. WHAT DELEGATES DO ================= */}
      <section className="gi-section gi-section-light" id="role">
        <div className="gi-header">
         
          <h2 className="gi-title">What Delegates Do</h2>
          <span className="gi-underline" aria-hidden="true"></span>

        </div>
        <div className="delegate-role-grid">
          {roles.map((r) => (
            <article className="delegate-role-card" key={r.title}>
              <img src={r.image} alt="" loading="lazy" />
              <h3>{r.title}</h3>
              <p>{r.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ================= 3. WHY BECOME A DELEGATE ================= */}
      <section className="gi-section gi-section-dark">
        <div className="gi-header">

          <h2 className="gi-title gi-title-light">Why Become a Delegate?</h2>
          <span className="gi-underline" aria-hidden="true"></span>
          
        </div>
        <ul className="gi-check-list">
          {benefits.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
        <div className="gi-center-cta">
          <a href="#apply" className="gi-btn-primary">Claim Your Spot <span aria-hidden="true">→</span></a>
        </div>
      </section>

   

      {/* ================= 5. DELEGATE APPLICATION FORM ================= */}
      <section className="gi-section gi-section-form" id="apply">
        <div className="gi-form-wrap">
          <div className="gi-header">

            <h2 className="gi-title gi-title-light">Become a Delegate</h2>
            <span className="gi-underline" aria-hidden="true"></span>
            
          </div>
          {submitted ? (
            <div className="gi-success" role="status">
              <span aria-hidden="true"><FontAwesomeIcon icon={faDiamond} className="icons" /> </span>
              <h3>Thank you! Your application has been received.</h3>
              <p>We'll get back to you soon with the next steps.</p>
              <button type="button" className="gi-btn-primary" onClick={() => setSubmitted(false)}>
                Submit Another Response
              </button>
            </div>
          ) : (
            <form className="gi-form" onSubmit={handleSubmit}>
              <div className="gi-form-row">
                <div className="gi-form-group">
                  <label htmlFor="name">Full Name *</label>
                  <input id="name" name="name" type="text" required placeholder="Your full name" />
                </div>
                <div className="gi-form-group">
                  <label htmlFor="email">Email Address *</label>
                  <input id="email" name="email" type="email" required placeholder="you@example.com" />
                </div>
              </div>
              <div className="gi-form-row">
                <div className="gi-form-group">
                  <label htmlFor="country">Country *</label>
                  <input id="country" name="country" type="text" required placeholder="e.g. Cameroon, Kenya, Ghana..." />
                </div>
                <div className="gi-form-group">
                  <label htmlFor="age">Age *</label>
                  <input id="age" name="age" type="number" min="16" max="35" required placeholder="16–35" />
                </div>
              </div>
              <div className="gi-form-group">
                <label htmlFor="motivation">Why do you want to become a delegate? *</label>
                <textarea id="motivation" name="motivation" rows="5" required placeholder="Share your story, goals, or what you'd love to bring to the movement..."></textarea>
              </div>
              {formError && (
                <p className="gi-form-error" role="alert">
                  ✖ {formError}{" "}
                  <a href="mailto:getimpeccable.organize@gmail.com">Email us instead</a>.
                </p>
              )}
              <button type="submit" className="gi-btn-primary gi-btn-full">Submit Application</button>
            </form>
          )}
        </div>
      </section>
    </>
  );
};

export default Delegate;