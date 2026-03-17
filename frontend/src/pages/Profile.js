import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { apiCall, getToken, removeToken, removeUser, setUser, getUser } from "../utils/api";

const Profile = () => {
  const navigate = useNavigate();
  const token = getToken();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [user, setUserState] = useState(null);
  const [orders, setOrders] = useState([]);
  const [editMode, setEditMode] = useState(false);
  const [editData, setEditData] = useState({});

  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }

    const loadProfile = async () => {
      try {
        setLoading(true);
        const { data } = await apiCall("/api/users/me");
        setUserState(data.user);
        setEditData({
          firstName: data.user.firstName,
          lastName: data.user.lastName,
          phone: data.user.phone,
          country: data.user.country,
        });

        const ordersRes = await apiCall("/api/orders");
        setOrders(ordersRes.data.orders || []);
      } catch (err) {
        console.error(err);
        if (err.status === 401) {
          removeToken();
          removeUser();
          navigate("/login");
        } else {
          setError(err.message || "Failed to load profile");
        }
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, [token, navigate]);

  const handleLogout = () => {
    removeToken();
    removeUser();
    navigate("/login");
  };

  const handleEditChange = (e) => {
    const { id, value } = e.target;
    setEditData({ ...editData, [id]: value });
  };

  const handleSaveProfile = async () => {
    try {
      const { data } = await apiCall("/api/users/me", {
        method: "PUT",
        body: JSON.stringify(editData),
      });

      setUserState(data.user);
      const localUser = getUser();
      setUser({ ...localUser, ...data.user });
      setEditMode(false);
      setError("");
    } catch (err) {
      setError(err.message || "Failed to update profile");
    }
  };

  const handleNavigate = (path) => {
    navigate(path);
  };

  if (loading) {
    return (
      <div style={{ backgroundColor: "#f3f3f3", width: "100%", minHeight: "calc(100vh - 120px)", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <p>Loading...</p>
      </div>
    );
  }

  if (!token || !user) {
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

  const memberSince = new Date(user.createdAt || Date.now()).getFullYear();

  return (
    <div style={{ backgroundColor: "#f3f3f3", width: "100%", minHeight: "calc(100vh - 120px)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-start", padding: "3rem 1rem 2rem 1rem" }}>
      {error && (
        <div
          style={{
            maxWidth: "600px",
            width: "100%",
            padding: "0.8rem",
            marginBottom: "1rem",
            backgroundColor: "#fee",
            color: "#c33",
            borderRadius: "2px",
            fontSize: "0.9rem",
          }}
        >
          {error}
        </div>
      )}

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

      <div style={{ maxWidth: "700px", width: "100%", display: "grid", gap: "2rem" }}>
        <div style={{ backgroundColor: "#fff", padding: "2rem", borderRadius: "4px", boxShadow: "0 1px 3px rgba(0,0,0,0.1)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
            <h2 style={{ fontSize: "1.2rem", margin: 0, fontWeight: "600", color: "#1a1a1a" }}>Profile Information</h2>
            <button
              onClick={() => (editMode ? handleSaveProfile() : setEditMode(true))}
              style={{
                padding: "0.4rem 1rem",
                backgroundColor: editMode ? "#2e7d32" : "#1a1a1a",
                color: "white",
                border: "none",
                cursor: "pointer",
                fontSize: "0.7rem",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                fontWeight: "600",
                borderRadius: "2px",
              }}
            >
              {editMode ? "Save" : "Edit"}
            </button>
            {editMode && (
              <button
                onClick={() => setEditMode(false)}
                style={{
                  padding: "0.4rem 1rem",
                  backgroundColor: "transparent",
                  color: "#1a1a1a",
                  border: "1px solid #1a1a1a",
                  cursor: "pointer",
                  fontSize: "0.7rem",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  fontWeight: "600",
                  borderRadius: "2px",
                  marginLeft: "0.5rem",
                }}
              >
                Cancel
              </button>
            )}
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1rem" }}>
            <div>
              <label style={{ fontSize: "0.75rem", color: "#666", fontWeight: "600", display: "block", marginBottom: "0.3rem" }}>First Name</label>
              {editMode ? (
                <input
                  id="firstName"
                  type="text"
                  value={editData.firstName}
                  onChange={handleEditChange}
                  style={{ width: "100%", padding: "0.5rem", border: "1px solid #ddd", borderRadius: "2px" }}
                />
              ) : (
                <p style={{ margin: 0, fontSize: "0.95rem", color: "#1a1a1a" }}>{user.firstName || "—"}</p>
              )}
            </div>

            <div>
              <label style={{ fontSize: "0.75rem", color: "#666", fontWeight: "600", display: "block", marginBottom: "0.3rem" }}>Last Name</label>
              {editMode ? (
                <input
                  id="lastName"
                  type="text"
                  value={editData.lastName}
                  onChange={handleEditChange}
                  style={{ width: "100%", padding: "0.5rem", border: "1px solid #ddd", borderRadius: "2px" }}
                />
              ) : (
                <p style={{ margin: 0, fontSize: "0.95rem", color: "#1a1a1a" }}>{user.lastName || "—"}</p>
              )}
            </div>

            <div>
              <label style={{ fontSize: "0.75rem", color: "#666", fontWeight: "600", display: "block", marginBottom: "0.3rem" }}>Email</label>
              <p style={{ margin: 0, fontSize: "0.95rem", color: "#1a1a1a" }}>{user.email}</p>
            </div>

            <div>
              <label style={{ fontSize: "0.75rem", color: "#666", fontWeight: "600", display: "block", marginBottom: "0.3rem" }}>Phone</label>
              {editMode ? (
                <input
                  id="phone"
                  type="tel"
                  value={editData.phone}
                  onChange={handleEditChange}
                  style={{ width: "100%", padding: "0.5rem", border: "1px solid #ddd", borderRadius: "2px" }}
                />
              ) : (
                <p style={{ margin: 0, fontSize: "0.95rem", color: "#1a1a1a" }}>{user.phone || "—"}</p>
              )}
            </div>

            <div style={{ gridColumn: "1 / 2" }}>
              <label style={{ fontSize: "0.75rem", color: "#666", fontWeight: "600", display: "block", marginBottom: "0.3rem" }}>Country</label>
              {editMode ? (
                <input
                  id="country"
                  type="text"
                  value={editData.country}
                  onChange={handleEditChange}
                  style={{ width: "100%", padding: "0.5rem", border: "1px solid #ddd", borderRadius: "2px" }}
                />
              ) : (
                <p style={{ margin: 0, fontSize: "0.95rem", color: "#1a1a1a" }}>{user.country || "—"}</p>
              )}
            </div>

            <div>
              <label style={{ fontSize: "0.75rem", color: "#666", fontWeight: "600", display: "block", marginBottom: "0.3rem" }}>Member Since</label>
              <p style={{ margin: 0, fontSize: "0.95rem", color: "#1a1a1a" }}>{memberSince}</p>
            </div>
          </div>

          <p style={{ fontSize: "0.7rem", color: "#999", margin: "1rem 0 0" }}>
            Email verified: <strong>{user.isEmailVerified ? "Yes ✓" : "No"}</strong>
          </p>
        </div>

        <div style={{ backgroundColor: "#fff", padding: "2rem", borderRadius: "4px", boxShadow: "0 1px 3px rgba(0,0,0,0.1)" }}>
          <h2 style={{ fontSize: "1.2rem", margin: "0 0 1rem", fontWeight: "600", color: "#1a1a1a" }}>Order History</h2>
          {orders.length === 0 ? (
            <p style={{ color: "#999", fontSize: "0.9rem", margin: 0 }}>No orders yet. Start shopping!</p>
          ) : (
            <div style={{ display: "grid", gap: "1rem" }}>
              {orders.map((order) => (
                <div
                  key={order._id}
                  style={{
                    padding: "1rem",
                    border: "1px solid #eee",
                    borderRadius: "2px",
                    backgroundColor: "#fafafa",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.5rem" }}>
                    <span style={{ fontWeight: "600", color: "#1a1a1a" }}>Order #{order._id.slice(-8)}</span>
                    <span
                      style={{
                        fontSize: "0.75rem",
                        padding: "0.2rem 0.6rem",
                        backgroundColor: order.status === "delivered" ? "#e8f5e9" : "#fff3e0",
                        color: order.status === "delivered" ? "#2e7d32" : "#f57c00",
                        borderRadius: "2px",
                        textTransform: "capitalize",
                      }}
                    >
                      {order.status}
                    </span>
                  </div>
                  <p style={{ fontSize: "0.85rem", color: "#666", margin: "0.3rem 0" }}>
                    {order.items.length} item(s) • ${order.totalAmount.toFixed(2)}
                  </p>
                  <p style={{ fontSize: "0.75rem", color: "#999", margin: "0.3rem 0" }}>
                    {new Date(order.createdAt).toLocaleDateString()}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        <div style={{ backgroundColor: "#fff", padding: "2rem", borderRadius: "4px", boxShadow: "0 1px 3px rgba(0,0,0,0.1)", textAlign: "center" }}>
          <button
            onClick={handleLogout}
            style={{
              padding: "0.6rem 1.5rem",
              backgroundColor: "#c33",
              color: "white",
              border: "none",
              cursor: "pointer",
              fontSize: "0.75rem",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              fontWeight: "600",
              borderRadius: "2px",
              transition: "background 0.3s ease",
            }}
            onMouseEnter={(e) => (e.target.style.backgroundColor = "#a22")}
            onMouseLeave={(e) => (e.target.style.backgroundColor = "#c33")}
          >
            Log Out
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
