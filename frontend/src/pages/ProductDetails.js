import React, { useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [status, setStatus] = useState("idle");

  useEffect(() => {
    const fetchProduct = async () => {
      setStatus("loading");
      try {
        console.log('Fetching product with ID:', id);
        const response = await fetch(`/api/products/${id}`); 
        console.log('Response status:', response.status);
        
        if (!response.ok) {
          throw new Error("Not found");
        }      
        const data = await response.json();
        console.log('Product data:', data);
        setProduct(data);
        setStatus("success");
      } catch (error) {
        console.error('Error fetching product:', error);
        setStatus("error");
      }
    };

    if (id) {
      fetchProduct();
    }
  }, [id]);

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
          <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem' }}>
            <button 
              onClick={() => navigate(-1)}
              style={{
                padding: '0.75rem 1.5rem',
                border: '1px solid #1a1a1a',
                backgroundColor: 'white',
                cursor: 'pointer',
                fontSize: '0.9rem',
                letterSpacing: '0.05em'
              }}
            >
              ← Back
            </button>
            <Link 
              to="/products" 
              className="text-link"
              style={{
                padding: '0.75rem 1.5rem',
                border: '1px solid #e6e2dd',
                display: 'inline-block',
                fontSize: '0.9rem',
                letterSpacing: '0.05em'
              }}
            >
              All Products
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
