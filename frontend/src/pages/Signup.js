import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const passwordRegex =
  /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d).{8,}$/;
const API_BASE_URL = process.env.REACT_APP_API_URL || "";

const Signup = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [formData, setFormData] = useState({
    country: "",
    firstName: "",
    lastName: "",
    countryRegion: "India",
    phone: "",
    email: "",
    password: "",
    confirmPassword: "",
    marketingConsent: false,
    analyticsConsent: false,
  });

  const handleChange = (e) => {
    const { id, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [id]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate password match
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    if (!passwordRegex.test(formData.password)) {
      alert(
        "The password must contain at least 8 characters including 1 number, 1 upper case letter and 1 lower case letter."
      );
      return;
    }

    try {
      const res = await fetch(`${API_BASE_URL}/api/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        alert("Account created successfully!");
        navigate("/");
      } else {
        alert(data.message || "Signup failed");
      }
    } catch (error) {
      console.error(error);
      alert("Server error");
    }
  };

  return (
    <div className="auth-split-page">
        <div className="auth-image-side">
          <img
            src="https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?w=1200&q=80"
            alt="Luxury luggage"
          />
        </div>
        <div className="auth-form-side">
          <div className="auth-form-container">
            <div className="auth-header">
              <h2>Create your ADRASTI account</h2>
              <p className="auth-subtitle">
                Already a member?{" "}
                <Link to="/login" className="inline-link">
                  Sign in
                </Link>
              </p>
            </div>

            <form className="auth-form auth-form-detailed" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="country">Country *</label>
                <select
                  id="country"
                  value={formData.country}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select...</option>
                  <option value="India">India</option>
                  <option value="USA">United States</option>
                  <option value="UK">United Kingdom</option>
                  <option value="UAE">United Arab Emirates</option>
                  <option value="Singapore">Singapore</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="firstName">First Name *</label>
                <input
                  id="firstName"
                  type="text"
                  value={formData.firstName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="lastName">Last Name *</label>
                <input
                  id="lastName"
                  type="text"
                  value={formData.lastName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="countryRegion">Country/Region *</label>
                <select
                  id="countryRegion"
                  value={formData.countryRegion}
                  onChange={handleChange}
                  required
                >
                  <option value="India">India</option>
                  <option value="USA">United States</option>
                  <option value="UK">United Kingdom</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="phone">Phone</label>
                <input
                  id="phone"
                  type="tel"
                  placeholder="Example: 232-232-2323"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address *</label>
                <input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="password">Password *</label>
                <div className="password-input-wrapper">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={formData.password}
                    onChange={handleChange}
                    required
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    👁️
                  </button>
                </div>
                <p className="password-help">
                  The password must contain at least 8 characters including 1
                  number, 1 upper case letter and 1 lower case letter.
                </p>
              </div>

              <div className="form-group">
                <label htmlFor="confirmPassword">Confirm Password *</label>
                <div className="password-input-wrapper">
                  <input
                    id="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  >
                    👁️
                  </button>
                </div>
              </div>

              <div className="form-group checkbox-group">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    id="marketingConsent"
                    checked={formData.marketingConsent}
                    onChange={handleChange}
                  />
                  <span>
                    I consent to receive marketing communications from ADRASTI,
                    including personalised email and online advertising, as
                    further described{" "}
                    <a href="#" className="inline-link">
                      here
                    </a>
                    .
                  </span>
                </label>
              </div>

              <div className="form-group checkbox-group">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    id="analyticsConsent"
                    checked={formData.analyticsConsent}
                    onChange={handleChange}
                  />
                  <span>
                    I consent to the analysis of my habits and preferences
                    (profiling) based on my interactions with ADRASTI and other
                    LVMH Maisons, as further described{" "}
                    <a href="#" className="inline-link">
                      here
                    </a>
                    .
                  </span>
                </label>
              </div>

              <button className="auth-submit-button" type="submit">
                CREATE ACCOUNT
              </button>

              <p className="form-note">
                Fields marked with * are mandatory.
              </p>

              <p className="privacy-note">
                Your personal data is processed by ADRASTI in accordance with the{" "}
                <a href="#" className="inline-link">
                  privacy policy
                </a>
                .
              </p>
            </form>
          </div>
        </div>
      </div>
  );
};

export default Signup;
