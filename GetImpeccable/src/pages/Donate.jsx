import React, { useState } from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSeedling, faEnvelope, faGlobe, faHandshake,faLocationDot, faSquareCheck, faDiamond, faCartShopping, faMicrophone, faBrain, faArrowDown, faShopLock, faXmark, faStar, faGraduationCap, faCampground, faMicrochip, faRocket, faPrescriptionBottleMedical } from '@fortawesome/free-solid-svg-icons'; // or whichever icon you're using
import "./Contact.css";
import "./Donate.css";
import heroImage from "../assets/body2.jpg";
import submitForm from "../utils/api";
import {
  IconCap,
  IconDrop,
  IconSpeech,
  IconChip,
  IconRocket,
  IconBrain,
  IconCart,
  IconGlobe,
  IconDiamond,
} from "../component/Icons";

const donationAmounts = [5, 10, 25, 50, 100];

const impactPoints = [
  {
    icon: faGraduationCap,
    title: "Sponsor a Learner",
    text: "$25 puts a young person in a life-changing class for a full program.",
  },
  {
    icon: faCampground,
    title: "Fund a Campaign",
    text: "Support campaigns like the Annual Menstrual Health Campaign that reach thousands.",
  },
  {
    icon: faMicrophone,
    title: "Power a Delegate",
    text: "Send a young leader to represent our movement at continental events.",
  },
  {
    icon: faMicrochip,
    title: "Build Local Tools",
    text: "Help us produce journals, trackers, and digital resources that participants and young people use daily.",
  },
];

const courses = [
  { title: "AI Fundamentals", cost: "$15", icon: faMicrochip},
  { title: "Entrepreneurial Minds", cost: "$20", icon: faRocket},
  { title: "Apt Mind", cost: "$12", icon: faBrain },
  { title: "Menstrual Health Kit", cost: "$8", icon: faPrescriptionBottleMedical },
];

