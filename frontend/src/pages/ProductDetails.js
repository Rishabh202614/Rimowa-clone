import React, { useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { apiCall, getToken } from "../utils/api";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [status, setStatus] = useState("idle");
  const [cartStatus, setCartStatus] = useState("idle"); // idle | adding | added | error

  useEffect(() => {
    const fetchProduct = async () => {
      setStatus("loading");
      try {
        const response = await fetch(`${process.env.REACT_APP_API_URL || ""}/api/products/${id}`); 
        
        if (!response.ok) {
          throw new Error("Not found");
        }      
        const data = await response.json();
        setProduct(data);
        setStatus("success");
      } catch (error) {
        setStatus("error");
      }
    };

    if (id) {
      fetchProduct();
    }
  }, [id]);

  const addToCart = async () => {
    if (!getToken()) {
      navigate("/login");
      return;
    }
    setCartStatus("adding");
    try {
      const productId = product?._id || product?.id;
      await apiCall("/api/cart/items", {
        method: "PUT",
        body: JSON.stringify({ productId, quantity: 1 }),
      });
      setCartStatus("added");
      setTimeout(() => setCartStatus("idle"), 2500);
    } catch {
      setCartStatus("error");
      setTimeout(() => setCartStatus("idle"), 2500);
    }
  };

  if (status === "loading") {
    return (
      <div className="page" style={{ paddingTop: '4rem', minHeight: '60vh' }}>
        <p className="status">Loading product...</p>
      </div>
    );
  }

  if (status === "error" || !product) {
    return (
      <div className="page" style={{ paddingTop: '4rem', minHeight: '60vh' }}>
        <p className="status error">Product not found.</p>
        <Link to="/products" className="text-link">
          Back to products
        </Link>
      </div>
    );
  }

  return (
    <div className="page" style={{ paddingTop: '4rem', minHeight: '80vh' }}>
      <div className="details-grid">
        <img src={product.image} alt={product.name} className="details-image" />
        <div className="details-content">
          <p className="details-category">{product.category}</p>
          <h2>{product.name}</h2>
          <p className="details-description">{product.description}</p>
          <p className="details-price">${product.price.toLocaleString()}</p>
          <div className="details-meta">
            <span>Material: {product.material}</span>
            <span>Size: {product.size}</span>
            <span>Colors: {product.colors.join(", ")}</span>
          </div>
          <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <button
              onClick={addToCart}
              disabled={cartStatus === "adding"}
              style={{
                padding: '0.85rem 2rem',
                backgroundColor: cartStatus === "added" ? "#2a9d2a" : "#111111",
                color: '#ffffff',
                border: 'none',
                cursor: cartStatus === "adding" ? 'wait' : 'pointer',
                fontSize: '0.85rem',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                transition: 'background-color 0.3s',
                minWidth: '180px',
              }}
            >
              {cartStatus === "adding" && "Adding…"}
              {cartStatus === "added" && "✓ Added to Cart"}
              {cartStatus === "error" && "Try Again"}
              {(cartStatus === "idle") && "Add to Cart"}
            </button>
            <button 
              onClick={() => navigate(-1)}
              style={{
                padding: '0.85rem 1.5rem',
                border: '1px solid #1a1a1a',
                backgroundColor: 'white',
                cursor: 'pointer',
                fontSize: '0.85rem',
                letterSpacing: '0.05em'
              }}
            >
              ← Back
            </button>
            <Link 
              to="/cart"
              style={{
                padding: '0.85rem 1.5rem',
                border: '1px solid #e6e2dd',
                display: 'inline-block',
                fontSize: '0.85rem',
                letterSpacing: '0.05em'
              }}
            >
              View Cart
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
