import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { apiCall, getToken } from "../utils/api";

const OrderConfirmation = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    if (!getToken()) {
      navigate("/login");
      return;
    }

    const fetchOrder = async () => {
      try {
        const { data } = await apiCall(`/api/orders/${id}`);
        setOrder(data.order);
        setStatus("success");
      } catch {
        setStatus("error");
      }
    };

    fetchOrder();
  }, [id, navigate]);

  if (status === "loading") {
    return (
      <div className="page confirmation-page">
        <p className="status">Loading order details…</p>
      </div>
    );
  }

  if (status === "error" || !order) {
    return (
      <div className="page confirmation-page">
        <p className="status error">Order not found.</p>
        <Link to="/profile" className="text-link">View all orders</Link>
      </div>
    );
  }

  const amountPaid = (order.totalAmount - (order.discount || 0)).toFixed(2);

  return (
    <div className="page confirmation-page">
      {/* Success header */}
      <div className="confirmation-hero">
        <div className="confirmation-icon">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <h1 className="confirmation-title">Order Confirmed</h1>
        <p className="confirmation-subtitle">
          Thank you for your purchase. Your order has been placed successfully.
        </p>
      </div>

      <div className="confirmation-card">
        {/* Order meta */}
        <div className="confirmation-meta-grid">
          <div className="confirmation-meta-item">
            <span className="confirmation-meta-label">Order ID</span>
            <span className="confirmation-meta-value confirmation-order-id">{order._id}</span>
          </div>
          <div className="confirmation-meta-item">
            <span className="confirmation-meta-label">Payment ID</span>
            <span className="confirmation-meta-value">{order.paymentId || "—"}</span>
          </div>
          <div className="confirmation-meta-item">
            <span className="confirmation-meta-label">Status</span>
            <span className={`confirmation-status-badge status-${order.status}`}>
              {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
            </span>
          </div>
          <div className="confirmation-meta-item">
            <span className="confirmation-meta-label">Payment</span>
            <span className={`confirmation-status-badge status-${order.paymentStatus}`}>
              {order.paymentStatus
                ? order.paymentStatus.charAt(0).toUpperCase() + order.paymentStatus.slice(1)
                : "—"}
            </span>
          </div>
        </div>

        <div className="confirmation-divider" />

        {/* Items */}
        <h2 className="confirmation-section-title">Items Ordered</h2>
        <div className="confirmation-items">
          {order.items.map((item, idx) => (
            <div key={idx} className="confirmation-item">
              <div className="confirmation-item-info">
                <p className="confirmation-item-name">{item.name}</p>
                <p className="confirmation-item-qty">Qty: {item.quantity}</p>
              </div>
              <p className="confirmation-item-price">${(item.price * item.quantity).toLocaleString()}</p>
            </div>
          ))}
        </div>

        <div className="confirmation-divider" />

        {/* Shipping address */}
        <div className="confirmation-columns">
          <div>
            <h2 className="confirmation-section-title">Shipping Address</h2>
            <address className="confirmation-address">
              <p>{order.shippingAddress.line1}</p>
              <p>{order.shippingAddress.city}, {order.shippingAddress.postalCode}</p>
              <p>{order.shippingAddress.country}</p>
            </address>
          </div>
          <div>
            <h2 className="confirmation-section-title">Payment Summary</h2>
            <div className="confirmation-totals">
              <div className="confirmation-totals-row">
                <span>Subtotal</span>
                <span>${Number(order.totalAmount).toLocaleString()}</span>
              </div>
              {order.discount > 0 && (
                <div className="confirmation-totals-row">
                  <span>Discount</span>
                  <span style={{ color: "#2a9d2a" }}>−${Number(order.discount).toLocaleString()}</span>
                </div>
              )}
              <div className="confirmation-totals-row confirmation-totals-total">
                <span>Total Paid</span>
                <span>₹{Number(amountPaid).toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="confirmation-divider" />

        {/* Actions */}
        <div className="confirmation-actions">
          <Link to="/products" className="btn-primary">Continue Shopping</Link>
          <Link to="/profile" className="btn-outline">View All Orders</Link>
        </div>
      </div>
    </div>
  );
};

export default OrderConfirmation;
