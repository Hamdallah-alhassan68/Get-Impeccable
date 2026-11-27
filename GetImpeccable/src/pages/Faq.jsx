import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Faq.css";
import heroImage from "../assets/body3.jpg";
import { IconBell, IconGlobe, IconSpeech } from "../component/Icons";

const faqs = [
  {
    q: "Who can participate in Get Impeccable programs?",
    a: "Our programs are designed for young career-seeking africans in remote communities aged 15–35.",
  },
  {
    q: "How much do the classes cost?",
    a: "We work hard to keep learning accessible. Many classes are free or heavily subsidized, and we offer sponsorships and payment plans. Visit Take a Class to see the current catalogue and costs.",
  },
  {
    q: "Are classes online or in person?",
    a: "It depends on the program. Many of our classes are delivered online or in a hybrid format, while campaigns and delegations often happen in person across Cameroon, Kenya, and — soon — Ghana.",
  },
  {
    q: "How do I become a delegate?",
    a: "Apply through the Become a Delegate page. Selected delegates go through a short virtual onboarding and training before representing Get Impeccable at events.",
  },
  {
    q: "How can my organization partner with Get Impeccable?",
    a: "We partner with companies, institutions, and community organizations in many ways. Head to the Partner With Us page and fill in the application form — our partnerships team will reach out within 48 hours.",
  },
  {
    q: "How do I donate?",
    a: "Visit the Donate page, choose an amount (or a specific course to sponsor), and submit the pledge form. We'll then share payment details with you to complete your gift.",
  },
  {
    q: "Do you accept donations from outside Africa?",
    a: "Yes! We gratefully accept support from anywhere in the world. Every gift is used to directly empower young Africans.",
  },
  {
    q: "How can I stay updated on new opportunities?",
    a: "Subscribe to our newsletter at the bottom of any page, or use the Notify Me form on the Opportunities page — we'll let you know as soon as something opens.",
  },
  {
    q: "How do you protect the information I share on forms?",
    a: "Your data is stored securely and only used to respond to you and manage your participation. We never sell or share your information. We comply with the data protection ACT in every country we operate in.",
  },
  {
    q: "Where can I watch the SemaTu Show?",
    a: "The SemaTu Show is available fully on YouTube via Get Impeccable Podcast (https://youtube.com/@get_impeccable?si=7gjJjYi-INENMa1q). Head to the Podcast page to watch, learn and do well subscribe to stay updated.",
  },
];

const Faq = () => {
  const [open, setOpen] = useState(0);

  return (
    <>
      {/* ================= 1. HERO ================= */}
      <section className="about-hero" style={{ backgroundImage: `url(${heroImage})` }}>
        <div className="about-hero-overlay" aria-hidden="true" />
        <div className="about-hero-container">
          <h1 className="about-hero-title">
            Frequently Asked <span className="about-hero-highlight">Questions</span>
          </h1>
          <p className="about-hero-description">
            Everything you need to know about programs, donations, partnerships,
            and getting involved with Get Impeccable.
          </p>
          <div className="about-hero-actions">
            <a href="#faqs" className="about-btn-primary">Browse FAQs <span aria-hidden="true">→</span></a>
            <Link to="/contact" className="about-btn-outline">Ask Us Directly <span aria-hidden="true">→</span></Link>
          </div>
          <div className="about-hero-features">
            <span><IconBell /> Quick answers</span>
            <span><IconGlobe /> For everyone</span>
            <span><IconSpeech /> Still curious?</span>
          </div>
        </div>
      </section>

      {/* ================= 2. ACCORDION ================= */}
      <section className="faq-section" id="faqs">
        <div className="gi-header">
          <span className="gi-eyebrow">Good to know</span>
          <h2 className="gi-title">Your Questions, Answered</h2>
          <span className="gi-underline" aria-hidden="true"></span>
        </div>

        <div className="faq-list">
          {faqs.map((f, i) => (
            <div className={`faq-item ${open === i ? "open" : ""}`} key={f.q}>
              <button
                type="button"
                className="faq-question"
                onClick={() => setOpen(open === i ? -1 : i)}
                aria-expanded={open === i}
              >
                {f.q}
                <span className="faq-icon" aria-hidden="true">
                  {open === i ? "−" : "+"}
                </span>
              </button>
              <div className="faq-answer">
                <p>{f.a}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="faq-cta">
          <h3>Still have a question?</h3>
          <p>We are always happy to help.</p>
          <Link to="/contact" className="faq-cta-btn">
            Contact Us <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </>
  );
};

export default Faq;