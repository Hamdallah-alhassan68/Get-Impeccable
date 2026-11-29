import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./Home.css";
import Impact from "../component/Impact";
import Testimonials from "../component/Testimonial.jsx"
import Partners from "../component/Partners.jsx";
import { usePopup } from "../component/Popup";

// Your image imports
import slide1 from "../assets/slide1.jpg";
import slide6 from "../assets/slide6.jpg";
import slide7 from "../assets/slide7.jpg";
import slide2 from "../assets/slide2.jpg";
import video from "../assets/hero.mp4"
import heroPoster from "../assets/hero.png";
import body1 from "../assets/body1.jpg"
import body2 from "../assets/body2.jpg"
import body3 from "../assets/body3.jpg"
import body4 from "../assets/program1.jpg"
import podcast from "../assets/podcast.png"
import periodic from "../assets/periodic.jpg"

  
const slides = [
  {
    video: true,
    title: "BECOME",
    highlightTitle: "IMPECCABLE!",
    subtitle: "Empowering young Africans to discover their potential, grow their skills and create impact in their communities.",
  },
  {
    image: slide6,
    title: "BECOME",
    highlightTitle: "IMPECCABLE!",
    subtitle: "We have only just begun the movement. Learn more today.",
  },
];

const whyItems = [
  {
    text: "You become nurtured to explore your dream career.",
    image: slide7,
    alt: "Young women attending a skills workshop",
  },
  {
    text: "You become an asset poised for socioeconomic change.",
    image: body2,
    alt: "Young people taking part in a community workshop",
  },
  {
    text: "You gain better emotional intelligence to collaborate.",
    image: body3,
    alt: "Participants reaching their hands together in a teamwork gesture",
  },
  {
    text: "You understand and gain the language of entrepreneurship.",
    image: slide1,
    alt: "A woman speaking at an event beside a projector screen",
  },
  {
    text: "You realize you just need a better you to be a better professional.",
    image: body4,
    alt: "Young participants standing together during a program",
  },
  {
    text: "Bridge the gap between learning and earning.",
    image: slide6,
    alt: "Get Impeccable podcast conversation",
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
              style={shouldLoad && slide.image ? { backgroundImage: `url(${slide.image})` } : undefined}
            >
              {shouldLoad && slide.video && (
                <video
                  className="hero-slide-video"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="auto"
                  poster={heroPoster}
                  aria-hidden="true"
                >
                  <source src={video} type="video/mp4" />
                </video>
              )}
            </div>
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
            <Link to="/program" className="btn-secondary-outline">
              Explore Our Programs <span className="arrow">→</span>
            </Link>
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
              Get Impeccable launched its first flagship program, Artistic Impacts, in July 2024.
              It was designed to empower young people pursuing careers in the arts who have limited access
              to opportunities and the platforms needed to develop. Since then, Get Impeccable has worked
              directly with young people aged 15–35 to help ensure that their dreams are not limited by
              community barriers or stigmas.

              <br /><br />

            In 2026, we developed our flagship Career Accelerator Academy.
            The Get Impeccable Career Accelerator Academy is a structured career-readiness program 
            that equips career-seeking young people aged 15–35 in remote African communities
            with the professional exposure needed to successfully transition into lifelong career growth opportunities.
            </blockquote>
          </div>

          <div className="video-container">
          <img src={body1} alt="Get Impeccable community members" />
          </div>
        </div>
      </section>
      <section className="home-why-section" aria-labelledby="home-why-title">
        <div className="home-why-header">
          <h2 id="home-why-title">Why Get Impeccable?</h2>
          <span className="overline" aria-hidden="true"></span>
          <p>We help young people build the confidence and capabilities to shape their futures.</p>
        </div>
        <ol className="home-why-list">
          {whyItems.map((item, index) => (
            <li key={item.text}>
              <div className="home-why-image-wrap">
                <img src={item.image} alt={item.alt} loading="lazy" decoding="async" />
                <span className="home-why-number" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <p>{item.text}</p>
            </li>
          ))}
        </ol>
      </section>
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
          <img src={slide2} alt="Programs" />

          <h3>Programs</h3>

          <p>
            Our flagship programs, including Career Accelerator Academy, Digital Unite, and Artistic Impacts,
            equip participants with the skills, exposure, and mindset needed to thrive in their chosen career paths.
            Through community destigmatization campaigns, we also help create supportive environments where young
            people can grow and succeed.
          </p>

          <Link to="/program">Learn More</Link>
        </div>

        {/* PRODUCTS */}
        <div className="what-card">
          <img src={periodic} alt="Products" />

          <h3>Products</h3>

          <p>
            Innovative products such as the Periodic Maker and
            other community-focused solutions are designed to
            address real challenges while promoting creativity
            and social impact.
          </p>

          <Link to="/product">Learn More</Link>
        </div>

        {/* PODCAST */}
        <div className="what-card">
          <img src={podcast} alt="Podcast" />

          <h3>Podcast & Media</h3>

          <p>
            Through our YouTube podcast and digital media
            initiatives, we share inspiring stories, practical
            lessons, expert insights, and conversations that
            empower young people to learn and grow.
          </p>

          <Link to="/podcast">Learn More</Link>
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
