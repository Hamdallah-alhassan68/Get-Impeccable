import React, { useState } from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSeedling, faEnvelope, faGlobe, faHandshake,faLocationDot, faSquareCheck  } from '@fortawesome/free-solid-svg-icons'; // or whichever icon you're using
import "./Contact.css";
import heroImage from "../assets/body1.jpg";
import submitForm from "../utils/api";
import {
  IconMail,
  IconPin,
  IconGlobe,
  IconHandshake,
  IconCheck,
  IconDiamond,
} from "../component/Icons";

const offices = [
  {
    country: "Kenya",
    text: "Our founding base and home of our core programs.",
  },
  {
    country: "Cameroon",
    text: "Active programs, delegates, and community champions.",
  },
  {
    country: "Ghana",
    text: "Coming soon — we are looking for partners and delegates!",
  },
];

const Contact = () => {
  const [status, setStatus] = useState("idle"); // idle | sending | ok | error
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));
    setStatus("sending");
    const res = await submitForm("contact", data);
    if (res.ok) {
      setStatus("ok");
      e.target.reset();
    } else {
      setStatus("error");
      setErrorMsg(res.data.error || "We could not send your message right now.");
    }
  };

  return (
    <>
      {/* ================= 1. HERO ================= */}
      <section className="about-hero" style={{ backgroundImage: `url(${heroImage})` }}>
        <div className="about-hero-overlay" aria-hidden="true" />
        <div className="about-hero-container">
          <h1 className="about-hero-title">
            Contact <span className="about-hero-highlight">Us</span>
          </h1>
          <p className="about-hero-description">
            Have a question, an idea, or a collaboration in mind? We would love
            to hear from you — wherever you are on the continent.
          </p>
          <div className="about-hero-actions">
            <a href="#form" className="about-btn-primary">Send a Message <span aria-hidden="true">→</span></a>
            <a href="mailto:getimpeccable.organize@gmail.com" className="about-btn-outline">Email Us Directly <span aria-hidden="true">→</span></a>
          </div>
          <div className="about-hero-features">
            <span><FontAwesomeIcon icon={faEnvelope}  className="icons"/> Quick replies</span>
            <span><FontAwesomeIcon icon={faGlobe}  className="icons"/> 2 countries</span>
            <span><FontAwesomeIcon icon={faHandshake} className="icons"/> Open to partners</span>
          </div>
        </div>
      </section>

      {/* ================= 2. CONTACT INFO ================= */}
      <section className="ct-section ct-section-white" id="info">
        <div className="gi-header">
          <span className="gi-eyebrow">Reach us anywhere</span>
          <h2 className="gi-title">Where to Find Us</h2>
          <span className="gi-underline" aria-hidden="true"></span>
          <p className="gi-subtext">
            Send us an email or reach our team in your country.
          </p>
        </div>
        <div className="ct-info-grid">
          <div className="ct-info-card">
            <span aria-hidden="true"><FontAwesomeIcon icon={faEnvelope} /> </span>
            <h3>General Inquiries</h3>
            <p>
              <a href="mailto:getimpeccable.organize@gmail.com">getimpeccable.organize@gmail.com</a>
            </p>
            <p className="ct-note">We reply within 48 hours.</p>
          </div>
          {offices.map((o) => (
            <div className="ct-info-card" key={o.country}>
              <span aria-hidden="true"><FontAwesomeIcon icon={faLocationDot} /> </span>
              <h3>{o.country}</h3>
              <p>{o.text}</p>
            </div>
          ))}
        </div>

        <div className="ct-map">
          <iframe
            title="Get Impeccable — Nairobi, Kenya"
            src="https://maps.google.com/maps?q=Nairobi%2C%20Kenya&z=12&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <p className="ct-map-note">
            Our founding base is Nairobi, Kenya — with active hubs in Cameroon
            and Ghana launching soon.
          </p>
        </div>
      </section>

      {/* ================= 3. CONTACT FORM ================= */}
      <section className="ct-section ct-section-gold" id="form">
        <div className="gi-header">
          <span className="gi-eyebrow">Say hello</span>
          <h2 className="gi-title">Send Us a Message</h2>
          <span className="gi-underline" aria-hidden="true"></span>
          <p className="gi-subtext">
            Fill in the form and our team will get back to you.
          </p>
        </div>
        <div className="ct-form-wrap">
          {status === "ok" ? (
            <div className="ct-success" role="status">
              <span aria-hidden="true"><FontAwesomeIcon icon={faSquareCheck} /> </span>
              <h3>Message sent!</h3>
              <p>Thanks for reaching out — we will reply within 48 hours.</p>
              <button type="button" className="ct-btn" onClick={() => setStatus("idle")}>
                Send Another Message
              </button>
            </div>
          ) : (
            <form className="ct-form" onSubmit={handleSubmit}>
              <div className="ct-form-row">
                <div className="ct-form-group">
                  <label htmlFor="name">Full Name *</label>
                  <input id="name" name="name" type="text" required placeholder="Your full name" />
                </div>
                <div className="ct-form-group">
                  <label htmlFor="email">Email Address *</label>
                  <input id="email" name="email" type="email" required placeholder="you@example.com" />
                </div>
              </div>
              <div className="ct-form-group">
                <label htmlFor="subject">Subject</label>
                <input id="subject" name="subject" type="text" placeholder="What is this about?" />
              </div>
              <div className="ct-form-group">
                <label htmlFor="message">Your Message *</label>
                <textarea id="message" name="message" rows="6" required placeholder="Tell us how we can help..."></textarea>
              </div>
              {status === "error" && (
                <p className="ct-form-error" role="alert">
                  ✖ {errorMsg}{" "}
                  <a href="mailto:getimpeccable.organize@gmail.com">Email us instead</a>.
                </p>
              )}
              <button type="submit" className="ct-btn ct-btn-full" disabled={status === "sending"}>
                {status === "sending" ? "Sending..." : "Send Message"}
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  );
};

export default Contact;