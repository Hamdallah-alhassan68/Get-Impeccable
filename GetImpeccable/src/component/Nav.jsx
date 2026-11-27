import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import logo from '../assets/logo-transparent.png';
import './Nav.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  // "null" | "about" | "get-involved" | "what-we-do"
  const [dropdownOpen, setDropdownOpen] = useState(null);
  const aboutDropdownRef = useRef(null);
  const involvedDropdownRef = useRef(null);
  const whatWeDoRef = useRef(null);
  const mobileMenuRef = useRef(null);
  const menuToggleRef = useRef(null);

  // Track current route for dynamic active links
  const location = useLocation();

  const toggleMenu = () => setIsOpen(!isOpen);

  const closeMenus = () => {
    setIsOpen(false);
    setDropdownOpen(null);
  };

  useEffect(() => {
    if (!dropdownOpen) return;

    const onDocClick = (e) => {
      const inAbout =
        aboutDropdownRef.current && aboutDropdownRef.current.contains(e.target);
      const inInvolved =
        involvedDropdownRef.current &&
        involvedDropdownRef.current.contains(e.target);
      const inWhatWeDo =
        whatWeDoRef.current && whatWeDoRef.current.contains(e.target);
      if (!inAbout && !inInvolved && !inWhatWeDo) {
        setDropdownOpen(null);
      }
    };
    const onKey = (e) => {
      if (e.key === 'Escape') setDropdownOpen(null);
    };

    document.addEventListener('click', onDocClick);
    document.addEventListener('keydown', onKey);

    return () => {
      document.removeEventListener('click', onDocClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [dropdownOpen]);

  /* Close the mobile menu when the user clicks anywhere outside it. */
  useEffect(() => {
    if (!isOpen) return;

    const onDocClick = (e) => {
      const inMenu =
        mobileMenuRef.current && mobileMenuRef.current.contains(e.target);
      const inToggle =
        menuToggleRef.current && menuToggleRef.current.contains(e.target);
      if (!inMenu && !inToggle) {
        setIsOpen(false);
      }
    };

    document.addEventListener('click', onDocClick);

    return () => {
      document.removeEventListener('click', onDocClick);
    };
  }, [isOpen]);

  // Highlight the dropdown label when we are on one of its pages
  const aboutActive = ['/about', '/team', '/milestones'].includes(location.pathname);
  const involvedActive = ['/partner', '/delegate', '/classes'].includes(location.pathname);
  const whatWeDoActive = ['/program', '/product', '/podcast'].includes(location.pathname);

  return (
    <header className="navbar-header">
      <div className="navbar-container">
        {/* Logo Section */}
        <Link to="/" className="navbar-logo" onClick={closeMenus} aria-label="Get Impeccable home">
          <img src={logo} alt="logo" className="logoimg" />
          <div className="logo-text">
            <span className="logo-title">GET IMPECCABLE</span>
            <span className="logo-subtitle">Growth is default</span>
          </div>
        </Link>

        {/* Hamburger Menu for Mobile */}
        <button className="menu-toggle" onClick={toggleMenu} aria-label="Toggle navigation" ref={menuToggleRef}>
          <span className={`bar ${isOpen ? 'open' : ''}`}></span>
          <span className={`bar ${isOpen ? 'open' : ''}`}></span>
          <span className={`bar ${isOpen ? 'open' : ''}`}></span>
        </button>

        {/* Navigation Links */}
        <div className="navbar-right">
          <nav className={`navbar-links ${isOpen ? 'active' : ''}`} ref={mobileMenuRef}>
            {/* Dynamic Active Class for Home */}
            <Link 
              to="/" 
              className={`nav-item ${location.pathname === '/' ? 'active' : ''}`} 
              onClick={closeMenus}
            >
              Home
            </Link>

            {/* About Us dropdown */}
            <div className="nav-dropdown" ref={aboutDropdownRef}>
              <button
                type="button"
                className={`nav-dropdown-toggle ${aboutActive ? 'active' : ''}`}
                onClick={() => setDropdownOpen(dropdownOpen === 'about' ? null : 'about')}
                aria-haspopup="true"
                aria-expanded={dropdownOpen === 'about'}
              >
                About Us  <svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="#DDA112">
                    <path d="M480-344 240-584l56-56 184 184 184-184 56 56-240 240Z"/>
                  </svg>
              </button>
              <div className={`nav-dropdown-menu ${dropdownOpen === 'about' ? 'open' : ''}`}>
                <Link to="/about" className="nav-dropdown-item" onClick={closeMenus}>About Us</Link>
                <Link to="/team" className="nav-dropdown-item" onClick={closeMenus}>Meet Our Team</Link>
                <Link to="/milestones" className="nav-dropdown-item" onClick={closeMenus}>Our Milestones</Link>
              </div>
            </div>

            {/* Get Involved dropdown */}
            <div className="nav-dropdown" ref={involvedDropdownRef}>
              <button
                type="button"
                className={`nav-dropdown-toggle ${involvedActive ? 'active' : ''}`}
                onClick={() => setDropdownOpen(dropdownOpen === 'get-involved' ? null : 'get-involved')}
                aria-haspopup="true"
                aria-expanded={dropdownOpen === 'get-involved'}
              >
                Get Involved  <svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="#DDA112">
                    <path d="M480-344 240-584l56-56 184 184 184-184 56 56-240 240Z"/>
                  </svg>
              </button>
              <div className={`nav-dropdown-menu ${dropdownOpen === 'get-involved' ? 'open' : ''}`}>
                <Link to="/partner" className="nav-dropdown-item" onClick={closeMenus}>Partner With Us</Link>
                <Link to="/delegate" className="nav-dropdown-item" onClick={closeMenus}>Become a Delegate</Link>
                <Link to="/classes" className="nav-dropdown-item" onClick={closeMenus}>Take a Class</Link>
              </div>
            </div>

            {/* What We Do dropdown */}
            <div className="nav-dropdown" ref={whatWeDoRef}>
              <button
                type="button"
                className={`nav-dropdown-toggle ${whatWeDoActive ? 'active' : ''}`}
                onClick={() => setDropdownOpen(dropdownOpen === 'what-we-do' ? null : 'what-we-do')}
                aria-haspopup="true"
                aria-expanded={dropdownOpen === 'what-we-do'}
              >
                What We Do  <svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="#DDA112">
                    <path d="M480-344 240-584l56-56 184 184 184-184 56 56-240 240Z"/>
                  </svg>
              </button>
              <div className={`nav-dropdown-menu ${dropdownOpen === 'what-we-do' ? 'open' : ''}`}>
                <Link to="/product" className="nav-dropdown-item" onClick={closeMenus}>Product</Link>
                <Link to="/podcast" className="nav-dropdown-item" onClick={closeMenus}>Podcast</Link>
                <Link to="/program" className="nav-dropdown-item" onClick={closeMenus}>Program</Link>
              </div>
            </div>
            <Link to="/opportunities" className="nav-item" onClick={closeMenus}>Opportunities</Link>
            <Link to="/contact" className="nav-item" onClick={closeMenus}>Contact Us</Link>
            
            {/* Mobile CTA Button */}
            <Link to="/donate" className="nav-cta-mobile" onClick={closeMenus}>Donate</Link>
          </nav>

          {/* Desktop CTA Button */}
          <div className="navbar-cta-desktop">
            <Link to="/donate" className="cta-button">Donate</Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;