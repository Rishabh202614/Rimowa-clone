import React, { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { apiCall, getToken, getUser } from "../utils/api";

const COUNTRIES = [
  "India", "United States", "United Kingdom", "Australia", "Canada",
  "France", "Germany", "Japan", "Singapore", "UAE",
];

const defaultAddress = { line1: "", city: "", country: "India", postalCode: "" };

const BANKS = ["SBI", "HDFC", "ICICI", "Axis", "Kotak", "PNB", "Bank of India", "Canara"];

const QrCode = () => (
  <svg width="140" height="140" viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="6" width="34" height="34" rx="2" stroke="#111" strokeWidth="3" fill="none"/>
    <rect x="14" y="14" width="18" height="18" rx="1" fill="#111"/>
    <rect x="100" y="6" width="34" height="34" rx="2" stroke="#111" strokeWidth="3" fill="none"/>
    <rect x="108" y="14" width="18" height="18" rx="1" fill="#111"/>
    <rect x="6" y="100" width="34" height="34" rx="2" stroke="#111" strokeWidth="3" fill="none"/>
    <rect x="14" y="108" width="18" height="18" rx="1" fill="#111"/>
    <rect x="57" y="57" width="26" height="26" rx="3" fill="#111"/>
    <text x="70" y="74" textAnchor="middle" fill="white" fontSize="12" fontWeight="bold" fontFamily="sans-serif">A</text>
    <rect x="50" y="6" width="6" height="6" fill="#111"/><rect x="62" y="6" width="6" height="6" fill="#111"/>
    <rect x="74" y="6" width="6" height="6" fill="#111"/><rect x="50" y="18" width="6" height="6" fill="#111"/>
    <rect x="74" y="18" width="6" height="6" fill="#111"/><rect x="62" y="30" width="6" height="6" fill="#111"/>
    <rect x="6" y="50" width="6" height="6" fill="#111"/><rect x="18" y="50" width="6" height="6" fill="#111"/>
    <rect x="30" y="50" width="6" height="6" fill="#111"/><rect x="6" y="62" width="6" height="6" fill="#111"/>
    <rect x="30" y="62" width="6" height="6" fill="#111"/><rect x="18" y="74" width="6" height="6" fill="#111"/>
    <rect x="6" y="86" width="6" height="6" fill="#111"/>
    <rect x="98" y="50" width="6" height="6" fill="#111"/><rect x="110" y="50" width="6" height="6" fill="#111"/>
    <rect x="122" y="50" width="6" height="6" fill="#111"/><rect x="134" y="50" width="6" height="6" fill="#111"/>
    <rect x="98" y="62" width="6" height="6" fill="#111"/><rect x="134" y="62" width="6" height="6" fill="#111"/>
    <rect x="110" y="74" width="6" height="6" fill="#111"/>
    <rect x="98" y="86" width="6" height="6" fill="#111"/><rect x="122" y="86" width="6" height="6" fill="#111"/>
    <rect x="50" y="98" width="6" height="6" fill="#111"/><rect x="62" y="98" width="6" height="6" fill="#111"/>
    <rect x="86" y="98" width="6" height="6" fill="#111"/><rect x="50" y="110" width="6" height="6" fill="#111"/>
    <rect x="74" y="110" width="6" height="6" fill="#111"/><rect x="62" y="122" width="6" height="6" fill="#111"/>
    <rect x="86" y="110" width="6" height="6" fill="#111"/><rect x="98" y="122" width="6" height="6" fill="#111"/>
    <rect x="110" y="110" width="6" height="6" fill="#111"/><rect x="122" y="122" width="6" height="6" fill="#111"/>
    <rect x="134" y="110" width="6" height="6" fill="#111"/><rect x="110" y="134" width="6" height="6" fill="#111"/>
  </svg>
);

const Checkout = () => {
  const navigate = useNavigate();
  const [cart, setCart] = useState(null);
  const [cartStatus, setCartStatus] = useState("loading");
  const [address, setAddress] = useState(defaultAddress);
  const [errors, setErrors] = useState({});
  const [paying, setPaying] = useState(false);
  const [payError, setPayError] = useState("");
  const [payMethod, setPayMethod] = useState("upi");

  const user = getUser();

  const fetchCart = useCallback(async () => {
    try {
      const { data } = await apiCall("/api/cart");
      setCart(data.cart);
      setCartStatus("success");
    } catch {
      setCartStatus("error");
    }
  }, []);

  useEffect(() => {
    if (!getToken()) {
      navigate("/login");
      return;
    }
    fetchCart();
  }, [fetchCart, navigate]);

  const validate = () => {
    const errs = {};
    if (!address.line1.trim()) errs.line1 = "Address is required";
    if (!address.city.trim()) errs.city = "City is required";
    if (!address.country.trim()) errs.country = "Country is required";
    if (!address.postalCode.trim()) errs.postalCode = "Postal code is required";
    else if (!/^\d{4,10}$/.test(address.postalCode.trim())) errs.postalCode = "Enter a valid postal code";
    return errs;
  };

  const handleChange = (e) => {
    setAddress((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors((prev) => ({ ...prev, [e.target.name]: "" }));
  };

  const handlePayNow = async (e) => {
    e.preventDefault();
    setPayError("");

    if (!getToken()) {
      navigate("/login", { state: { from: "/checkout" } });
      return;
    }

    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }

    if (!window.Razorpay) {
      setPayError("Payment system not ready. Please refresh the page and try again.");
      return;
    }

    setPaying(true);
    try {
      // Step 1: Create a Razorpay order on backend
      const { data: orderData } = await apiCall("/api/payment/create-order", {
        method: "POST",
        body: JSON.stringify({ discount: 0 }),
      });

      const { razorpay_order_id, amount, currency, key_id } = orderData;

      const methodMap = {
        upi:        [{ method: "upi" }],
        debit:      [{ method: "card" }],
        credit:     [{ method: "card" }],
        netbanking: [{ method: "netbanking" }],
      };

      // Step 2: Open Razorpay popup
      const options = {
        key: key_id,
        amount,
        currency,
        name: "ADRASTI",
        description: "Premium Luggage & Bags",
        image: "", // brand logo URL can be added here
        order_id: razorpay_order_id,
        handler: async (response) => {
          // Step 3: Verify signature + create DB order
          try {
            const { data: verifyData } = await apiCall("/api/payment/verify", {
              method: "POST",
              body: JSON.stringify({
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_order_id: response.razorpay_order_id,
                razorpay_signature: response.razorpay_signature,
                shippingAddress: {
                  line1: address.line1.trim(),
                  city: address.city.trim(),
                  country: address.country,
                  postalCode: address.postalCode.trim(),
                },
                discount: 0,
              }),
            });
            navigate(`/orders/${verifyData.order._id}`, { replace: true });
          } catch (err) {
            setPayError(err.message || "Payment verification failed. Please contact support.");
            setPaying(false);
          }
        },
        prefill: {
          name: user ? `${user.firstName} ${user.lastName}`.trim() : "",
          email: user?.email ?? "",
        },
        notes: {
          address: address.line1,
        },
        theme: {
          color: "#111111",
        },
        config: {
          display: {
            blocks: { pay: { name: "Pay via", instruments: methodMap[payMethod] } },
            sequence: ["block.pay"],
            preferences: { show_default_blocks: false },
          },
        },
        modal: {
          ondismiss: () => setPaying(false),
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.on("payment.failed", (resp) => {
        setPayError(`Payment failed: ${resp.error.description}`);
        setPaying(false);
      });
      rzp.open();
    } catch (err) {
      setPayError(err.message || "Could not initiate payment. Please try again.");
      setPaying(false);
    }
  };

  if (cartStatus === "loading") {
    return (
      <div className="page checkout-page">
        <p className="status">Loading checkout…</p>
      </div>
    );
  }

  if (cartStatus === "error") {
    return (
      <div className="page checkout-page">
        <p className="status error">Failed to load cart.</p>
      </div>
    );
  }

  const items = cart?.items ?? [];
  if (items.length === 0) {
    navigate("/cart");
    return null;
  }

  const subtotal = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);

  return (
    <div className="checkout-page">
      <div className="checkout-layout">
        {/* Left — Shipping Form */}
        <section className="checkout-form-section">
          <div className="checkout-form-inner">
            <div className="checkout-step-label">01 — DELIVERY</div>
            <h1 className="checkout-title">Shipping Details</h1>

            <form onSubmit={handlePayNow} noValidate>
              <div className="form-group">
                <label className="form-label" htmlFor="line1">Address Line 1</label>
                <input
                  id="line1"
                  name="line1"
                  type="text"
                  className={`form-input ${errors.line1 ? "form-input-error" : ""}`}
                  placeholder="Street address, apartment, suite"
                  value={address.line1}
                  onChange={handleChange}
                  autoComplete="street-address"
                />
                {errors.line1 && <span className="form-error">{errors.line1}</span>}
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label" htmlFor="city">City</label>
                  <input
                    id="city"
                    name="city"
                    type="text"
                    className={`form-input ${errors.city ? "form-input-error" : ""}`}
                    placeholder="City"
                    value={address.city}
                    onChange={handleChange}
                    autoComplete="address-level2"
                  />
                  {errors.city && <span className="form-error">{errors.city}</span>}
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="postalCode">Postal Code</label>
                  <input
                    id="postalCode"
                    name="postalCode"
                    type="text"
                    className={`form-input ${errors.postalCode ? "form-input-error" : ""}`}
                    placeholder="Postal code"
                    value={address.postalCode}
                    onChange={handleChange}
                    autoComplete="postal-code"
                    inputMode="numeric"
                  />
                  {errors.postalCode && <span className="form-error">{errors.postalCode}</span>}
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="country">Country</label>
                <select
                  id="country"
                  name="country"
                  className={`form-input ${errors.country ? "form-input-error" : ""}`}
                  value={address.country}
                  onChange={handleChange}
                >
                  {COUNTRIES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
                {errors.country && <span className="form-error">{errors.country}</span>}
              </div>

              <div className="checkout-step-label" style={{ marginTop: "2.5rem" }}>02 — PAYMENT</div>
              <h2 className="checkout-subtitle">Choose Payment Method</h2>

              {/* Method Tabs */}
              <div className="pay-tabs">
                {[
                  { id: "upi",        label: "UPI",          icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg> },
                  { id: "debit",      label: "Debit Card",   icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg> },
                  { id: "credit",     label: "Credit Card",  icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/><line x1="5" y1="15" x2="9" y2="15"/></svg> },
                  { id: "netbanking", label: "Net Banking",  icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="22" x2="21" y2="22"/><line x1="6" y1="18" x2="6" y2="11"/><line x1="10" y1="18" x2="10" y2="11"/><line x1="14" y1="18" x2="14" y2="11"/><line x1="18" y1="18" x2="18" y2="11"/><polygon points="12 2 20 7 4 7"/></svg> },
                ].map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    className={`pay-tab${payMethod === m.id ? " pay-tab--active" : ""}`}
                    onClick={() => setPayMethod(m.id)}
                  >
                    {m.icon}
                    <span>{m.label}</span>
                  </button>
                ))}
              </div>

              {/* UPI Panel */}
              {payMethod === "upi" && (
                <div className="pay-panel">
                  <div className="upi-layout">
                    <div className="upi-qr-side">
                      <div className="upi-qr-frame"><QrCode /></div>
                      <p className="upi-scan-label">Scan &amp; Pay</p>
                      <div className="upi-app-row">
                        {["GPay", "PhonePe", "Paytm", "BHIM"].map((app) => (
                          <span key={app} className="upi-app-badge">{app}</span>
                        ))}
                      </div>
                    </div>
                    <div className="upi-divider-v" />
                    <div className="upi-id-side">
                      <p className="upi-or-label">— OR —</p>
                      <label className="form-label">Enter UPI ID</label>
                      <input type="text" className="form-input" placeholder="name@upi" />
                      <p className="upi-id-hint">e.g. mobileno@upi · name@okhdfcbank</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Card Panel */}
              {(payMethod === "debit" || payMethod === "credit") && (
                <div className="pay-panel">
                  <div className="card-visual">
                    <div className="card-chip" />
                    <span className="card-type-badge">{payMethod === "debit" ? "DEBIT" : "CREDIT"}</span>
                    <div className="card-brand-row">
                      <span className="card-brand-tag">VISA</span>
                      <span className="card-brand-tag">MC</span>
                      <span className="card-brand-tag">RuPay</span>
                    </div>
                  </div>
                  <div className="form-group" style={{ marginTop: "1.25rem" }}>
                    <label className="form-label">Card Number</label>
                    <input type="text" className="form-input" placeholder="0000  0000  0000  0000" maxLength="19" inputMode="numeric" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Cardholder Name</label>
                    <input type="text" className="form-input" placeholder="Name on card" />
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Expiry</label>
                      <input type="text" className="form-input" placeholder="MM / YY" maxLength="7" />
                    </div>
                    <div className="form-group">
                      <label className="form-label">CVV</label>
                      <input type="password" className="form-input" placeholder="•••" maxLength="4" inputMode="numeric" />
                    </div>
                  </div>
                  <p className="pay-note">Card details are securely handled by Razorpay — we never store your card data.</p>
                </div>
              )}

              {/* Net Banking Panel */}
              {payMethod === "netbanking" && (
                <div className="pay-panel">
                  <p className="form-label" style={{ marginBottom: "0.9rem" }}>Select your bank</p>
                  <div className="bank-grid">
                    {BANKS.map((bank) => (
                      <button key={bank} type="button" className="bank-tile">
                        <span className="bank-initials">{bank.split(" ").map((w) => w[0]).join("")}</span>
                        <span className="bank-name">{bank}</span>
                      </button>
                    ))}
                  </div>
                  <p className="pay-note" style={{ marginTop: "1rem" }}>You will be redirected to your bank's secure page to complete payment.</p>
                </div>
              )}

              {payError && (
                <div className="checkout-error-banner">
                  {payError}
                </div>
              )}

              <button
                type="submit"
                className="btn-primary btn-full checkout-pay-btn"
                disabled={paying}
              >
                {paying ? "Processing…" : `Pay ₹${subtotal.toLocaleString()}`}
              </button>

              <p className="checkout-secure-note">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "inline", verticalAlign: "middle", marginRight: "0.3rem" }}>
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                </svg>
                256-bit SSL encryption · Powered by Razorpay
              </p>
            </form>
          </div>
        </section>

        {/* Right — Order Summary */}
        <aside className="checkout-summary">
          <div className="checkout-summary-inner">
            <h2 className="checkout-summary-title">Order Summary</h2>
            <div className="checkout-summary-items">
              {items.map(({ product, quantity }) => (
                <div key={product._id} className="checkout-summary-item">
                  <div className="checkout-item-image-wrap">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="checkout-item-image"
                      onError={(e) => { e.currentTarget.style.background = "#e9e7e3"; e.currentTarget.src = ""; }}
                    />
                    <span className="checkout-item-qty-badge">{quantity}</span>
                  </div>
                  <div className="checkout-item-info">
                    <p className="checkout-item-name">{product.name}</p>
                    <p className="checkout-item-cat">{product.category}</p>
                  </div>
                  <p className="checkout-item-price">${(product.price * quantity).toLocaleString()}</p>
                </div>
              ))}
            </div>

            <div className="checkout-summary-divider" />

            <div className="checkout-summary-row">
              <span>Subtotal</span>
              <span>${subtotal.toLocaleString()}</span>
            </div>
            <div className="checkout-summary-row">
              <span>Shipping</span>
              <span style={{ color: "#5f5f5f", fontSize: "0.82rem" }}>Free</span>
            </div>
            <div className="checkout-summary-divider" />
            <div className="checkout-summary-row checkout-summary-total">
              <span>Total</span>
              <span>₹{subtotal.toLocaleString()}</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Checkout;
