import React, { useState, useRef, useEffect } from "react";
import "./Signup.css";
import { useNavigate, useLocation } from "react-router-dom";
import { FiEye, FiEyeOff, FiArrowLeft, FiCheckCircle } from "react-icons/fi";

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dob: string;
  password: string;
}

interface CountryType {
  code: string;
  flag: string;
  name: string;
}

const COUNTRY_CODES: CountryType[] = [
  { code: "+91", flag: "🇮🇳", name: "India" },
  { code: "+1", flag: "🇺🇸", name: "USA" },
  { code: "+44", flag: "🇬🇧", name: "UK" },
  { code: "+971", flag: "🇦🇪", name: "UAE" },
];

const Signup: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  const role = location.state?.role || "hypnosis";
  const isAstro = role === "astro";

  const [form, setForm] = useState<FormData>({
    firstName: "", lastName: "", email: "", phone: "", dob: "", password: "",
  });
  
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [showPassword, setShowPassword] = useState(false);
  
  // ✅ FIXED: Initial state should be a single object, not the whole array
// Is line ko aise update karein:
const [countryCode, setCountryCode] = useState<CountryType>(COUNTRY_CODES[0]); 
  const [showDropdown, setShowDropdown] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [successAnim, setSuccessAnim] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState(0);

  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const calcPasswordStrength = (val: string) => {
    let score = 0;
    if (val.length >= 8) score++;
    if (/[A-Z]/.test(val)) score++;
    if (/[0-9]/.test(val)) score++;
    if (/[^A-Za-z0-9]/.test(val)) score++;
    return score;
  };

  const validate = (name: string, value: string) => {
    if (!value && name !== "lastName") return "Required";
    if (name === "email" && !/\S+@\S+\.\S+/.test(value)) return "Invalid Email";
    if (name === "phone" && value.length < 10) return "Min 10 digits";
    if (name === "password" && value.length < 6) return "Min 6 chars";
    return "";
  };

  const handleChange = (name: keyof FormData, value: string) => {
    const val = name === "phone" ? value.replace(/\D/g, "") : value;
    setForm(prev => ({ ...prev, [name]: val }));
    if (name === "password") setPasswordStrength(calcPasswordStrength(val));
    
    // Immediate validation if already touched
    if (touched[name]) {
      setErrors(prev => ({ ...prev, [name]: validate(name, val) }));
    }
  };

  const handleBlur = (name: string) => {
    setTouched(prev => ({ ...prev, [name]: true }));
    setErrors(prev => ({ ...prev, [name]: validate(name, form[name as keyof FormData]) }));
  };

  const handleSubmit = async () => {
    // Basic validation check before submit
    const newErrors: Partial<FormData> = {};
    Object.keys(form).forEach((key) => {
      const error = validate(key, form[key as keyof FormData]);
      if (error) newErrors[key as keyof FormData] = error;
    });

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setTouched(Object.keys(form).reduce((acc, key) => ({ ...acc, [key]: true }), {}));
      return;
    }

    setIsLoading(true);
    await new Promise(r => setTimeout(r, 1500));
    setIsLoading(false);
    setSuccessAnim(true);
    setTimeout(() => navigate("/dashboard"), 1500);
  };

  return (
    <div className={`signup-wrapper ${isAstro ? "astro-theme" : "hypno-theme"}`}>
      <div className="bg-blur-orbs">
        <div className="orb o-1"></div>
        <div className="orb o-2"></div>
      </div>

      <div className="signup-container">
        <header className="form-header">
          {/* <button className="back-circle" onClick={() => navigate(-1)}><FiArrowLeft /></button> */}
          <img src="/src/assets/logo-1.png" alt="Logo" className="logo-small" />
        </header>

        <div className={`form-card ${successAnim ? "success-state" : ""}`}>
          <div className="headline">
            <h1>{isAstro ? "Vedic Journey" : "Hypnosis Journey"}</h1>
            <p>Begin your {role} journey today</p>
          </div>

          <div className="input-grid">
            <div className="row">
              <div className={`input-box ${errors.firstName && touched.firstName ? "err" : ""}`}>
                <input 
                  type="text" 
                  placeholder="First Name" 
                  value={form.firstName} 
                  onChange={e => handleChange("firstName", e.target.value)} 
                  onBlur={() => handleBlur("firstName")} 
                />
              </div>
              <div className="input-box">
                <input 
                  type="text" 
                  placeholder="Last Name" 
                  value={form.lastName} 
                  onChange={e => handleChange("lastName", e.target.value)} 
                />
              </div>
            </div>

            <div className={`input-box ${errors.email && touched.email ? "err" : ""}`}>
              <input 
                type="email" 
                placeholder="Email Address" 
                value={form.email} 
                onChange={e => handleChange("email", e.target.value)} 
                onBlur={() => handleBlur("email")} 
              />
            </div>

            <div className={`phone-group ${errors.phone && touched.phone ? "err" : ""}`} ref={dropdownRef}>
              <div className="cc-selector" onClick={() => setShowDropdown(!showDropdown)}>
                <span>{countryCode.flag}</span>
                <span>{countryCode.code}</span>
              </div>
              <input 
                type="tel" 
                placeholder="Phone" 
                value={form.phone} 
                onChange={e => handleChange("phone", e.target.value)} 
                onBlur={() => handleBlur("phone")} 
              />
              
              {showDropdown && (
                <ul className="cc-dropdown">
                  {COUNTRY_CODES.map(c => (
                    <li key={c.code} onClick={() => { setCountryCode(c); setShowDropdown(false); }}>
                      <span className="drop-flag">{c.flag}</span>
                      <span className="drop-name">{c.name}</span>
                      <span className="drop-code">{c.code}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className={`input-box ${errors.dob && touched.dob ? "err" : ""}`}>
              <input 
                type="date" 
                value={form.dob} 
                onChange={e => handleChange("dob", e.target.value)} 
                onBlur={() => handleBlur("dob")}
              />
            </div>

            <div className={`input-box pass-box ${errors.password && touched.password ? "err" : ""}`}>
              <input 
                type={showPassword ? "text" : "password"} 
                placeholder="Password" 
                value={form.password} 
                onChange={e => handleChange("password", e.target.value)} 
                onBlur={() => handleBlur("password")} 
              />
              <button type="button" onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? <FiEyeOff /> : <FiEye />}
              </button>
              
              {form.password && (
                <div className="strength-indicator">
                  <div className="bar"><div className={`fill s-${passwordStrength}`}></div></div>
                  <span className="label-s">{["Weak", "Fair", "Good", "Strong"][passwordStrength - 1]}</span>
                </div>
              )}
            </div>
          </div>

          <button 
            className={`btn-submit ${isLoading ? "loading" : ""} ${successAnim ? "success" : ""}`} 
            onClick={handleSubmit} 
            disabled={isLoading || successAnim}
          >
            {successAnim ? (
              <span className="success-content"><FiCheckCircle /> Registered</span>
            ) : isLoading ? (
              <div className="spinner"></div>
            ) : (
              "Register Now"
            )}
          </button>

          <p className="bottom-txt">Already have an account? <span onClick={() => navigate("/login")}>Login</span></p>
        </div>
      </div>
    </div>
  );
};

export default Signup;