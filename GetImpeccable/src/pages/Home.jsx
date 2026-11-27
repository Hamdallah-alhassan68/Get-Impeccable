import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChildren, faEarthAfrica} from '@fortawesome/free-solid-svg-icons';
import { faPersonBurst} from '@fortawesome/free-solid-svg-icons';
 // or whichever icon you're using
import "./Home.css";
import Vision from "../component/Vision"
import Impact from "../component/Impact";
import Testimonials from "../component/Testimonial.jsx"
import Partners from "../component/Partners.jsx";
import { usePopup } from "../component/Popup";
import { IconUsers } from "../component/Icons";

// Your image imports
import slide1 from "../assets/slide1.jpg";
import slide2 from "../assets/slide2.jpg";
import slide3 from "../assets/slide3.jpg";
import slide4 from "../assets/slide4.jpg";
import slide5 from "../assets/slide5.jpg";
import slide6 from "../assets/slide6.jpg";
import video from "../assets/hero.mp4"
import body1 from "../assets/body1.jpg"
import body2 from "../assets/body2.jpg"
import body3 from "../assets/body3.jpg"
import body4 from "../assets/program1.jpg"


const slides = [
  {
    image: slide1,
    title: "BECOME",
    highlightTitle: "IMPECCABLE!",
    subtitle: "Transfroming career aspirations to realities.",
  },
  {
    image: slide2,
    title: "BECOME",
    highlightTitle: "IMPECCABLE!",
    subtitle: "You may think its impossible to get into that industry till you met us",
  },
  {
    image: slide3,
    title: "BECOME",
    highlightTitle: "IMPECCABLE!",
    subtitle: "Targeting career-seeking youths in underprivildge commmunites often limiting their ability to dream.",
  },
  {
    image: slide4,
    title: "BECOME",
    highlightTitle: "IMPECCABLE!",
    subtitle: " Beyond it all you become entrepenuerial.",
  },
  {
    image: slide5,
    title: "BECOME",
    highlightTitle: "IMPECCABLE!",
    subtitle: "You think beyond the walls of limitations and aim far beyong the skies",
  },
  {
    image: slide6,
    title: "BECOME",
    highlightTitle: "IMPECCABLE!",
    subtitle: "We have only just gean the movement. Know more today.",
  },
];

