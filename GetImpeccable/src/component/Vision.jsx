import React from "react";
import "./Vision.css";
import Vision from "../assets/vision.jpg"
import Misiion from "../assets/body3.jpg"
import Motto from "../assets/motto.jpg"

const WhyGetImpeccable = () => {
  return (
    <div className="body">
    <section className="aboutus" id="aboutus">
      <div id="ostory">
        <h2 id="ourstory">Why Get Impeccable</h2>

        <span className="overline"></span>

        <p className="mission-text">
          Empowering girls through education, mentorship, innovation, and
          opportunities in STEAM to help them grow confidently, lead boldly,
          and achieve their full potential.
        </p>
      </div>

      <div className="aboutus-container">

        {/* Vision */}
        <div className="about-box">
          <img
            src={Vision}
            alt="Vision"
          />

          <h2>Our Vision</h2>

          <p>
           To nurture an inclusive ecosystem that enables African youth to thrive, strengthen leadership capacity, and enhance economic and social well-being of society.
          </p>

          <i className="bx bx-right-arrow-alt"></i>
        </div>

        {/* Mission */}
        <div className="about-box">
          <img
            src={Misiion}
            alt="Community empowerment"
          />

          <h2>Our Mission</h2>

          <p>
            To enhance the life skills of young Africans using 4 pillars of Growth: self-improvement, relationship management, career success and financial growth.
          </p>

          <i className="bx bx-right-arrow-alt"></i>
        </div>

        {/* Impact */}
        <div className="about-box">
          <img
            src={Motto}
            alt="Community impact"
          />

          <h2>Motto & Slogan</h2>

          <p>
            Motto: Growth is default
          </p>
          <p>
           Slogan: Where African youths grow, thrive, lead and belong.
          </p>

          <i className="bx bx-right-arrow-alt"></i>
        </div>

      </div>
    </section>
    </div>
  );
};

export default WhyGetImpeccable;