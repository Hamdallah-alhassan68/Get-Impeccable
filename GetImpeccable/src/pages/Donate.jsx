import React, { useState } from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faDiamond, faShopLock, faXmark, faStar } from "@fortawesome/free-solid-svg-icons";
import "./Contact.css";
import "./Donate.css";
import heroImage from "../assets/body2.jpg";
import imgLearner from "../assets/Apt mind1.jpg";
import imgCampaign from "../assets/slide1.jpg";
import imgDelegate from "../assets/Kenya Delegates.jpg";
import imgTools from "../assets/program1.jpg";
import imgAiCourse from "../assets/program1.jpg";
import imgBusinessCourse from "../assets/body2.jpg";
import imgAptMindCourse from "../assets/Apt mind1.jpg";
import imgMenstrualKit from "../assets/sdg5.jpg";
import submitForm from "../utils/api";
const donationAmounts = [5, 10, 25, 50, 100];

const impactPoints = [
  {
    image: imgLearner,
    title: "Sponsor a Learner",
    text: "$25 puts a young person in a life-changing class for a full program.",
  },
  {
    image: imgCampaign,
    title: "Fund a Campaign",
    text: "Support campaigns like the Annual Menstrual Health Campaign that reach thousands.",
  },
  {
    image: imgDelegate,
    title: "Power a Delegate",
    text: "Send a young leader to represent our movement at continental events.",
  },
  {
    image: imgTools,
    title: "Build Local Tools",
    text: "Help us produce journals, trackers, and digital resources that participants and young people use daily.",
  },
];

const courses = [
  { title: "AI Fundamentals", cost: "$15", image: imgAiCourse },
  { title: "Entrepreneurial Minds", cost: "$20", image: imgBusinessCourse },
  { title: "Apt Mind", cost: "$12", image: imgAptMindCourse },
  { title: "Menstrual Health Kit", cost: "$8", image: imgMenstrualKit },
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
            
          </div>
          <div className="about-hero-features">

          </div>
        </div>
      </section>

      {/* ================= 2. IMPACT ================= */}
      <section className="dn-section dn-section-white">
        <div className="gi-header">

          <h2 className="gi-title">What Your Gift Does</h2>
          <span className="gi-underline" aria-hidden="true"></span>
          
        </div>
        <div className="dn-impact-grid">
          {impactPoints.map((p) => (
            <div className="dn-impact-card" key={p.title}>
              <img src={p.image} alt="" loading="lazy" />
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
                  <label htmlFor="email">Email Address</label>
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
               Your details are safe. We use them only to complete your gift to Get Impeccable.
              </p>
            </form>
          )}
        </div>
      </section>

      
    </>
  );
};

export default Donate;