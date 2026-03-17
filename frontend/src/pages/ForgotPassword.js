import React, { useState } from "react";
import { Link } from "react-router-dom";
import { apiCall } from "../utils/api";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [devToken, setDevToken] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const { data } = await apiCall("/api/forgot-password", {
        method: "POST",
        body: JSON.stringify({ email }),
      });
      setSuccess(true);
      // Dev mode: display reset token directly in the UI
      if (data?.devPasswordResetToken) {
        setDevToken(data.devPasswordResetToken);
      }
    } catch (err) {
      setError(err.message || "Failed to send reset email. Please try again.");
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
            <h2>Reset your password</h2>
            <p className="auth-subtitle">
              Enter the email address associated with your account and we'll
              send you a link to reset your password.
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
            <div>
              <div
                style={{
                  padding: "1rem",
                  marginBottom: "1.5rem",
                  backgroundColor: "#efe",
                  color: "#363",
                  borderRadius: "2px",
                  fontSize: "0.9rem",
                  lineHeight: "1.5",
                }}
              >
                If an account with that email exists, a password reset link has
                been sent. Please check your inbox.
              </div>

              {devToken && (
                <div
                  style={{
                    padding: "1rem",
                    marginBottom: "1.5rem",
                    backgroundColor: "#fffbe6",
                    border: "1px solid #ffe58f",
                    borderRadius: "2px",
                    fontSize: "0.82rem",
                    lineHeight: "1.6",
                  }}
                >
                  <strong>Dev mode — reset token:</strong>
                  <br />
                  <Link
                    to={`/reset-password/${devToken}`}
                    style={{ color: "#1a0dab", wordBreak: "break-all" }}
                  >
                    /reset-password/{devToken}
                  </Link>
                </div>
              )}

              <Link to="/login" className="auth-submit-button" style={{ display: "block", textAlign: "center", textDecoration: "none" }}>
                BACK TO SIGN IN
              </Link>
            </div>
          ) : (
            <form className="auth-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="email">E-mail Address *</label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <button
                className="auth-submit-button"
                type="submit"
                disabled={loading}
              >
                {loading ? "SENDING..." : "SEND RESET LINK"}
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

export default ForgotPassword;
