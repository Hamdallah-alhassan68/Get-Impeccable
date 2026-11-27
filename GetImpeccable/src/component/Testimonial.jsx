import React from "react";
import { Link } from "react-router-dom";
import './Testimonial.css';
import testimonials from "../data/testimonials";

/* Home section preview — show only the first 3. */
const preview = testimonials.slice(0, 3);

const Testimonials = () => {
  return (
    <section className="testimonials" id="testimonials">

      <div className="testimonial-header">
        <span className="testimonial-eyebrow">Testimonials</span>
        <h2>Voices of Impact</h2>
        <span className="line" aria-hidden="true"></span>
        <p>
          Hear from participants, volunteers, and community members
          whose lives have been positively influenced through
          Get Impeccable initiatives.
        </p>
      </div>

      <div className="testimonial-grid">
        {preview.map((t) => (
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

      <div className="testimonial-btn">
        <Link to="/testimonials">
          Read More Stories <span aria-hidden="true">→</span>
        </Link>
      </div>

    </section>
  );
};

export default Testimonials;