import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { apiCall, getToken } from "../utils/api";

const ProductCard = ({ product, onClick }) => {
  const navigate = useNavigate();
  const [cartStatus, setCartStatus] = useState("idle");
  const productId = product?.id || product?._id;

  if (!product || !productId) {
    return null;
  }

  const handleAddToCart = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (!getToken()) {
      navigate("/login");
      return;
    }

    setCartStatus("adding");
    try {
      await apiCall("/api/cart/items", {
        method: "PUT",
        body: JSON.stringify({ productId, quantity: 1 }),
      });
      setCartStatus("added");
      setTimeout(() => setCartStatus("idle"), 1500);
    } catch {
      setCartStatus("error");
      setTimeout(() => setCartStatus("idle"), 1500);
    }
  };

  const cardContent = (
    <>
      <img src={product.image} alt={product.name} className="product-image" />
      <div className="product-info">
        <h3>{product.name}</h3>
        <p className="product-category">{product.category}</p>
        <p className="product-price">${Number(product.price || 0).toLocaleString()}</p>
      </div>
    </>
  );

  return (
    <article className="product-card">
      <Link
        to={`/products/${productId}`}
        className="product-link"
        style={{ display: "block", textDecoration: "none", color: "inherit" }}
      >
        {cardContent}
      </Link>
      <button
        type="button"
        onClick={handleAddToCart}
        style={{
          width: "calc(100% - 1.4rem)",
          margin: "0 0.7rem 0.8rem",
          padding: "0.65rem 0.9rem",
          border: "1px solid #1a1a1a",
          background: cartStatus === "added" ? "#2a9d2a" : "#ffffff",
          color: cartStatus === "added" ? "#ffffff" : "#1a1a1a",
          fontSize: "0.74rem",
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          cursor: cartStatus === "adding" ? "wait" : "pointer",
        }}
        disabled={cartStatus === "adding"}
      >
        {cartStatus === "adding" ? "Adding..." : cartStatus === "added" ? "Added" : cartStatus === "error" ? "Retry" : "Add to Cart"}
      </button>
    </article>
  );
};

export default ProductCard;
