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
            
          </div>
         
        </div>
      </section>

      {/* ================= 2. ALL TESTIMONIALS ================= */}
      <section className="tp-section" id="stories">
        <div className="testimonial-header">
          <span className="testimonial-eyebrow">Testimonials</span>
          <h2>Every Story Matters</h2>
          <span className="line" aria-hidden="true"></span>
          
        </div>

        <div className="testimonial-grid tp-grid">
          {testimonials.map((t) => (
            <article className="testimonial-card" key={t.name} tabIndex={0}>
              <div className="testimonial-card-inner">
                <div className="testimonial-card-face testimonial-card-front">
                  <blockquote className="testimonial-quote">
                    <p>"{t.quote}"</p>
                  </blockquote>
                  <footer className="testimonial-author">
                    <h4>{t.name}</h4>
                    <span>{t.role}</span>
                  </footer>
                </div>
                <div className="testimonial-card-face testimonial-card-back">
                  <img
                    src={t.image}
                    alt={`Portrait of ${t.name}`}
                    loading="lazy"
                  />
                  <div className="testimonial-back-caption">
                    <h4>{t.name}</h4>
                    <span>{t.role}</span>
                  </div>
                </div>
              </div>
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