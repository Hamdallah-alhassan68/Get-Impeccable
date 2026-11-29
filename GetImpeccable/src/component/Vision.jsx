import React from "react";
import "./Vision.css";
import Vision from "../assets/vision.jpg"
import Misiion from "../assets/body3.jpg"
import Motto from "../assets/motto.jpg"
import slide1 from "../assets/slide1.jpg"
import slide2 from "../assets/slide2.jpg"
import slide6 from "../assets/slide6.jpg"
import slide7 from "../assets/slide7.jpg"

const WhyGetImpeccable = () => {
  return (
    <div className="body">
    <section className="aboutus" id="aboutus">
      <div id="ostory">
        <h2 id="ourstory">Our Vision, Mission &amp; Motto</h2>

        <span className="overline"></span>

       
      </div>

      <div className="aboutus-container">

        {/* Vision */}
        <div className="about-box">
          <img
            src={slide1}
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
            src={slide6}
            alt="Community impact"
          />

          <h2>Motto & Slogan</h2>

          <p>
            Motto: Growth is default
          </p>
          <p>
           Slogan: Where African young people grow, thrive, lead, and belong.
          </p>

          <i className="bx bx-right-arrow-alt"></i>
        </div>

      </div>
    </section>
    </div>
  );
};

export default WhyGetImpeccable;