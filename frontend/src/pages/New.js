import React, { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import "../styles/main.css";

const New = () => {
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState("loading");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedSize, setSelectedSize] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch("/api/products?category=new");
        if (!response.ok) throw new Error("Failed to fetch");
        const data = await response.json();
        setProducts(data);
        setStatus("success");
      } catch (error) {
        console.error("Error:", error);
        setStatus("error");
      }
    };

    fetchProducts();
  }, []);

  const handleProductClick = async (productId) => {
    try {
      const response = await fetch(`/api/products/${productId}`);
      if (!response.ok) throw new Error("Not found");
      const data = await response.json();
      setSelectedProduct(data);
      setSelectedColor(0);
      setSelectedSize(data.size || "");
      // Scroll to product details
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

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch("/api/products?category=new");
        if (!response.ok) throw new Error("Failed to fetch");
        const data = await response.json();
        setProducts(data);
        setStatus("success");
      } catch (error) {
        console.error("Error:", error);
        setStatus("error");
      }
    };

    fetchProducts();
  }, []);

  return (
    <div className="new-page">
      {/* Hero Section with Full Background Image */}
      <section className="category-hero" style={{
        backgroundImage: "linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.5)), url('https://images.unsplash.com/photo-1530521954074-e64f6810b32d?w=1920&h=1080&fit=crop')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "scroll",
        padding: "0",
        paddingTop: "180px",
        paddingBottom: "100px",
        textAlign: "center",
        color: "white",
        marginTop: "0",
        position: "relative",
        minHeight: "85vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center"
      }}>
        <h1 style={{ fontSize: "3.5rem", margin: "0 0 1.5rem 0", fontWeight: "300", letterSpacing: "0.15em" }}>Latest Products</h1>
        <p style={{ fontSize: "1.1rem", color: "rgba(255,255,255,0.95)", maxWidth: "700px", margin: "0 auto", letterSpacing: "0.05em", lineHeight: "1.6" }}>
          Explore the latest collections, from luggage to travel accessories.
        </p>
      </section>

      {/* Filters Section */}
      <div style={{ padding: "2rem", backgroundColor: "#f9f8f6", borderBottom: "1px solid #e6e2dd" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))", gap: "1rem", fontSize: "0.75rem", letterSpacing: "0.1em", textTransform: "uppercase" }}>
            <button 
              onClick={() => setSelectedProduct(null)}
              style={{ padding: "0.5rem", border: "1px solid #1a1a1a", backgroundColor: selectedProduct ? "transparent" : "#1a1a1a", color: selectedProduct ? "#1a1a1a" : "white", cursor: "pointer" }}
            >
              All New
            </button>
            <button style={{ padding: "0.5rem", border: "1px solid #e6e2dd", backgroundColor: "transparent", cursor: "pointer" }}>This Week</button>
            <button style={{ padding: "0.5rem", border: "1px solid #e6e2dd", backgroundColor: "transparent", cursor: "pointer" }}>This Month</button>
            <button style={{ padding: "0.5rem", border: "1px solid #e6e2dd", backgroundColor: "transparent", cursor: "pointer" }}>Trending</button>
          </div>
        </div>
      </div>

      {/* Product Details Section (when product is selected) */}
      {selectedProduct && (
        <div id="product-details" style={{ backgroundColor: "#fff", borderBottom: "1px solid #e6e2dd" }}>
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
              <div style={{ width: "100%", backgroundColor: "#f5f5f5", marginBottom: "1.5rem", overflow: "hidden" }}>
                <img 
                  src={selectedProduct.image} 
                  alt={selectedProduct.name} 
                  style={{ 
                    width: "100%", 
                    height: "auto", 
                    display: "block",
                    objectFit: "cover",
                    minHeight: "400px"
                  }} 
                />
              </div>
              
              {/* Additional product images */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "0.75rem" }}>
                <div style={{ width: "100%", paddingBottom: "100%", position: "relative", overflow: "hidden", backgroundColor: "#f5f5f5" }}>
                  <img 
                    src="https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?w=400&h=400&fit=crop" 
                    alt="Product detail view 1"
                    style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>
                <div style={{ width: "100%", paddingBottom: "100%", position: "relative", overflow: "hidden", backgroundColor: "#f5f5f5" }}>
                  <img 
                    src="https://source.unsplash.com/Pll7gOlLTpQ/400x400" 
                    alt="Product detail view 2"
                    style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>
                <div style={{ width: "100%", paddingBottom: "100%", position: "relative", overflow: "hidden", backgroundColor: "#f5f5f5" }}>
                  <img 
                    src="https://images.unsplash.com/photo-1569763677153-ff0b50d3c37d?w=400&h=400&fit=crop" 
                    alt="Product detail view 3"
                    style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>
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
                    <div style={{ width: "100%", height: "120px", backgroundColor: "#f5f5f5", borderRadius: "4px", marginBottom: "0.75rem", overflow: "hidden", position: "relative" }}>
                      <img 
                        src="https://source.unsplash.com/Pll7gOlLTpQ/400x300" 
                        alt="Premium Material"
                        style={{ width: "100%", height: "100%", objectFit: "cover" }}
                      />
                    </div>
                    <h4 style={{ fontSize: "0.85rem", fontWeight: "500", marginBottom: "0.5rem" }}>Premium {selectedProduct.material}</h4>
                    <p style={{ fontSize: "0.8rem", color: "#666", lineHeight: "1.5" }}>High-performance materials built to last through years of travel.</p>
                  </div>
                  <div>
                    <div style={{ width: "100%", height: "120px", backgroundColor: "#f5f5f5", borderRadius: "4px", marginBottom: "0.75rem", overflow: "hidden", position: "relative" }}>
                      <img 
                        src="https://images.unsplash.com/photo-1585399781471-4e28fac1df53?w=400&h=300&fit=crop" 
                        alt="TSA-Approved Locks"
                        style={{ width: "100%", height: "100%", objectFit: "cover" }}
                      />
                    </div>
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

      {/* Products Grid */}
      <section style={{ padding: "3rem 2rem", maxWidth: "1400px", margin: "0 auto" }}>
        <h2 style={{ fontSize: "1rem", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "2rem", color: "#999" }}>
          {selectedProduct ? "More New Products" : "All Products"}
        </h2>
        
        {status === "loading" && <p>Loading products...</p>}
        {status === "error" && <p>Failed to load products</p>}
        
        {status === "success" && products.length > 0 ? (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "2rem" }}>
            {products.filter(p => !selectedProduct || p.id !== selectedProduct.id).map((product) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onClick={handleProductClick}
              />
            ))}
          </div>
        ) : (
          <p style={{ textAlign: "center", color: "#999" }}>No products available</p>
        )}
      </section>
    </div>
  );
};

export default New;
