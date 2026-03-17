import React, { useEffect, useState, useCallback } from "react";
import { Link, useNavigate } from "react-router-dom";
import { apiCall, getToken } from "../utils/api";

const Cart = () => {
  const navigate = useNavigate();
  const [cart, setCart] = useState(null);
  const [status, setStatus] = useState("idle");
  const [updatingId, setUpdatingId] = useState(null);

  const fetchCart = useCallback(async () => {
    setStatus("loading");
    try {
      const { data } = await apiCall("/api/cart");
      setCart(data.cart);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }, []);

  useEffect(() => {
    if (!getToken()) {
      navigate("/login");
      return;
    }
    fetchCart();
  }, [fetchCart, navigate]);

  const updateQuantity = async (productId, quantity) => {
    setUpdatingId(productId);
    try {
      const { data } = await apiCall("/api/cart/items", {
        method: "PUT",
        body: JSON.stringify({ productId, quantity }),
      });
      setCart(data.cart);
    } catch {
      /* keep existing state */
    } finally {
      setUpdatingId(null);
    }
  };

  const removeItem = async (productId) => {
    setUpdatingId(productId);
    try {
      const { data } = await apiCall(`/api/cart/items/${productId}`, { method: "DELETE" });
      setCart(data.cart);
    } catch {
      /* keep existing state */
    } finally {
      setUpdatingId(null);
    }
  };

  if (status === "loading") {
    return (
      <div className="page cart-page">
        <p className="status">Loading your cart…</p>
      </div>
    );
  }

  if (status === "error") {
    return (
      <div className="page cart-page">
        <p className="status error">Failed to load cart.</p>
      </div>
    );
  }

  const items = cart?.items ?? [];
  const subtotal = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);

  return (
    <div className="page cart-page">
      <div className="cart-header">
        <h1 className="cart-title">Your Cart</h1>
        <span className="cart-count">{items.length} {items.length === 1 ? "item" : "items"}</span>
      </div>

      {items.length === 0 ? (
        <div className="cart-empty">
          <div className="cart-empty-icon">
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
            </svg>
          </div>
          <p className="cart-empty-message">Your cart is empty</p>
          <Link to="/products" className="btn-primary">Continue Shopping</Link>
        </div>
      ) : (
        <div className="cart-layout">
          {/* Items list */}
          <div className="cart-items">
            {items.map(({ product, quantity }) => (
              <div key={product._id} className="cart-item">
                <div className="cart-item-image-wrap">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="cart-item-image"
                    onError={(e) => { e.currentTarget.style.background = "#f0ede8"; e.currentTarget.src = ""; }}
                  />
                </div>
                <div className="cart-item-info">
                  <p className="cart-item-category">{product.category}</p>
                  <h3 className="cart-item-name">{product.name}</h3>
                  <p className="cart-item-price">${product.price.toLocaleString()}</p>
                </div>
                <div className="cart-item-controls">
                  <div className="qty-control">
                    <button
                      className="qty-btn"
                      disabled={quantity <= 1 || updatingId === product._id}
                      onClick={() => updateQuantity(product._id, quantity - 1)}
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>
                    <span className="qty-value">{quantity}</span>
                    <button
                      className="qty-btn"
                      disabled={updatingId === product._id}
                      onClick={() => updateQuantity(product._id, quantity + 1)}
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>
                  <p className="cart-item-subtotal">${(product.price * quantity).toLocaleString()}</p>
                  <button
                    className="cart-remove-btn"
                    onClick={() => removeItem(product._id)}
                    disabled={updatingId === product._id}
                    aria-label="Remove item"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Order summary */}
          <aside className="cart-summary">
            <h2 className="cart-summary-title">Order Summary</h2>
            <div className="cart-summary-row">
              <span>Subtotal</span>
              <span>${subtotal.toLocaleString()}</span>
            </div>
            <div className="cart-summary-row">
              <span>Shipping</span>
              <span className="cart-shipping-tag">Calculated at checkout</span>
            </div>
            <div className="cart-summary-divider" />
            <div className="cart-summary-row cart-summary-total">
              <span>Total</span>
              <span>${subtotal.toLocaleString()}</span>
            </div>
            <button
              className="btn-primary btn-full"
              onClick={() => navigate("/checkout")}
            >
              Proceed to Checkout
            </button>
            <Link to="/products" className="cart-continue-link">
              Continue Shopping
            </Link>
          </aside>
        </div>
      )}
    </div>
  );
};

export default Cart;
