import React from "react";
import { Link } from "react-router-dom";

const ProductCard = ({ product, onClick }) => {
  if (!product || !product.id) {
    return null;
  }

  const cardContent = (
    <>
      <img src={product.image} alt={product.name} className="product-image" />
      <div className="product-info">
        <h3>{product.name}</h3>
        <p className="product-category">{product.category}</p>
        <p className="product-price">${product.price.toLocaleString()}</p>
      </div>
    </>
  );

  // If onClick is provided, use a div with onClick instead of Link
  if (onClick) {
    return (
      <article 
        className="product-card" 
        onClick={() => onClick(product.id)}
        style={{ cursor: 'pointer' }}
      >
        {cardContent}
      </article>
    );
  }

  // Default: use Link for routing
  return (
    <article className="product-card">
      <Link 
        to={`/products/${product.id}`} 
        className="product-link"
        style={{ display: 'block', textDecoration: 'none', color: 'inherit' }}
      >
        {cardContent}
      </Link>
    </article>
  );
};

export default ProductCard;
