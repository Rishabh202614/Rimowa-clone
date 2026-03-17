import React, { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";

const Luggage = () => {
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState("idle");
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedSize, setSelectedSize] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      setStatus("loading");
      try {
        const response = await fetch(`${process.env.REACT_APP_API_URL || ""}/api/products?category=luggage`);
        const data = await response.json();
        setProducts(Array.isArray(data) ? data : data.data || []);
        setStatus("success");
      } catch (error) {
        setStatus("error");
      }
    };

    fetchProducts();
  }, []);

  const handleProductClick = async (productId) => {
    try {
      const response = await fetch(`${process.env.REACT_APP_API_URL || ""}/api/products/${productId}`);
      if (!response.ok) throw new Error("Not found");
      const data = await response.json();
      setSelectedProduct(data);
      setSelectedColor(0);
      setSelectedSize(data.size || "");
      setTimeout(() => {
        document.getElementById("product-details")?.scrollIntoView({ 
          behavior: "smooth",
          block: "start"
        });
      }, 100);
    } catch (error) {
      console.error("Error fetching product:", error);
    }
  };

  const getColorHex = (colorName) => {
    const colorMap = {
      Graphite: "#4a4a4a",
      Sand: "#d4c5a9",
      Midnight: "#1a1a2e",
      Onyx: "#0f0f0f",
      Stone: "#c7bdb1",
      Champagne: "#f7e7ce",
      Obsidian: "#2d2d2d",
      Quartz: "#e8e0d5",
      Navy: "#1e3a5f",
      Slate: "#6c7a89",
      Ivory: "#f5f3ed",
      Rose: "#e8c4c4",
      Black: "#000000",
      Cognac: "#a0522d",
      Olive: "#808000",
      Charcoal: "#36454f",
      Burgundy: "#800020",
      Grey: "#808080",
      Tan: "#d2b48c",
      Gold: "#ffd700",
      Silver: "#c0c0c0",
      Platinum: "#e5e4e2",
      "Rose Gold": "#b76e79",
      "Forest Green": "#228b22",
      Custom: "#ffffff",
    };
    return colorMap[colorName] || "#cccccc";
  };

  const filters = [
    { id: "all", label: "All luggage" },
    { id: "short-trips", label: "Short trips" },
    { id: "emblematic", label: "Emblematic pieces" },
    { id: "long-haul", label: "Long haul" },
    { id: "business", label: "Business selection" },
    { id: "size-range", label: "Size range by collection" },
  ];

  return (
    <div className="page">
      <div className="section-header">
        <h1 style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>All luggage</h1>
      </div>

      {/* Filter Section */}
      <div className="filter-section" style={{ borderBottom: "1px solid #e6e2dd", paddingBottom: "1.5rem", marginBottom: "3rem" }}>
        <div className="filter-tabs" style={{ display: "flex", gap: "2rem", overflowX: "auto", paddingBottom: "1rem" }}>
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              style={{
                background: "none",
                border: "none",
                padding: "0.5rem 0",
                cursor: "pointer",
                fontSize: "0.875rem",
                color: activeFilter === filter.id ? "#1a1a1a" : "#999",
                borderBottom: activeFilter === filter.id ? "2px solid #1a1a1a" : "none",
                fontWeight: activeFilter === filter.id ? "500" : "400",
                whiteSpace: "nowrap",
              }}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      {/* Most Searched Section */}
      <div style={{ marginBottom: "4rem" }}>
        <p style={{ fontSize: "0.75rem", color: "#999", letterSpacing: "0.1em", marginBottom: "1.5rem" }}>MOST SEARCHED</p>
        <h2 style={{ fontSize: "2rem", marginBottom: "3rem", fontWeight: "300" }}>Find the best size for your journey</h2>
        {status === "loading" && <p className="status">Loading products...</p>}
        {status === "error" && (
          <p className="status error">Unable to load products.</p>
        )}
        <div className="product-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "2rem", marginBottom: "4rem" }}>
          {products.slice(0, 3).filter(p => !selectedProduct || p.id !== selectedProduct.id).map((product) => (
            <ProductCard key={product.id || product._id || product.name} product={product} onClick={handleProductClick} />
          ))}
        </div>
      </div>

      {/* Product Details Section (when product is selected) */}
      {selectedProduct && (
        <div id="product-details" style={{ backgroundColor: "#fff", borderBottom: "1px solid #e6e2dd", marginBottom: "4rem" }}>
          {/* Breadcrumb */}
          <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "1.5rem 2rem 0.5rem", fontSize: "0.75rem", color: "#999" }}>
            {selectedProduct.category.charAt(0).toUpperCase() + selectedProduct.category.slice(1)} &gt; Collection &gt; {selectedProduct.name}
          </div>

          {/* Main Product Content */}
          <div style={{ maxWidth: "1400px", margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", padding: "2rem" }}>
            {/* Left: Product Images */}
            <div>
              {selectedProduct.isNew && (
                <div style={{ display: "inline-block", padding: "0.25rem 0.75rem", backgroundColor: "#f5f5f5", fontSize: "0.7rem", letterSpacing: "0.1em", marginBottom: "1rem", textTransform: "uppercase", fontWeight: "500" }}>
                  New
                </div>
              )}
              <img src={selectedProduct.image} alt={selectedProduct.name} style={{ width: "100%", height: "auto", marginBottom: "1.5rem" }} />
              
              {/* Additional product images */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "0.75rem" }}>
                <div style={{ aspectRatio: "1", background: "#f5f5f5" }} />
                <div style={{ aspectRatio: "1", background: "#f5f5f5" }} />
                <div style={{ aspectRatio: "1", background: "#f5f5f5" }} />
              </div>
            </div>

            {/* Right: Product Details */}
            <div>
              {/* Category Label */}
              <p style={{ fontSize: "0.7rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "#999", marginBottom: "0.5rem" }}>
                {selectedProduct.category}
              </p>

              {/* Product Name */}
              <h2 style={{ fontSize: "2rem", marginBottom: "1rem", fontWeight: "400", letterSpacing: "0.02em" }}>
                {selectedProduct.name}
              </h2>

              {/* Description */}
              <p style={{ fontSize: "0.95rem", lineHeight: "1.7", color: "#5f5f5f", marginBottom: "1rem" }}>
                {selectedProduct.description}
              </p>

              {/* Read More Link */}
              <a href="#" onClick={(e) => e.preventDefault()} style={{ fontSize: "0.85rem", color: "#d32f2f", textDecoration: "underline", marginBottom: "1.5rem", display: "inline-block" }}>
                Read more +
              </a>

              {/* Size Guide */}
              <div style={{ marginBottom: "1.5rem" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.75rem" }}>
                  <span style={{ fontSize: "0.85rem", fontWeight: "500" }}>Size guide</span>
                </div>
                <select value={selectedSize} onChange={(e) => setSelectedSize(e.target.value)} style={{ width: "100%", padding: "0.85rem 1rem", border: "1px solid #e0e0e0", fontSize: "0.9rem", cursor: "pointer", appearance: "none", backgroundImage: "url(\"data:image/svg+xml;charset=UTF-8,%3csvg width='14' height='8' viewBox='0 0 14 8' fill='none' xmlns='http://www.w3.org/2000/svg'%3e%3cpath d='M1 1L7 7L13 1' stroke='%23000' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3e%3c/svg%3e\")", backgroundRepeat: "no-repeat", backgroundPosition: "right 1rem center", paddingRight: "3rem" }}>
                  <option>{selectedProduct.name} - {selectedProduct.size}</option>
                </select>
              </div>

              {/* Color Selection */}
              <div style={{ marginBottom: "1.5rem" }}>
                <div style={{ fontSize: "0.85rem", marginBottom: "0.75rem" }}>
                  Colour: <span style={{ fontWeight: "500" }}>{selectedProduct.colors[selectedColor]}</span>
                </div>
                <div style={{ display: "flex", gap: "0.75rem" }}>
                  {selectedProduct.colors.map((color, index) => (
                    <button key={index} onClick={() => setSelectedColor(index)} style={{ width: "40px", height: "40px", border: selectedColor === index ? "2px solid #1a1a1a" : "1px solid #d0d0d0", borderRadius: "4px", cursor: "pointer", backgroundColor: getColorHex(color), transition: "border 0.2s" }} title={color} />
                  ))}
                </div>
              </div>

              {/* Add to Wishlist */}
              <button style={{ background: "none", border: "none", color: "#d32f2f", fontSize: "0.85rem", textDecoration: "underline", cursor: "pointer", padding: "0.5rem 0", marginBottom: "2rem" }}>
                ♡ Add to Wishlist
              </button>

              {/* Key Elements Section */}
              <div style={{ borderTop: "1px solid #e6e2dd", paddingTop: "1.5rem", marginBottom: "2rem" }}>
                <h3 style={{ fontSize: "0.85rem", fontWeight: "500", marginBottom: "1.5rem", color: "#d32f2f" }}>Key Elements</h3>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "1.5rem" }}>
                  <div>
                    <div style={{ width: "100%", height: "120px", background: "#f5f5f5", borderRadius: "4px", marginBottom: "0.75rem" }} />
                    <h4 style={{ fontSize: "0.85rem", fontWeight: "500", marginBottom: "0.5rem" }}>Premium {selectedProduct.material}</h4>
                    <p style={{ fontSize: "0.8rem", color: "#666", lineHeight: "1.5" }}>High-performance materials built to last through years of travel.</p>
                  </div>
                  <div>
                    <div style={{ width: "100%", height: "120px", background: "#f5f5f5", borderRadius: "4px", marginBottom: "0.75rem" }} />
                    <h4 style={{ fontSize: "0.85rem", fontWeight: "500", marginBottom: "0.5rem" }}>TSA-Approved Locks</h4>
                    <p style={{ fontSize: "0.8rem", color: "#666", lineHeight: "1.5" }}>Secure locks that can be opened by security without causing damage.</p>
                  </div>
                </div>
              </div>

              {/* Specifications */}
              <div style={{ background: "#f9f9f9", padding: "1.25rem", borderRadius: "4px", marginBottom: "1.5rem" }}>
                <div style={{ display: "grid", gap: "0.75rem", fontSize: "0.85rem" }}>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ color: "#666" }}>Material:</span>
                    <span style={{ fontWeight: "500" }}>{selectedProduct.material}</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ color: "#666" }}>Size:</span>
                    <span style={{ fontWeight: "500" }}>{selectedProduct.size}</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ color: "#666" }}>Price:</span>
                    <span style={{ fontWeight: "600", fontSize: "1.1rem" }}>${selectedProduct.price.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {/* Add to Cart Button */}
              <button style={{ width: "100%", padding: "1rem", backgroundColor: "#1a1a1a", color: "white", border: "none", cursor: "pointer", fontSize: "0.85rem", letterSpacing: "0.15em", textTransform: "uppercase", fontWeight: "500", transition: "background-color 0.2s" }} onMouseEnter={(e) => (e.target.style.backgroundColor = "#333")} onMouseLeave={(e) => (e.target.style.backgroundColor = "#1a1a1a")}>
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Signature Materials Section */}
      <div style={{ marginBottom: "4rem" }}>
        <h2 style={{ fontSize: "2rem", marginBottom: "3rem", fontWeight: "300" }}>Your choice of three signature materials</h2>
        <div className="product-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "2rem" }}>
          {products.slice(3, 6).filter(p => !selectedProduct || p.id !== selectedProduct.id).map((product) => (
            <ProductCard key={product.id || product._id || product.name} product={product} onClick={handleProductClick} />
          ))}
        </div>
      </div>

      {/* All Products Section */}
      <div>
        <h2 style={{ fontSize: "2rem", marginBottom: "3rem", fontWeight: "300", marginTop: "4rem" }}>All Luggage</h2>
        <div className="product-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "2rem" }}>
          {status !== "loading" && status !== "error" && products.filter(p => !selectedProduct || p.id !== selectedProduct.id).map((product) => (
            <ProductCard key={product.id || product._id || product.name} product={product} onClick={handleProductClick} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Luggage;
