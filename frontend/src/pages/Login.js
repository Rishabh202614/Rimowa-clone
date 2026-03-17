import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { apiCall, setToken, setUser } from "../utils/api";

const Login = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      const { data } = await apiCall("/api/login", {
        method: "POST",
        body: JSON.stringify(formData),
      });

      const { token, user } = data;

      if (token && user) {
        setToken(token);
        setUser({
          id: user.id,
          email: user.email,
          firstName: user.firstName || "",
          lastName: user.lastName || "",
          phone: user.phone || "",
          country: user.country || "",
          isEmailVerified: user.isEmailVerified,
        });
        navigate("/profile");
      } else {
        setError("Login failed: missing token or user data");
      }
    } catch (err) {
      console.error(err);
      if (err.status === 403) {
        setError("Please verify your email before logging in");
      } else {
        setError(err.message || "Login failed");
      }
    } finally {
      setLoading(false);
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
              <h2>Sign in to your account</h2>
              <p className="auth-subtitle">
                If you already have an ADRASTI account, please sign in. We'll use
                your existing details for a faster checkout.
              </p>
            </div>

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

            <form className="auth-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="email">E-mail Address *</label>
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
                    {showPassword ? "👁️" : "👁️"}
                  </button>
                </div>
                <Link to="/forgot-password" className="forgot-password-link">
                  Forgot your password?
                </Link>
              </div>

              <button className="auth-submit-button" type="submit" disabled={loading}>
                {loading ? "SIGNING IN..." : "SIGN IN"}
              </button>
            </form>

            <div className="auth-divider">
              <h3>Don't have an account?</h3>
              <p>
                Get more out of your experience by signing up to:
              </p>
              <ul className="auth-benefits">
                <li>Manage your orders and returns</li>
                <li>Easily enjoy your lifetime guarantee</li>
                <li>Create a wish list</li>
                <li>Enjoy personalised recommendations</li>
              </ul>
              <Link to="/signup" className="create-account-button">
                CREATE ACCOUNT
              </Link>
            </div>
          </div>
        </div>
      </div>
  );
};

export default Login;
