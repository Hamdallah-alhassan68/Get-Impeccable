import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faDiamond,
  faMicrophone,
  faPersonBurst,
  faStar,
  faBuildingColumns,
  faHandshake,
  faXmark,
  faGlobe,
  faSeedling,
} from "@fortawesome/free-solid-svg-icons";
import "./Partner.css";
import heroImage from "../assets/body2.jpg";
import submitForm from "../utils/api";

const partnershipTypes = [
  "Corporate Sponsorship",
  "Institutional Partnership",
  "In-Kind Support / Resources",
  "Media & Advocacy",
  "Other",
];

const ways = [
  {
    icon: faHandshake,
    title: "Corporate Sponsorship",
    text: "Fund programs, events, and delegations — and get your brand in front of thousands of young leaders across the continent.",
  },
  {
    icon: faBuildingColumns,
    title: "Institutional Partnership",
    text: "Collaborate on research, curriculum, and joint initiatives that directly shape the skills of tomorrow's workforce.",
  },
  {
    icon: faSeedling,
    title: "In-Kind & Resources",
    text: "Offer venues, tools, software, or mentorship time that helps our programs reach more young people.",
  },
  {
    icon: faMicrophone,
    title: "Media & Amplification",
    text: "Feature youth voices, co-create content, and help us spread stories of growth, grit, and possibility.",
  },
];

const reasons = [
  "Direct access to thousands of young Africans (13–35) across Cameroon, Kenya, and beyond.",
  "Impact aligned with UN SDGs 3, 4, 5, 8, 10, 16 & 17.",
  "Co-branded campaigns, events, and co-created content for your organization.",
  "Transparent reporting and measurable, youth-centered outcomes.",
  "A ready network of skilled, passionate young leaders to bring ideas to life.",
];

const Partner = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));
    const res = await submitForm("partner", data);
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
            Partner <span className="about-hero-highlight">With Us</span>
          </h1>
          <p className="about-hero-description">
            Get Impeccable is building a Pan-African movement where growth is the
            default. Partner with us to invest in the next generation of African
            leaders — and watch that investment compound across communities.
          </p>
          <div className="about-hero-actions">
            <a href="#apply" className="about-btn-primary">Apply to Partner <span aria-hidden="true">→</span></a>
            <a href="mailto:getimpeccable.organize@gmail.com" className="about-btn-outline">Talk to Us <span aria-hidden="true">→</span></a>
          </div>
          <div className="about-hero-features">
            <span><FontAwesomeIcon icon={faGlobe} className="icons"/> Pan-African</span>
            <span><FontAwesomeIcon icon={faPersonBurst} className="icons"/> Impact-driven</span>
            <span><FontAwesomeIcon icon={faSeedling} className="icons"/> Growth default</span>
          </div>
        </div>
      </section>

      {/* ================= 2. WAYS TO PARTNER ================= */}
      <section className="gi-section gi-section-light">
        <div className="gi-header">
          <span className="gi-eyebrow">How we collaborate</span>
          <h2 className="gi-title">Ways to Partner With Us</h2>
          <span className="gi-underline" aria-hidden="true"></span>
          <p className="gi-subtext">There is room for every kind of partner.</p>
        </div>
        <div className="gi-grid gi-grid-4">
          {ways.map((w) => (
            <article className="gi-card" key={w.title}>
              {/* ✅ FIXED: Passed w.icon to FontAwesomeIcon component */}
              <span className="gi-card-icon" aria-hidden="true">
                <FontAwesomeIcon icon={w.icon} />
              </span>
              <h3>{w.title}</h3>
              <p>{w.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ================= 3. WHY PARTNER ================= */}
      <section className="gi-section gi-section-dark">
        <div className="gi-header">
          <span className="gi-eyebrow gi-eyebrow-dark">The opportunity</span>
          <h2 className="gi-title gi-title-light">Why Partner With Us?</h2>
          <span className="gi-underline" aria-hidden="true"></span>
          <p className="gi-subtext gi-subtext-light">
            When you invest in young Africans, the whole continent grows.
          </p>
        </div>
        <ul className="gi-check-list">
          {reasons.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
        <div className="gi-center-cta">
          <a href="#apply" className="gi-btn-primary">Start the Conversation <span aria-hidden="true">→</span></a>
        </div>
      </section>

      {/* ================= 4. PARTNER APPLICATION FORM ================= */}
      <section className="gi-section gi-section-form" id="apply">
        <div className="gi-form-wrap">
          <div className="gi-header">
            <span className="gi-eyebrow gi-eyebrow-dark">Apply today</span>
            <h2 className="gi-title gi-title-light">Become a Partner</h2>
            <span className="gi-underline" aria-hidden="true"></span>
            <p className="gi-subtext gi-subtext-light">
              Fill in the form and our partnerships team will get back to you.
            </p>
          </div>
          {submitted ? (
            <div className="gi-success" role="status">
              <span aria-hidden="true"><FontAwesomeIcon icon={faDiamond} className="icons"/></span>
              <h3>Thank you! Your application has been received.</h3>
              <p>Our partnerships team will reach out to you within 48 hours.</p>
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
                  <input id="email" name="email" type="email" required placeholder="you@organization.com" />
                </div>
              </div>
              <div className="gi-form-row">
                <div className="gi-form-group">
                  <label htmlFor="org">Organization / Company</label>
                  <input id="org" name="org" type="text" placeholder="Organization name" />
                </div>
                <div className="gi-form-group">
                  <label htmlFor="type">Partnership Type *</label>
                  <select id="type" name="type" required defaultValue="">
                    <option value="" disabled>Select a type</option>
                    {partnershipTypes.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="gi-form-group">
                <label htmlFor="message">How would you like to partner? <FontAwesomeIcon icon={faStar} className="icons"/></label>
                <textarea id="message" name="message" rows="5" required placeholder="Tell us about your goals, resources, or ideas..."></textarea>
              </div>
              {formError && (
                <p className="gi-form-error" role="alert">
                  <FontAwesomeIcon icon={faXmark} className="icons"/> {formError}{" "}
                  <a href="mailto:getimpeccable.organize@gmail.com">Email us instead</a>.
                </p>
              )}
              <button type="submit" className="gi-btn-primary gi-btn-full">Send Partnership Application</button>
            </form>
          )}
        </div>
      </section>
    </>
  );
};

export default Partner;