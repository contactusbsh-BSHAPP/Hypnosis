import React from "react";
import "./RoleSelection.css";
import { useNavigate } from "react-router-dom";

const RoleSelection: React.FC = () => {
  const navigate = useNavigate();

  const handleNavigation = (role: string) => {
    navigate("/login", { state: { role } });
  };

  return (
    <main className="role-container">
      <div className="role-card">
        {/* Logo Section */}
        <header className="logo-wrapper">
          <img
            src="/src/assets/logo-1.png"
            alt="Blessings School of Hypnosis"
            className="main-logo"
          />
        </header>

        {/* Heading */}
        <section className="text-center">
          <h1 className="role-title">How would you like to continue?</h1>
        </section>

        {/* Path Options */}
        <div className="options-grid">
          <button 
            className="role-option-btn"
            onClick={() => handleNavigation("hypnosis")}
            aria-label="Continue with Hypnosis"
          >
            <div className="btn-inner">
              <div className="icon-box">
                 <img src="/src/assets/astro.png" className="role-icon" alt="" />
              </div>
              <span className="role-label">HYPNOSIS</span>
            </div>
            <span className="arrow-icon">→</span>
          </button>

          <button 
            className="role-option-btn"
            onClick={() => handleNavigation("astro")}
            aria-label="Continue with Astrology"
          >
            <div className="btn-inner">
              <div className="icon-box">
                <img src="/src/assets/hypnosis.png" className="role-icon" alt="" />
              </div>
              <span className="role-label">ASTROLOGY</span>
            </div>
            <span className="arrow-icon">→</span>
          </button>
        </div>

        {/* Divider */}
        <div className="custom-divider">
          <span>or continue with</span>
        </div>

        {/* Social Login */}
        <footer className="social-footer">
          <button className="social-action-btn" aria-label="Sign in with Google">
            <img src="/src/assets/google.png" alt="Google" />
          </button>

          <button className="social-action-btn" aria-label="Sign in with Apple">
            <img src="/src/assets/apple.webp" alt="Apple" />
          </button>
        </footer>
      </div>
    </main>
  );
};

export default RoleSelection;