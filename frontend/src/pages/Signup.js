import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { apiCall, setToken, setUser } from "../utils/api";

const passwordRegex =
  /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d).{8,}$/;

const Signup = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [verificationToken, setVerificationToken] = useState("");
  const [showVerificationPrompt, setShowVerificationPrompt] = useState(false);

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
    setError("");

    // Validate password match
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (!passwordRegex.test(formData.password)) {
      setError(
        "The password must contain at least 8 characters including 1 number, 1 upper case letter and 1 lower case letter."
      );
      return;
    }

    setLoading(true);

    try {
      const { data } = await apiCall("/api/signup", {
        method: "POST",
        body: JSON.stringify({
          email: formData.email,
          password: formData.password,
          firstName: formData.firstName,
          lastName: formData.lastName,
          phone: formData.phone,
          country: formData.country,
        }),
      });

      if (data.token && data.user) {
        setToken(data.token);
        setUser({
          id: data.user.id,
          email: data.user.email,
          firstName: data.user.firstName,
          lastName: data.user.lastName,
          phone: data.user.phone,
          country: data.user.country,
          isEmailVerified: data.user.isEmailVerified,
        });

        // Store verification token for dev mode
        if (data.devEmailVerificationToken) {
          setVerificationToken(data.devEmailVerificationToken);
          setShowVerificationPrompt(true);
        } else {
          setShowVerificationPrompt(true);
        }
      }
    } catch (err) {
      console.error(err);
      setError(err.message || "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyEmail = async () => {
    try {
      await apiCall(`/api/verify-email/${verificationToken}`, {
        method: "GET",
      });
      setShowVerificationPrompt(false);
      navigate("/profile");
    } catch (err) {
      setError("Verification failed: " + err.message);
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

            {showVerificationPrompt && (
              <div
                style={{
                  padding: "1.2rem",
                  marginBottom: "1rem",
                  backgroundColor: "#e8f5e9",
                  color: "#2e7d32",
                  borderRadius: "2px",
                  fontSize: "0.9rem",
                }}
              >
                <p>
                  <strong>Verification email sent!</strong> Check your email and click the verification link, or use the button below to verify immediately.
                </p>
                {verificationToken && (
                  <button
                    type="button"
                    onClick={handleVerifyEmail}
                    style={{
                      marginTop: "0.5rem",
                      padding: "0.5rem 1rem",
                      backgroundColor: "#2e7d32",
                      color: "white",
                      border: "none",
                      borderRadius: "2px",
                      cursor: "pointer",
                      fontSize: "0.8rem",
                    }}
                  >
                    Verify Now
                  </button>
                )}
              </div>
            )}

            {error && (
              <div
                style={{
                  padding: "0.8rem",
                  marginBottom: "1rem",
                  backgroundColor: "#fee",
                  color: "#c33",
                  borderRadius: "2px",
                  fontSize: "0.85rem",
                }}
              >
                {error}
              </div>
            )}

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

              <button className="auth-submit-button" type="submit" disabled={loading}>
                {loading ? "CREATING ACCOUNT..." : "CREATE ACCOUNT"}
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
