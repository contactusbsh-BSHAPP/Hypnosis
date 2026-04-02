import React from "react";
import "./AstroPradeepKumar.css";
import { FaHome, FaBook, FaVideo, FaUserGraduate } from "react-icons/fa";
import { BsGrid3X3GapFill } from "react-icons/bs";

const AstroPradeepKumar: React.FC = () => {
  return (
    <div className="astro-page">
      {/* Header */}
      <header className="astro-header sticky-top">
        <div className="container-fluid d-flex justify-content-between align-items-center px-lg-4 px-3 py-2">
          <div className="logo">
            <img src="src/assets/logo.png" alt="logo" className="logo-img" />
          </div>

          <div className="d-flex align-items-center gap-3">
            <button className="btn hypnosis-btn d-none d-md-block">HYPNOSIS</button>
            <div className="menu-icon">
              <BsGrid3X3GapFill />
            </div>
            <img src="src/assets/profile.jpg" className="profile-circle" alt="User" />
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="container hero-container py-lg-5 py-4">
        <div className="row align-items-center flex-column-reverse flex-lg-row">
          
          {/* LEFT CONTENT */}
          <div className="col-lg-6 text-center text-lg-start mt-4 mt-lg-0">
            <div className="tagline-wrapper">
              <span className="tagline">ANCIENT WISDOM • MODERN SCIENCE</span>
            </div>

            <h1 className="mt-3 main-heading">
              Master Your <br />
              <span className="highlight">Karmic Energy</span>
            </h1>

            <p className="desc mt-3">
              Get clarity in love, career, marriage, and life decisions with <b>25+ years</b> of trusted Vedic Astrology experience by <b>Astro Pradeep Kumar</b>.
            </p>

            <div className="trust-badge mt-2">
              <p className="small-text">
                ⭐ Trusted by thousands across India • 100% Confidential
              </p>
            </div>

            {/* Action Buttons */}
            <div className="mt-4 action-btns">
              <button className="btn kundli-btn">Get Free Kundli</button>
              <button className="btn consult-btn">Book Consultation</button>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="col-lg-6 text-center">
            <div className="banner-wrapper">
              <img
                src="src/assets/vedic-astro.jpeg"
                alt="vedic astrology"
                className="img-fluid hero-img"
              />
            </div>
          </div>
        </div>
      </main>

      {/* Bottom Nav (Mobile Only) */}
      <nav className="bottom-nav d-flex d-lg-none">
        <div className="nav-item active"><FaHome /> <span>Home</span></div>
        <div className="nav-item"><FaBook /> <span>Courses</span></div>
        <div className="nav-item"><FaVideo /> <span>Live</span></div>
        <div className="nav-item"><FaUserGraduate /> <span>Webinar</span></div>
      </nav>
    </div>
  );
};

export default AstroPradeepKumar;