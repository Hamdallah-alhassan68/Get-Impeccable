import React from "react"; 
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSeedling, faEnvelope, faGlobe, faHandshake,faLocationDot, faSquareCheck, faDiamond, faCartShopping, faMicrophone, faBrain, faArrowDown, faShopLock, faXmark, faStar, faGraduationCap, faCampground, faMicrochip, faRocket, faBook, faComment, faFaceGrinStars, faDiagramSuccessor, faBell } from '@fortawesome/free-solid-svg-icons'; // or whichever icon you're using
import "./Partners.css"; 
import usiuLogo from "../assets/usiu-logo.png" 
import partner2 from "../assets/partner1.jpg"
import partner3 from "../assets/partner2.png"

const partners = 
[ 
    usiuLogo, 
    partner2, 
    partner3, 
]; 
const Partners = () => { 
    return ( 
    <section className="partners-section"> 
    <div className="partners-header"> 
        <span>OUR PARTNERS</span> 
        <h2> Together, We <strong>Make an Impact</strong> 
        </h2> <p> We are grateful to the organizations and institutions that support our journey. </p> </div> 
        <div className="partners-marquee"> 
            <div className="partners-track"> 
                {/* First set */} 
                {partners.map((logo, index) => ( 
                    <div className="partner-logo" key={`first-${index}`}> 
                    <img src={logo} alt="Partner logo" /> </div> 
                    ))}
                     {/* Duplicate set for seamless animation */} 
                     {partners.map((logo, index) => ( 
                        <div className="partner-logo" key={`second-${index}`}> 
                        
                        
                        
              <img src={logo} alt="Partner logo" /> </div> ))} </div> 
            </div> 
                       
                       
      </section> 
    ); 
  }; 
export default Partners;