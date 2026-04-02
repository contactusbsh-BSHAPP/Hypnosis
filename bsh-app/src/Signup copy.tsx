import React, { useState, useRef, useEffect } from "react";
import "./Signup.css";
import { useNavigate, useLocation } from "react-router-dom";

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dob: string;
  password: string;
}

interface FormErrors {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  dob?: string;
  password?: string;
}

const COUNTRY_CODES = [
  { code: "+91", flag: "🇮🇳", name: "India" },
  { code: "+1",  flag: "🇺🇸", name: "USA" },
  { code: "+44", flag: "🇬🇧", name: "UK" },
  { code: "+61", flag: "🇦🇺", name: "Australia" },
  { code: "+971",flag: "🇦🇪", name: "UAE" },
];

const Signup: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const role = location.state?.role || "hypnosis";

  const [form, setForm] = useState<FormData>({
    firstName: "", lastName: "", email: "",
    phone: "", dob: "", password: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [showPassword, setShowPassword] = useState(false);
  const [countryCode, setCountryCode] = useState(COUNTRY_CODES[0]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [successAnim, setSuccessAnim] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState(0);
  const [mounted, setMounted] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const calcPasswordStrength = (val: string): number => {
    let score = 0;
    if (val.length >= 8) score++;
    if (/[A-Z]/.test(val)) score++;
    if (/[0-9]/.test(val)) score++;
    if (/[^A-Za-z0-9]/.test(val)) score++;
    return score;
  };

  const validate = (name: string, value: string): string => {
    switch (name) {
      case "firstName":
      case "lastName":
        return value.trim().length < 2 ? "Minimum 2 characters required" : "";
      case "email":
        return !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? "Enter a valid email address" : "";
      case "phone":
        return !/^\d{7,15}$/.test(value.replace(/\s/g, "")) ? "Enter a valid phone number" : "";
      case "dob": {
        if (!value) return "Date of birth is required";
        const d = new Date(value);
        const age = (Date.now() - d.getTime()) / (1000 * 60 * 60 * 24 * 365.25);
        return age < 5 ? "Enter a valid date of birth" : "";
      }
      case "password":
        return value.length < 6 ? "Password must be at least 6 characters" : "";
      default:
        return "";
    }
  };

  const handleChange = (name: string, value: string) => {
    setForm(prev => ({ ...prev, [name]: value }));
    if (name === "password") setPasswordStrength(calcPasswordStrength(value));
    if (touched[name]) {
      setErrors(prev => ({ ...prev, [name]: validate(name, value) }));
    }
  };

  const handleBlur = (name: string) => {
    setTouched(prev => ({ ...prev, [name]: true }));
    setErrors(prev => ({ ...prev, [name]: validate(name, form[name as keyof FormData]) }));
  };

  const handleSubmit = async () => {
    const allTouched: Record<string, boolean> = {};
    const newErrors: FormErrors = {};
    (Object.keys(form) as (keyof FormData)[]).forEach(k => {
      allTouched[k] = true;
      const e = validate(k, form[k]);
      if (e) newErrors[k] = e;
    });
    setTouched(allTouched);
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setIsLoading(true);
    await new Promise(r => setTimeout(r, 1800));
    setIsLoading(false);
    setSuccessAnim(true);
    setTimeout(() => navigate("/dashboard"), 1200);
  };

  const strengthLabels = ["", "Weak", "Fair", "Good", "Strong"];
  const strengthColors = ["", "#ef4444", "#f97316", "#eab308", "#22c55e"];

  const InputField = ({
    label, name, type = "text", placeholder, children
  }: {
    label: string; name: string; type?: string;
    placeholder?: string; children?: React.ReactNode;
  }) => (
    <div className={`field-wrap ${touched[name] && errors[name as keyof FormErrors] ? "has-error" : touched[name] ? "is-valid" : ""}`}>
      <label className="field-label">{label}</label>
      <div className="field-inner">
        {children ?? (
          <input
            type={type}
            placeholder={placeholder}
            value={form[name as keyof FormData]}
            onChange={e => handleChange(name, e.target.value)}
            onBlur={() => handleBlur(name)}
            className="field-input"
            autoComplete="off"
          />
        )}
        <span className="valid-check">{touched[name] && !errors[name as keyof FormErrors] && "✓"}</span>
      </div>
      {touched[name] && errors[name as keyof FormErrors] && (
        <p className="error-msg">⚠ {errors[name as keyof FormErrors]}</p>
      )}
    </div>
  );

  return (
    <div className={`signup-container ${mounted ? "mounted" : ""}`}>
      {/* Animated BG orbs */}
      <div className="bg-orb orb1" />
      <div className="bg-orb orb2" />
      <div className="bg-orb orb3" />

      {/* Logo */}
      <div className="top-logo">
        <img src="/src/assets/logo-1.png" alt="Blessings School of Hypnosis" />
      </div>

      {/* Card */}
      <div className={`signup-card ${successAnim ? "success-pop" : ""}`}>
        <button className="back-btn" onClick={() => navigate(-1)} aria-label="Go back">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>

        <h2 className="heading">
          {role === "astro" ? "Astrology Sign Up" : "Astrology Sign Up"}
        </h2>
        <p className="sub">
          Already have an account?{" "}
          <span className="login-link" onClick={() => navigate("/login")}>Login</span>
        </p>

        {/* Name Row */}
        <div className="name-row">
          <InputField label="First Name" name="firstName" placeholder="First name" />
          <InputField label="Last Name" name="lastName" placeholder="Last name" />
        </div>

        {/* Email */}
        <InputField label="Email" name="email" type="email" placeholder="you@example.com" />

        {/* Phone */}
        <div className={`field-wrap ${touched.phone && errors.phone ? "has-error" : touched.phone ? "is-valid" : ""}`}>
          <label className="field-label">Phone Number</label>
          <div className="field-inner phone-inner">
            <div className="country-select" ref={dropdownRef}>
              <button
                type="button"
                className="country-btn"
                onClick={() => setShowDropdown(v => !v)}
              >
                <span>{countryCode.flag}</span>
                <span className="cc-text">{countryCode.code}</span>
                <svg className={`chevron ${showDropdown ? "open" : ""}`} width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="6 9 12 15 18 9"/></svg>
              </button>
              {showDropdown && (
                <ul className="country-dropdown">
                  {COUNTRY_CODES.map(c => (
                    <li key={c.code} onClick={() => { setCountryCode(c); setShowDropdown(false); }}
                      className={c.code === countryCode.code ? "active" : ""}>
                      <span>{c.flag}</span> <span>{c.name}</span> <span className="cc-dim">{c.code}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <input
              type="tel"
              className="field-input phone-input"
              placeholder="Phone number"
              value={form.phone}
              onChange={e => handleChange("phone", e.target.value.replace(/\D/g, ""))}
              onBlur={() => handleBlur("phone")}
              maxLength={15}
            />
            <span className="valid-check">{touched.phone && !errors.phone && "✓"}</span>
          </div>
          {touched.phone && errors.phone && <p className="error-msg">⚠ {errors.phone}</p>}
        </div>

        {/* DOB */}
        <div className={`field-wrap ${touched.dob && errors.dob ? "has-error" : touched.dob ? "is-valid" : ""}`}>
          <label className="field-label">Date of Birth</label>
          <div className="field-inner">
            <input
              type="date"
              className="field-input date-input"
              value={form.dob}
              onChange={e => handleChange("dob", e.target.value)}
              onBlur={() => handleBlur("dob")}
              max={new Date().toISOString().split("T")[0]}
            />
            <span className="valid-check">{touched.dob && !errors.dob && "✓"}</span>
          </div>
          {touched.dob && errors.dob && <p className="error-msg">⚠ {errors.dob}</p>}
        </div>

        {/* Password */}
        <div className={`field-wrap ${touched.password && errors.password ? "has-error" : touched.password ? "is-valid" : ""}`}>
          <label className="field-label">Set Password</label>
          <div className="field-inner">
            <input
              type={showPassword ? "text" : "password"}
              className="field-input"
              placeholder="Min. 6 characters"
              value={form.password}
              onChange={e => handleChange("password", e.target.value)}
              onBlur={() => handleBlur("password")}
            />
            <button type="button" className="eye-btn" onClick={() => setShowPassword(v => !v)} tabIndex={-1}>
              {showPassword ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
              )}
            </button>
          </div>
          {form.password && (
            <div className="strength-bar">
              {[1,2,3,4].map(i => (
                <div key={i} className="strength-segment"
                  style={{ background: i <= passwordStrength ? strengthColors[passwordStrength] : "#e5e7eb" }} />
              ))}
              <span className="strength-label" style={{ color: strengthColors[passwordStrength] }}>
                {strengthLabels[passwordStrength]}
              </span>
            </div>
          )}
          {touched.password && errors.password && <p className="error-msg">⚠ {errors.password}</p>}
        </div>

        {/* Submit */}
        <button
          className={`register-btn ${isLoading ? "loading" : ""} ${successAnim ? "success" : ""}`}
          onClick={handleSubmit}
          disabled={isLoading || successAnim}
        >
          {successAnim ? (
            <span className="btn-success">✓ Registered!</span>
          ) : isLoading ? (
            <span className="btn-spinner" />
          ) : (
            "Register"
          )}
        </button>
      </div>
    </div>
  );
};

export default Signup;