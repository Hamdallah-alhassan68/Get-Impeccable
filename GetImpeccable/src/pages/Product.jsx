import React from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSeedling, faEnvelope, faGlobe, faHandshake,faLocationDot,faChildren, faSquareCheck, faDiamond, faCartShopping, faMicrophone, faBrain, faArrowDown, faShopLock, faXmark, faStar, faGraduationCap, faCampground, faMicrochip, faRocket, faBook, faComment, faFaceGrinStars, faDiagramSuccessor, faBell, faTrophy, faUserGraduate, faFileDownload, faUserLock } from '@fortawesome/free-solid-svg-icons'; // or whichever icon you're using

import "./Product.css";
import {
  IconChip,
  IconGlobe,
  IconRocket,
  IconCart,
  IconDownload,
  IconCap,
} from "../component/Icons";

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
    text: "A smart menstrual health companion and period tracker that keeps girls informed, safe, and confident.",
    format: "Tool & tracker",
    image: imgPeriodic,
  },
  {
    tag: "Wellness",
    title: "Happy Tracker",
    text: "Track your mood, habits, and wins — a daily practice that helps you build your happiest, healthiest self.",
    format: "Daily journal app",
    image: imgHappy,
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
            <a href="#how" className="about-btn-outline">How to Get Them <span aria-hidden="true">→</span></a>
          </div>
          <div className="about-hero-features">
            <span><FontAwesomeIcon icon={faChildren}  className="icons"/> Built for youth</span>
            <span><FontAwesomeIcon icon={faGlobe}  className="icons"/> Pan-African</span>
            <span><FontAwesomeIcon icon={faSeedling}  className="icons"/> Growth default</span>
          </div>
        </div>
      </section>

      {/* ================= 2. PRODUCTS ================= */}
      <section className="wd-section wd-section-gold" id="products">
        <div className="gi-header">
          <span className="gi-eyebrow">Made for everyday growth</span>
          <h2 className="gi-title">Our Products</h2>
          <span className="gi-underline" aria-hidden="true"></span>
          <p className="gi-subtext">
            Innovative, community-focused products designed to solve real
            challenges while promoting creativity and social impact.
          </p>
        </div>
        <div className="wd-grid">
          {products.map((p) => (
            <article className="wd-card" key={p.title}>
              <div className="wd-card-img">
                <img src={p.image} alt={p.title} loading="lazy" />
                <span className="wd-card-tag">{p.tag}</span>
              </div>
              <div className="wd-card-body">
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <div className="wd-card-meta">
                  <span>{p.format}</span>
                </div>
                <a href="#how" className="wd-card-link">Get This Product <span aria-hidden="true">→</span></a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ================= 3. HOW TO GET THEM ================= */}
      <section className="wd-section wd-section-light" id="how">
        <div className="gi-header">
          <span className="gi-eyebrow">Easy to start</span>
          <h2 className="gi-title">How to Get Our Products</h2>
          <span className="gi-underline" aria-hidden="true"></span>
          <p className="gi-subtext">
            Choose what works for you and start growing today.
          </p>
        </div>
        <div className="wd-how-grid">
          <div className="wd-how-item">
            <span aria-hidden="true"><FontAwesomeIcon icon={faCartShopping}  className="icons"/></span>
            <h3>Order Online</h3>
            <p>Reach out to us and we'll help you order or subscribe to any product — locally and across the continent.</p>
          </div>
          <div className="wd-how-item">
            <span aria-hidden="true"><FontAwesomeIcon icon={faFileDownload}  className="icons"/></span>
            <h3>Download Digitally</h3>
            <p>Digital workbooks, journals, and e-books are available instantly once you get in touch.</p>
          </div>
          <div className="wd-how-item">
            <span aria-hidden="true"><FontAwesomeIcon icon={faUserLock}  className="icons"/></span>
            <h3>Unlock With a Class</h3>
            <p>Many products are bundled with our classes and programs — learn and get the tools at the same time.</p>
          </div>
        </div>
      </section>

      {/* ================= 4. CLOSING CTA ================= */}
      <section className="wd-cta-band">
        <div className="wd-cta-inner">
          <h2>Own your tools for growth.</h2>
          <p>
            Order, download, or unlock products designed for young Africans who
            are ready to grow.
          </p>
          <a href="mailto:getimpeccable.organize@gmail.com" className="gi-btn-primary gi-btn-full">
            Order a Product <span aria-hidden="true">→</span>
          </a>
        </div>
      </section>
    </>
  );
};

export default Product;