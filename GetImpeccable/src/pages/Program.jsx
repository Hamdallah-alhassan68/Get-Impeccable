import React from "react";
import { Link } from "react-router-dom";
import "./Program.css";

import heroImage from "../assets/slide1.jpg";
import imgCareer from "../assets/Kenya Delegates.jpg";
import imgDigital from "../assets/program1.jpg";
import imgArt from "../assets/slide2.jpg";
import imgMenstrual from "../assets/sdg5.jpg";
import imgMentalHealth from "../assets/body3.jpg";
import imgDigitalDetox from "../assets/slide7.jpg";

const keyPrograms = [
  {
    title: "Career Accelerator Academy",
    text: "Build career-ready skills, explore your strengths, and get practical guidance to take your next professional step.",
    image: imgCareer,
    duration: "Career development",
    mode: "Academy",
  },
  {
    title: "Digital Unite",
    text: "Grow your confidence with accessible digital skills and tools for learning, work, and entrepreneurship.",
    image: imgDigital,
    duration: "Digital skills",
    mode: "For everyone",
  },
  {
    title: "Artistic Impact",
    text: "Use creative arts, storytelling, and collaboration to express yourself and make a positive community impact.",
    image: imgArt,
    duration: "6 weeks",
    mode: "Creative",
  },
];

const campaigns = [
  {
    title: "Annual Menstrual Health Campaign",
    text: "Promote menstrual health, dignity, and access to trusted support for girls and women in our communities.",
    image: imgMenstrual,
    duration: "Annual",
    mode: "Pan-African",
  },
  {
    title: "Men's Mental Health",
    text: "Encourage open, supportive conversations about men's mental wellbeing and make it easier to seek help.",
    image: imgMentalHealth,
    duration: "Community campaign",
    mode: "Well being",
  },
  {
    title: "Digital Detox Campaign",
    text: "Build healthier relationships with technology through mindful habits, screen breaks, and offline connection.",
    image: imgDigitalDetox,
    duration: "Community campaign",
    mode: "Digital wellbeing",
  },
];

function ProgramCards({ items, actionLabel, actionTo, flip = false }) {
  return (
    <div className="wd-grid">
      {items.map((item) => (
        <article className={`program-card ${flip ? "program-card-flip" : "program-card-static"}`} key={item.title} tabIndex={0}>
          <div className="program-card-inner">
            <div className="program-card-face program-card-front">
              <img src={item.image} alt="" loading="lazy" />
              <span className="program-card-tag">{item.mode}</span>
              <h3>{item.title}</h3>
              {!flip && (
                <>
                  <p>{item.text}</p>
                  <span className="program-card-duration">{item.duration}</span>
                  <Link to={actionTo} className="program-card-link">
                    {actionLabel} <span aria-hidden="true">→</span>
                  </Link>
                </>
              )}
            </div>
            {flip && (
              <div className="program-card-face program-card-back">
                <span className="program-card-tag">{item.mode}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <span className="program-card-duration">{item.duration}</span>
                <Link to={actionTo} className="program-card-link">
                  {actionLabel} <span aria-hidden="true">→</span>
                </Link>
              </div>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}

const Program = () => (
  <>
    <section className="about-hero" style={{ backgroundImage: `url(${heroImage})` }}>
      <div className="about-hero-overlay" aria-hidden="true" />
      <div className="about-hero-container">
        <h1 className="about-hero-title">
          Our <span className="about-hero-highlight">Programs</span>
        </h1>
        <p className="about-hero-description">
          Practical programs and community campaigns helping young people grow,
          connect, and create lasting impact.
        </p>
        <div className="about-hero-actions">
          <a href="#key-programs" className="about-btn-primary">
            Explore Key Programs <span aria-hidden="true">→</span>
          </a>
        
        </div>
      </div>
    </section>

    <section className="wd-section wd-section-light" id="key-programs">
      <div className="gi-header">
        <span className="gi-eyebrow">Learn and grow</span>
        <h2 className="gi-title">Key Programs</h2>
        <span className="gi-underline" aria-hidden="true" />
        <p className="gi-subtext">
          Explore practical pathways to career growth, digital confidence, and
          creative expression.
        </p>
      </div>
      <ProgramCards items={keyPrograms} actionLabel="Explore Program" actionTo="/opportunities" />
    </section>

    <section className="wd-section wd-section-gold" id="campaigns">
      <div className="gi-header">
        <span className="gi-eyebrow">Take action together</span>
        <h2 className="gi-title">Campaigns</h2>
        <span className="gi-underline" aria-hidden="true" />
        <p className="gi-subtext">
          Join community-led campaigns that raise awareness and support
          healthier, more connected lives.
        </p>
      </div>
      <ProgramCards items={campaigns} actionLabel="Take Part" actionTo="/opportunities" flip />
    </section>
  </>
);

export default Program;