const Donate = () => {
  const [amount, setAmount] = useState(25);
  const [frequency, setFrequency] = useState("one-time");
  const [cause, setCause] = useState("");
  const [status, setStatus] = useState("idle"); // idle | ok | error
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));
    data.amount = amount || data.amount;
    data.frequency = frequency;
    data.cause = cause || data.cause || "General fund";
    const res = await submitForm("donation", data);
    if (res.ok) {
      setStatus("ok");
      e.target.reset();
    } else {
      setStatus("error");
      setErrorMsg(res.data.error || "We could not record your pledge right now.");
    }
  };

  return (
    <>
      {/* ================= 1. HERO ================= */}
      <section className="about-hero" style={{ backgroundImage: `url(${heroImage})` }}>
        <div className="about-hero-overlay" aria-hidden="true" />
        <div className="about-hero-container">
          <h1 className="about-hero-title">
            Donate & <span className="about-hero-highlight">Make It Happen</span>
          </h1>
          <p className="about-hero-description">
            Every gift — big or small — puts tools, training, and opportunities
            in the hands of young Africans who are ready to grow.
          </p>
          <div className="about-hero-actions">
            <a href="#give" className="about-btn-primary">Give Now <span aria-hidden="true">→</span></a>
            <a href="#courses" className="about-btn-outline">Donate to a Course <span aria-hidden="true">→</span></a>
          </div>
          <div className="about-hero-features">
            <span><FontAwesomeIcon icon={faCartShopping}  className="icons"/> Every amount counts</span>
            <span><FontAwesomeIcon icon={faGlobe}  className="icons"/>Pan-African impact</span>
            <span><FontAwesomeIcon icon={faSeedling}  className="icons"/> Growth is default</span>
          </div>
        </div>
      </section>

      {/* ================= 2. IMPACT ================= */}
      <section className="dn-section dn-section-white">
        <div className="gi-header">
          <span className="gi-eyebrow">Your impact</span>
          <h2 className="gi-title">What Your Gift Does</h2>
          <span className="gi-underline" aria-hidden="true"></span>
          <p className="gi-subtext">
            Ordinary giving, extraordinary outcomes.
          </p>
        </div>
        <div className="dn-impact-grid">
          {impactPoints.map((p) => (
            <div className="dn-impact-card" key={p.title}>
              <span aria-hidden="true"><FontAwesomeIcon icon={p.icon} /></span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= 3. GIVE ================= */}
      <section className="dn-section dn-section-gold" id="give">
        <div className="gi-header">
          <span className="gi-eyebrow">Give today</span>
          <h2 className="gi-title">Make a Donation</h2>
          <span className="gi-underline" aria-hidden="true"></span>
          <p className="gi-subtext">
            Choose an amount, pick your cause, and pledge your support.
          </p>
        </div>

        <div className="dn-amount-grid" role="group" aria-label="Choose an amount">
          {donationAmounts.map((a) => (
            <button
              key={a}
              type="button"
              className={`dn-amount ${amount === a ? "active" : ""}`}
              onClick={() => setAmount(a)}
              aria-pressed={amount === a}
            >
              ${a}
            </button>
          ))}
        </div>

        <div className="dn-freq" role="group" aria-label="Frequency">
          <button type="button" className={`dn-freq-btn ${frequency === "one-time" ? "active" : ""}`} onClick={() => setFrequency("one-time")}>One-time</button>
          <button type="button" className={`dn-freq-btn ${frequency === "monthly" ? "active" : ""}`} onClick={() => setFrequency("monthly")}>Monthly</button>
        </div>

        <div className="dn-form-wrap">
          {status === "ok" ? (
            <div className="dn-success" role="status">
              <span aria-hidden="true"><FontAwesomeIcon icon={faDiamond}  className="icons"/></span>
              <h3>Thank you for your generosity!</h3>
              <p>Your pledge has been recorded — we will send you payment details to complete your gift.</p>
              <p>Questions? <a href="mailto:getimpeccable.organize@gmail.com">Email our team</a>.</p>
              <button type="button" className="dn-btn" onClick={() => setStatus("idle")}>Make Another Gift</button>
            </div>
          ) : (
            <form className="dn-form" onSubmit={handleSubmit}>
              <div className="dn-form-row">
                <div className="dn-form-group">
                  <label htmlFor="name">Full Name</label>
                  <input id="name" name="name" type="text" placeholder="Your full name" />
                </div>
                <div className="dn-form-group">
                  <label htmlFor="email">Email Address <FontAwesomeIcon icon={faStar}  className="icons"/></label>
                  <input id="email" name="email" type="email" required placeholder="you@example.com" />
                </div>
              </div>
              <div className="dn-form-group">
                <label htmlFor="cause">Cause (optional)</label>
                <input id="cause" name="cause" type="text" value={cause} placeholder="e.g. General fund, a course, a campaign..." onChange={(e) => setCause(e.target.value)} />
              </div>
              {status === "error" && (
                <p className="dn-form-error" role="alert">
                  <FontAwesomeIcon icon={faXmark}  className="icons"/> {errorMsg} <a href="mailto:getimpeccable.organize@gmail.com">Email us instead</a>.
                </p>
              )}
              <button type="submit" className="dn-btn dn-btn-full">
                Pledge ${amount} {frequency === "monthly" ? "Monthly" : "One-time"}
              </button>
              <p className="dn-secure">
                <FontAwesomeIcon icon={faShopLock}  className="icons"/> Your details are safe. We use them only to complete your gift to Get Impeccable.
              </p>
            </form>
          )}
        </div>
      </section>

      {/* ================= 4. DONATE TO A COURSE ================= */}
      <section className="dn-section dn-section-white" id="courses">
        <div className="gi-header">
          <span className="gi-eyebrow">Sponsor a learner</span>
          <h2 className="gi-title">Donate to a Course</h2>
          <span className="gi-underline" aria-hidden="true"></span>
          <p className="gi-subtext">
            Choose a course to sponsor — we will place your gift where it is needed most.
          </p>
        </div>
        <div className="dn-course-grid">
          {courses.map((c) => (
            <button
              key={c.title}
              type="button"
              className={`dn-course-card ${cause === c.title ? "active" : ""}`}
              onClick={() => {
                setCause(c.title);
                document.getElementById("give").scrollIntoView({ behavior: "smooth" });
              }}
            >
              <span aria-hidden="true"><FontAwesomeIcon icon={c.icon} /></span>
              <strong>{c.title}</strong>
              <small>{c.cost} per learner</small>
            </button>
          ))}
        </div>
      </section>
    </>
  );
};

export default Donate;