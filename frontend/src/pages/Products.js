import React, { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState("idle");

  useEffect(() => {
    const fetchProducts = async () => {
      setStatus("loading");
      try {
        const response = await fetch(`${process.env.REACT_APP_API_URL || ""}/api/products`);
        const data = await response.json();
        setProducts(Array.isArray(data) ? data : data.data || []);
        setStatus("success");
      } catch (error) {
        setStatus("error");
      }
    };

    fetchProducts();
  }, []);

  return (
    <div className="page">
      <div className="section-header">
        <h2>All Products</h2>
        <p>Explore the full lineup of luxury-inspired travel essentials.</p>
      </div>
      {status === "loading" && <p className="status">Loading products...</p>}
      {status === "error" && (
        <p className="status error">Unable to load products.</p>
      )}
      <div className="product-grid">
        {products.map((product) => (
          <ProductCard key={product.id || product._id || product.name} product={product} />
        ))}
      </div>
    </div>
  );
};

export default Products;
