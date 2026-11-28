import React from "react";
import { Link } from "react-router-dom";
import './Testimonial.css';
import testimonials from "../data/testimonials";

/* Home section preview — show the first four stories. */
const preview = testimonials.slice(0, 4);

const Testimonials = () => {
  return (
    <section className="testimonials" id="testimonials">

      <div className="testimonial-header">
        
        <h2>Testimonials</h2>
        <span className="line" aria-hidden="true"></span>
       
      </div>

      <div className="testimonial-grid">
        {preview.map((t) => (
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

      <div className="testimonial-btn">
        <Link to="/testimonials">
          Read More Stories <span aria-hidden="true">→</span>
        </Link>
      </div>

    </section>
  );
};

export default Testimonials;