function Home() {
  const [current, setCurrent] = useState(0);
  const { openPopup } = usePopup();

  useEffect(() => {
    if (!sessionStorage.getItem("gi-ghana-popup")) {
      const t = setTimeout(() => {
        sessionStorage.setItem("gi-ghana-popup", "1");
        openPopup("incoming");
      }, 2500);
      return () => clearTimeout(t);
    }
  }, [openPopup]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
  <>
    <section className="hero-slider-section">
      {/* Background Image Slides Wrapper */}
      <div className="hero-slides-wrapper">
        {slides.map((slide, index) => {
          const isActive = index === current;
          // Only load the visible slide + the next one so the first page load
          // does not download all 6 full-size backgrounds at once (~20 MB).
          const shouldLoad = isActive || index === (current + 1) % slides.length;
          return (
            <div
              key={index}
              className={`hero-slide-bg ${isActive ? "active" : ""}`}
              style={shouldLoad ? { backgroundImage: `url(${slide.image})` } : undefined}
            />
          );
        })}
      </div>

      {/* 
        This Gradient Layer sits on top of the image. 
        It is heavy black on the left for text readability and fades to transparent on the right.
      */}
      <div className="hero-gradient-overlay" />
<div className="hero-white-panel" />

      {/* Content Container */}
      <div className="hero-slider-container">
        <div className="hero-text-panel">
          <h1 className="hero-title">
            {slides[current].title} <br />
            <span className="hero-highlight">{slides[current].highlightTitle}</span>
          </h1>
          <p className="hero-description">
            {slides[current].subtitle}
          </p>

          <div className="hero-action-buttons">
            <Link to="/opportunities" className="btn-primary-gold">
              Join Our Community <span className="arrow">→</span>
            </Link>
            <Link to="/program" className="btn-secondary-outline">
              Explore Our Programs <span className="arrow">→</span>
            </Link>
          </div>

          <div className="hero-features-footer">
            <span className="feature-item"><FontAwesomeIcon icon={faChildren}  className="icons"/> Youth-led.</span>
            <span className="feature-item"><FontAwesomeIcon icon={faPersonBurst} className="icons"/> Impact driven.</span>
            <span className="feature-item"><FontAwesomeIcon icon={faEarthAfrica} className="icons"/> Africa focused.</span>
          </div>
        </div>
      </div>

      {/* Slider Pagination Controls */}
      <div className="hero-pagination-dots">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`pagination-dot ${index === current ? "active" : ""}`}
            onClick={() => setCurrent(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
<div id="ostory">
        <h2 id="ourstory">Our Story</h2>

        <span className="overline"></span>

        <p className="mission-text">
         To empower career-seeking youth in remote African communities with the skills, exposure, and support needed to transition from learning to earning. 
        </p>
      </div>

      <section className="story-section" id="story">
        <div className="story-grid">
          <div className="story-content">
            <blockquote className="founder-quote">
              Get Impeccable began its first ever flagship progam: Artistic Impacts in July of 2024,
             designed to empower art-career seeking young people who have limited access to opportunities and platform needed to evolve.
             Since then, Get Impeccable has worked directly with young people ages 15 - 35 in the most dedicated way possible to ensure that their
             dreams are not killed by their community/ backgroung limitiations and stigmas.

              <br /><br />

         TAs of 2026, we developed our key ready to empower program: Career Accelerator Academy. 
            The Get Impeccable Career Accelerator Academy is a structured career-readiness program 
            that equips career-seeking youths aged 15 – 35 years in remote African communities 
            with the professional exposure needed to successfully transition into lifelong career growth opportunities.
            </blockquote>
          </div>

          <div className="video-container">
            {/* The source video is ~57 MB — preload="none" means it only
                downloads when the visitor presses play. */}
            <video controls preload="none" playsInline poster={body2}>
              <source src={video} type="video/mp4" />
            </video>
          </div>
        </div>
      </section>
      <Vision/>
      <Impact/>
       <section className="whatwedo" id="whatwedo">

      <div className="section-header">
        <h2>What We Do</h2>

        <span className="overline"></span>

        <p className="section-text">
          We bridge opportunity gaps through career readiness, digital empowerment, mentorship, and creativity.
        </p>
      </div>

      <div className="whatwedo-container">

        {/* PROGRAMS */}
        <div className="what-card">
          <img src={body1} alt="Programs" />

          <h3>Programs</h3>

          <p>
           Our flagship programs such as Career Accelerator Academy, Digital Unite, and Artistic Impacts, ensure that participants are holistically 
           equipped with the skills, exposure, and mindset needed to thrive in their chosen career pathways.

           Our Virtual Classes enable is reach a global reach.

           And with destigmatization community campaigns we ensure our participants have a better environment to blossom.

          </p>

          <Link to="/program">Learn More</Link>
        </div>

        {/* PRODUCTS */}
        <div className="what-card">
          <img src={body2} alt="Products" />

          <h3>Products</h3>

          <p>
            Innovative products such as the Periodic Maker and
            other community-focused solutions are designed to
            address real challenges underpriviledge communities.
          </p>

          <Link to="/product">Learn More</Link>
        </div>

        {/* PODCAST */}
        <div className="what-card">
          <img src={body3} alt="Podcast" />

          <h3>Podcast & Media</h3>

          <p>
            Through our YouTube podcast and digital media
            initiatives, we share inspiring stories, practical
            lessons, expert insights, and conversations that
            empower young people to learn and grow.
          </p>

          <Link to="/podcast">Learn More</Link>
        </div>

        {/* TRAININGS & CLASSES */}
        <div className="what-card">
          <img src={body4} alt="Training" />

          <h3>Training & Classes</h3>

          <p>
            Classes and trainings such as EC-Challenge,
            AI Fundamentals, Effective Research Guidance,
            Career Development and Financial Litracy
          </p>

          <Link to="/classes">Learn More</Link>
        </div>

      </div>

      <div className="view-more">
        <Link to="/program" className="view-btn">
          View More Programs →
        </Link>
      </div>

    </section>
    <Partners/>
     <Testimonials/> 
     
    </>
  );
}

export default Home;
