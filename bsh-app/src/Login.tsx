import React, { useState } from "react";
import "./Login.css";
import { useNavigate, useLocation } from "react-router-dom";
import { FiEye, FiEyeOff, FiArrowLeft, FiMail, FiLock } from "react-icons/fi";
import logo from "./assets/logo-1.png";

const Login: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Role based theme detection
  const role = location.state?.role || "hypnosis";
  const isAstro = role === "astro";

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) return;
    setIsLoading(true);
    
    // Simulate API Call
    setTimeout(() => {
      console.log("Login Data:", { email, password, role });
      setIsLoading(false);
      // navigate("/dashboard");
    }, 1500);
  };

  return (
    <div className={`login-wrapper ${isAstro ? "theme-astro" : "theme-hypnosis"}`}>
      
      {/* Back Button - Moved outside card for better UI */}
      <button className="nav-back-btn" onClick={() => navigate(-1)}>
        <FiArrowLeft /> Back
      </button>

      <div className="login-content">
        <div className="login-logo-section">
          <img src={logo} alt="logo" className="floating-logo" />
        </div>

        <div className="login-glass-card">
          <div className="card-header">
            <h2 className="login-heading">
              {isAstro ? "Vedic Astrology" : "Art Of Hypnosis"}
            </h2>
            <p className="login-sub">Welcome back! Please enter your details.</p>
          </div>

          <div className="form-group">
            <div className="input-wrapper">
              <FiMail className="input-icon" />
              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="input-wrapper">
              <FiLock className="input-icon" />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button 
                className="toggle-password" 
                onClick={() => setShowPassword(!showPassword)}
                type="button"
              >
                {showPassword ? <FiEyeOff /> : <FiEye />}
              </button>
            </div>
          </div>

          <div className="form-actions">
            <label className="remember-me">
              <input type="checkbox" /> <span>Remember me</span>
            </label>
            <span className="forgot-link" onClick={() => navigate("/forgot-password")}>
              Forgot Password?
            </span>
          </div>

          <button 
            className={`main-login-btn ${isLoading ? "loading" : ""}`} 
            onClick={handleLogin}
            disabled={isLoading}
          >
            {isLoading ? <div className="spinner"></div> : "Sign In"}
          </button>

          <p className="signup-footer">
            New here? <span onClick={() => navigate("/signup", { state: { role } })}>Create an Account</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;