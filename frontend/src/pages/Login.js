import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const passwordRegex =
  /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
const API_BASE_URL = process.env.REACT_APP_API_URL || "";

const Login = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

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

    // ✅ PASSWORD VALIDATION (correct place)
    if (!passwordRegex.test(formData.password)) {
      alert(
        "Password must contain at least 1 capital letter, 1 number, 1 special character, and be 8 characters long"
      );
      return;
    }

    try {
      const res = await fetch(`${API_BASE_URL}/api/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) {
        // Store user info in localStorage
        localStorage.setItem("user", JSON.stringify({
          email: formData.email,
          firstName: data.user?.firstName || "User",
          lastName: data.user?.lastName || "",
          phone: data.user?.phone || "",
        }));
        navigate("/profile");
      } else {
        alert(data.message || "Invalid credentials");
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
              <h2>Sign in to your account</h2>
              <p className="auth-subtitle">
                If you already have an ADRASTI account, please sign in. We'll use
                your existing details for a faster checkout.
              </p>
            </div>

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
                <Link to="#" className="forgot-password-link">
                  Forgot your password?
                </Link>
              </div>

              <button className="auth-submit-button" type="submit">
                SIGN IN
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
