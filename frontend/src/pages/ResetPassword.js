import React, { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { apiCall } from "../utils/api";

const passwordRegex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d).{8,}$/;

const ResetPassword = () => {
  const { token } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({ password: "", confirmPassword: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (!passwordRegex.test(formData.password)) {
      setError(
        "Password must be at least 8 characters and include 1 uppercase, 1 lowercase and 1 number."
      );
      return;
    }

    setLoading(true);

    try {
      await apiCall(`/api/reset-password/${token}`, {
        method: "POST",
        body: JSON.stringify({ password: formData.password }),
      });
      setSuccess(true);
      setTimeout(() => navigate("/login"), 3000);
    } catch (err) {
      setError(err.message || "Failed to reset password. The link may have expired.");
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
            <h2>Create new password</h2>
            <p className="auth-subtitle">
              Your new password must be at least 8 characters and include an
              uppercase letter, a lowercase letter and a number.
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

          {success ? (
            <div
              style={{
                padding: "1rem",
                backgroundColor: "#efe",
                color: "#363",
                borderRadius: "2px",
                fontSize: "0.9rem",
                lineHeight: "1.6",
              }}
            >
              Your password has been reset successfully. Redirecting you to
              Sign In…
            </div>
          ) : (
            <form className="auth-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="password">New Password *</label>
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
              </div>

              <div className="form-group">
                <label htmlFor="confirmPassword">Confirm New Password *</label>
                <div className="password-input-wrapper">
                  <input
                    id="confirmPassword"
                    type={showConfirm ? "text" : "password"}
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowConfirm(!showConfirm)}
                  >
                    👁️
                  </button>
                </div>
              </div>

              <button
                className="auth-submit-button"
                type="submit"
                disabled={loading}
              >
                {loading ? "RESETTING..." : "SET NEW PASSWORD"}
              </button>

              <div style={{ marginTop: "1.5rem", textAlign: "center" }}>
                <Link
                  to="/login"
                  style={{ fontSize: "0.85rem", color: "#555", textDecoration: "underline" }}
                >
                  Back to Sign In
                </Link>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;
