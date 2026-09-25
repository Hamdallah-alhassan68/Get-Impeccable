import React from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCircleUser, faGlobe, faSeedling } from '@fortawesome/free-solid-svg-icons';

import "./TestimonialsPage.css";
import "../component/Testimonial.css";
import testimonials from "../data/testimonials";
import heroImage from "../assets/slide7.jpg";
import { IconDiamond, IconGlobe, IconRocket } from "../component/Icons";

const TestimonialsPage = () => {
  return (
    <>
      {/* ================= 1. HERO ================= */}
      <section className="about-hero" style={{ backgroundImage: `url(${heroImage})` }}>
        <div className="about-hero-overlay" aria-hidden="true" />
        <div className="about-hero-container">
          <h1 className="about-hero-title">
            Voices <span className="about-hero-highlight">of Impact</span>
          </h1>
          <p className="about-hero-description">
            Real stories from participants, volunteers, delegates, and community
            members whose lives have been transformed through Get Impeccable.
          </p>
          <div className="about-hero-actions">
            <a href="#stories" className="about-btn-primary">Read Their Stories <span aria-hidden="true">→</span></a>
            <Link to="/opportunities" className="about-btn-outline">Become a Story <span aria-hidden="true">→</span></Link>
          </div>
          <div className="about-hero-features">
            <span><FontAwesomeIcon icon={faCircleUser} /> {testimonials.length}+ stories</span>
            <span><FontAwesomeIcon icon={faGlobe} className="icons" />  Pan-African</span>
            <span><FontAwesomeIcon icon={faSeedling} className="icons"/>  Real growth</span>
          </div>
        </div>
      </section>

      {/* ================= 2. ALL TESTIMONIALS ================= */}
      <section className="tp-section" id="stories">
        <div className="testimonial-header">
          <span className="testimonial-eyebrow">Testimonials</span>
          <h2>Every Story Matters</h2>
          <span className="line" aria-hidden="true"></span>
          <p>
            Each story below is a reminder of why we do what we do.
          </p>
        </div>

        <div className="testimonial-grid tp-grid">
          {testimonials.map((t) => (
            <article className="testimonial-card" key={t.name}>
              <blockquote className="testimonial-quote">
                <p>"{t.quote}"</p>
              </blockquote>
              <footer className="testimonial-author">
                <img
                  src={t.image}
                  alt={`Portrait of ${t.name}`}
                  loading="lazy"
                />
                <div>
                  <h4>{t.name}</h4>
                  <span>{t.role}</span>
                </div>
              </footer>
            </article>
          ))}
        </div>

        <div className="tp-cta">
          <p>Want to share your own Get Impeccable story?</p>
          <Link to="/contact" className="tp-cta-btn">
            Tell Us About It <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </>
  );
};

export default TestimonialsPage;