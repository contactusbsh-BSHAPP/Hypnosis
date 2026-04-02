import React, { useState } from "react";
import "./ForgotPassword.css";
import { useNavigate } from "react-router-dom";
import { FiArrowLeft, FiMail, FiCheckCircle } from "react-icons/fi";
import logo from "./assets/logo-1.png";

const ForgotPassword: React.FC = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [touched, setTouched] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const validateEmail = (value: string) => {
    if (!value) return "Email is required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return "Enter a valid email";
    return "";
  };

  const handleSubmit = async () => {
    setTouched(true);
    const err = validateEmail(email);
    setError(err);
    if (err) return;

    setIsLoading(true);
    // Future: API Call integration
    await new Promise((r) => setTimeout(r, 1500));
    setIsLoading(false);
    setSuccess(true);
  };

  return (
    <div className="fp-wrapper">
      {/* Background Orbs for Premium Look */}
      <div className="fp-bg-orb fp-orb-1"></div>
      <div className="fp-bg-orb fp-orb-2"></div>

      <div className="fp-container">
        <div className="fp-logo-area">
          <img src={logo} alt="Logo" className="fp-main-logo" />
        </div>

        <div className={`fp-glass-card ${success ? "success-mode" : ""}`}>
          <button className="fp-nav-back" onClick={() => navigate("/login")} title="Back to Login">
            <FiArrowLeft />
          </button>

          {!success ? (
            <>
              <div className="fp-header-text">
                <h2 className="fp-heading">Forgot Password</h2>
                <p className="fp-sub">
                  Enter your registered email to receive a secure reset link.
                </p>
              </div>

              <div className={`fp-input-group ${touched && error ? "has-error" : ""}`}>
                <div className="fp-input-container">
                  <FiMail className="fp-input-icon" />
                  <input
                    type="email"
                    placeholder="name@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onBlur={() => {
                      setTouched(true);
                      setError(validateEmail(email));
                    }}
                  />
                </div>
                {touched && error && <p className="fp-error-msg">{error}</p>}
              </div>

              <button className={`fp-main-btn ${isLoading ? "loading" : ""}`} onClick={handleSubmit} disabled={isLoading}>
                {isLoading ? <div className="fp-spinner"></div> : "Send Reset Link"}
              </button>
            </>
          ) : (
            <div className="fp-success-view">
              <div className="fp-success-icon">
                <FiCheckCircle />
              </div>
              <h3>Email Sent!</h3>
              <p>We've sent a recovery link to <strong>{email}</strong>. Please check your inbox or spam folder.</p>
              <button className="fp-outline-btn" onClick={() => setSuccess(false)}>
                Try another email
              </button>
            </div>
          )}

          <div className="fp-footer">
            <p>Remembered your password? <span onClick={() => navigate("/login")}>Login here</span></p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;