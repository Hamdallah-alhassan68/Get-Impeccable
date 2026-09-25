import React from "react";
import { Link } from "react-router-dom";
import "./NotFound.css";
import heroImage from "../assets/slide7.jpg";

/* Simple 404 page — shown for any route that is not defined in App.jsx. */
const NotFound = () => {
  return (
    <section
      className="nf-section"
      style={{ backgroundImage: `url(${heroImage})` }}
    >
      <div className="nf-overlay" aria-hidden="true" />
      <div className="nf-content">
        <p className="nf-code">404</p>
        <h1>This page wandered off the mat.</h1>
        <p>
          That address does not exist — but growth is the default, so let's get
          you back on track.
        </p>
        <Link to="/" className="nf-btn">
          Back to Home <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
};

export default NotFound;