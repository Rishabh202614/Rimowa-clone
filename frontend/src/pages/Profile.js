import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  const handleNavigate = (path) => {
    navigate(path);
  };

  if (!user) {
    return (
      <div style={{ backgroundColor: "#f3f3f3", width: "100%", minHeight: "calc(100vh - 120px)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "3rem 1rem 2rem 1rem" }}>
        <div style={{ textAlign: "center", maxWidth: "600px" }}>
          <h1 style={{ fontSize: "2.5rem", margin: "0 0 0.8rem", fontWeight: "300", letterSpacing: "0.02em", color: "#1a1a1a" }}>
            Welcome to RIMOWA
          </h1>
          <p style={{ fontSize: "0.95rem", color: "#666", margin: "0 0 2rem", lineHeight: "1.6" }}>
            Sign in or create an account to explore our exclusive collection of luxury luggage and customize your perfect travel companion.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", maxWidth: "400px", margin: "0 auto" }}>
            <button
              onClick={() => handleNavigate("/login")}
              style={{
                padding: "0.7rem 2rem",
                backgroundColor: "#1a1a1a",
                color: "white",
                border: "none",
                cursor: "pointer",
                fontSize: "0.8rem",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                fontWeight: "600",
                transition: "background 0.3s ease",
                borderRadius: "2px",
              }}
              onMouseEnter={(e) => e.target.style.backgroundColor = "#333"}
              onMouseLeave={(e) => e.target.style.backgroundColor = "#1a1a1a"}
            >
              Sign In
            </button>
            <button
              onClick={() => handleNavigate("/signup")}
              style={{
                padding: "0.7rem 2rem",
                backgroundColor: "transparent",
                color: "#1a1a1a",
                border: "1px solid #1a1a1a",
                cursor: "pointer",
                fontSize: "0.8rem",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                fontWeight: "600",
                transition: "all 0.3s ease",
                borderRadius: "2px",
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = "#1a1a1a";
                e.target.style.color = "white";
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = "transparent";
                e.target.style.color = "#1a1a1a";
              }}
            >
              Sign Up
            </button>
          </div>
        </div>
      </div>
    );
  }

  const memberSince = new Date().getFullYear();

  return (
    <div style={{ backgroundColor: "#f3f3f3", width: "100%", minHeight: "calc(100vh - 120px)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-start", padding: "3rem 1rem 2rem 1rem" }}>
      {/* Welcome Section */}
      <div style={{ textAlign: "center", marginBottom: "3rem", maxWidth: "600px" }}>
        <h1 style={{ fontSize: "2.5rem", margin: "0 0 0.8rem", fontWeight: "300", letterSpacing: "0.02em", color: "#1a1a1a" }}>
          Welcome, {user.firstName}!
        </h1>
        <p style={{ fontSize: "0.95rem", color: "#666", margin: "0 0 1.5rem", lineHeight: "1.6" }}>
          We're thrilled to have you here. Explore our exclusive collection of luxury luggage and customize your perfect travel companion.
        </p>
        <button
          onClick={() => handleNavigate("/products")}
          style={{
            padding: "0.7rem 2rem",
            backgroundColor: "#1a1a1a",
            color: "white",
            border: "none",
            cursor: "pointer",
            fontSize: "0.8rem",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            fontWeight: "600",
            transition: "background 0.3s ease",
            borderRadius: "2px",
          }}
          onMouseEnter={(e) => e.target.style.backgroundColor = "#333"}
          onMouseLeave={(e) => e.target.style.backgroundColor = "#1a1a1a"}
        >
          Start Shopping
        </button>
      </div>

      {/* Centered Profile Container */}
      <div style={{ maxWidth: "340px", width: "100%", textAlign: "center", backgroundColor: "#fff", padding: "2rem", borderRadius: "4px", boxShadow: "0 1px 3px rgba(0,0,0,0.1)" }}>
        {/* Decorative Icon */}
        <div style={{
          width: "36px",
          height: "36px",
          margin: "0 auto 1.2rem",
          backgroundColor: "#1a1a1a",
          borderRadius: "4px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transform: "rotate(45deg)",
          position: "relative",
        }}>
          <div style={{
            transform: "rotate(-45deg)",
            fontSize: "0.95rem",
            fontWeight: "600",
            color: "white",
          }}>
            ◆
          </div>
        </div>

        {/* User Name */}
        <h1 style={{ fontSize: "1.5rem", margin: "0 0 0.4rem", fontWeight: "400", letterSpacing: "0.03em", color: "#1a1a1a" }}>
          {user.firstName} {user.lastName}
        </h1>

        {/* Member Since */}
        <p style={{ fontSize: "0.58rem", color: "#999", letterSpacing: "0.14em", textTransform: "uppercase", margin: "0 0 1.8rem", fontWeight: "500" }}>
          Member since {memberSince}
        </p>

        {/* Your Purchases Section */}
        <div style={{ marginBottom: "1.6rem" }}>
          <h2 style={{ fontSize: "0.58rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#999", marginBottom: "0.9rem", fontWeight: "600" }}>
            Your Purchases
          </h2>
          <p style={{ color: "#999", fontSize: "0.62rem", margin: "0 0 1rem" }}>
            Your haven't purchased anything yet
          </p>
        </div>

        {/* Action Buttons */}
        <div style={{ display: "grid", gap: "0.5rem", maxWidth: "170px", margin: "0 auto" }}>
          <button
            onClick={() => handleNavigate("/products")}
            style={{
              padding: "0.35rem 0.6rem",
              backgroundColor: "#1a1a1a",
              color: "white",
              border: "none",
              cursor: "pointer",
              fontSize: "0.5rem",
              letterSpacing: "0.13em",
              textTransform: "uppercase",
              fontWeight: "600",
              transition: "background 0.3s ease",
              borderRadius: "2px",
            }}
            onMouseEnter={(e) => e.target.style.backgroundColor = "#333"}
            onMouseLeave={(e) => e.target.style.backgroundColor = "#1a1a1a"}
          >
            Start Shopping
          </button>

          <button
            onClick={handleLogout}
            style={{
              padding: "0.35rem 0.6rem",
              backgroundColor: "transparent",
              color: "#1a1a1a",
              border: "1px solid #1a1a1a",
              cursor: "pointer",
              fontSize: "0.5rem",
              letterSpacing: "0.13em",
              textTransform: "uppercase",
              fontWeight: "600",
              transition: "all 0.3s ease",
              borderRadius: "2px",
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = "#1a1a1a";
              e.target.style.color = "white";
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = "transparent";
              e.target.style.color = "#1a1a1a";
            }}
          >
            Log Out
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
