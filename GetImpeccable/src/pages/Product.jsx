import React from "react";
import { Link } from "react-router-dom";
import "./Product.css";

import heroImage from "../assets/body1.jpg";
import imgPeriodic from "../assets/slide7.jpg";
import imgHappy from "../assets/body3.jpg";
import imgJournals from "../assets/motto.jpg";
import imgNewsletter from "../assets/body2.jpg";
import imgWorkbooks from "../assets/Apt mind1.jpg";
import imgMerch from "../assets/body1.jpg";

const products = [
  {
    tag: "Health",
    title: "Periodic Maker",
    text: "A smart frugal innovation for menstrual health companion and period tracking that keeps girls informed, safe, and confident. Also has a manual version for those with no smart phones",
    format: "Tool & tracker",
    image: imgPeriodic,
  },  
  {
    tag: "Growth",
    title: "Growth Journals",
    text: "Structured journals that turn reflection, gratitude, and goal-setting into a lasting daily habit.",
    format: "Printed & digital",
    image: imgJournals,
  },
  {
    tag: "Media",
    title: "Growth Teasers Newsletter",
    text: "One Why, a space for gratitude, and a positive affirmation — straight to your inbox every week.",
    format: "Weekly email",
    image: imgNewsletter,
  },
  {
    tag: "Learning",
    title: "Digital Workbooks & E-books",
    text: "Workbook companions for our classes and programs — practice sheets, prompts, and step-by-step guides.",
    format: "Digital downloads",
    image: imgWorkbooks,
  },
  {
    tag: "Merch",
    title: "Merch & Brand Kits",
    text: "Wear the movement — quality merchandise and brand kits that spread the message of growth.",
    format: "Physical & digital",
    image: imgMerch,
  },
];

const Product = () => {
  return (
    <>
      {/* ================= 1. HERO ================= */}
      <section className="about-hero" style={{ backgroundImage: `url(${heroImage})` }}>
        <div className="about-hero-overlay" aria-hidden="true" />
        <div className="about-hero-container">
          <h1 className="about-hero-title">
            Our <span className="about-hero-highlight">Products</span>
          </h1>
          <p className="about-hero-description">
            Practical tools and solutions designed with young Africans in mind —
            turning daily challenges into daily growth.
          </p>
          <div className="about-hero-actions">
            <a href="#products" className="about-btn-primary">Browse Products <span aria-hidden="true">→</span></a>

          </div>
         
        </div>
      </section>

      {/* ================= 2. PRODUCTS ================= */}
      <section className="wd-section wd-section-gold" id="products">
        <div className="gi-header">
    
          <h2 className="gi-title">Our Products</h2>
          <span className="gi-underline" aria-hidden="true"></span>
          
        </div>
        <div className="product-grid">
          {products.map((p) => (
            <article className="product-card" key={p.title} tabIndex={0}>
              <div className="product-card-inner">
                <div className="product-card-face product-card-front">
                  <img src={p.image} alt="" loading="lazy" />
                  <h3>{p.title}</h3>
                </div>
                <div className="product-card-face product-card-back">
                  <span className="product-card-tag">{p.tag}</span>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                  <span className="product-card-format">{p.format}</span>
                  <Link to="/contact" className="product-card-link">
                    Get This Product <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

     

    
    </>
  );
};

export default Product;