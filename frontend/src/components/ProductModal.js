import React, { useEffect, useState } from "react";

const ProductModal = ({ productId, onClose }) => {
  const [product, setProduct] = useState(null);
  const [status, setStatus] = useState("loading");
  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedSize, setSelectedSize] = useState("");

  useEffect(() => {
    if (!productId) return;

    const fetchProduct = async () => {
      setStatus("loading");
      try {
        const response = await fetch(`${process.env.REACT_APP_API_URL || ""}/api/products/${productId}`);
        if (!response.ok) throw new Error("Not found");
        const data = await response.json();
        setProduct(data);
        setSelectedColor(0);
        setSelectedSize(data.size || "");
        setStatus("success");
      } catch (error) {
        console.error("Error fetching product:", error);
        setStatus("error");
      }
    };

    fetchProduct();
  }, [productId]);

  // Close on ESC key
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  if (!productId) return null;

  return (
    <div
      className="modal-overlay"
      onClick={onClose}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: "rgba(0, 0, 0, 0.75)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
        padding: "2rem",
        overflowY: "auto",
      }}
    >
      <div
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
        style={{
          backgroundColor: "white",
          borderRadius: "12px",
          maxWidth: "1000px",
          width: "100%",
          maxHeight: "90vh",
          overflowY: "auto",
          position: "relative",
          boxShadow: "0 20px 60px rgba(0, 0, 0, 0.3)",
        }}
      >
        <button
          onClick={onClose}
          style={{
            position: "absolute",
            top: "1rem",
            right: "1rem",
            width: "40px",
            height: "40px",
            border: "none",
            backgroundColor: "rgba(0, 0, 0, 0.1)",
            borderRadius: "50%",
            cursor: "pointer",
            fontSize: "1.5rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 10,
            transition: "background-color 0.2s",
          }}
          onMouseEnter={(e) =>
            (e.target.style.backgroundColor = "rgba(0, 0, 0, 0.2)")
          }
          onMouseLeave={(e) =>
            (e.target.style.backgroundColor = "rgba(0, 0, 0, 0.1)")
          }
        >
          ×
        </button>

        {status === "loading" && (
          <div style={{ padding: "4rem", textAlign: "center" }}>
            <p>Loading product...</p>
          </div>
        )}

        {status === "error" && (
          <div style={{ padding: "4rem", textAlign: "center" }}>
            <p style={{ color: "#d32f2f" }}>Failed to load product details.</p>
            <button
              onClick={onClose}
              style={{
                marginTop: "1rem",
                padding: "0.5rem 1.5rem",
                border: "1px solid #1a1a1a",
                backgroundColor: "white",
                cursor: "pointer",
              }}
            >
              Close
            </button>
          </div>
        )}

        {status === "success" && product && (
          <div>
            {/* Breadcrumb */}
            <div
              style={{
                padding: "1.5rem 2rem 0.5rem",
                fontSize: "0.75rem",
                color: "#999",
                borderBottom: "1px solid #e6e2dd",
              }}
            >
              {product.category.charAt(0).toUpperCase() + product.category.slice(1)} &gt; Collection &gt; {product.name}
            </div>

            {/* Main Content */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: window.innerWidth > 768 ? "1fr 1fr" : "1fr",
                gap: "3rem",
                padding: "2rem",
              }}
            >
              {/* Left: Product Images */}
              <div>
                {product.isNew && (
                  <div
                    style={{
                      display: "inline-block",
                      padding: "0.25rem 0.75rem",
                      backgroundColor: "#f5f5f5",
                      fontSize: "0.7rem",
                      letterSpacing: "0.1em",
                      marginBottom: "1rem",
                      textTransform: "uppercase",
                      fontWeight: "500",
                    }}
                  >
                    New
                  </div>
                )}
                <img
                  src={product.image}
                  alt={product.name}
                  style={{
                    width: "100%",
                    height: "auto",
                    borderRadius: "4px",
                    objectFit: "cover",
                    marginBottom: "1.5rem",
                  }}
                />
                
                {/* Additional product images would go here */}
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(3, 1fr)",
                    gap: "0.75rem",
                  }}
                >
                  <div
                    style={{
                      aspectRatio: "1",
                      background: "#f5f5f5",
                      borderRadius: "4px",
                    }}
                  />
                  <div
                    style={{
                      aspectRatio: "1",
                      background: "#f5f5f5",
                      borderRadius: "4px",
                    }}
                  />
                  <div
                    style={{
                      aspectRatio: "1",
                      background: "#f5f5f5",
                      borderRadius: "4px",
                    }}
                  />
                </div>
              </div>

              {/* Right: Product Details */}
              <div style={{ paddingRight: "1rem" }}>
                {/* Category Label */}
                <p
                  style={{
                    fontSize: "0.7rem",
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                    color: "#999",
                    marginBottom: "0.5rem",
                  }}
                >
                  {product.category}
                </p>

                {/* Product Name */}
                <h2
                  style={{
                    fontSize: "2rem",
                    marginBottom: "1rem",
                    fontWeight: "400",
                    letterSpacing: "0.02em",
                  }}
                >
                  {product.name}
                </h2>

                {/* Description */}
                <p
                  style={{
                    fontSize: "0.95rem",
                    lineHeight: "1.7",
                    color: "#5f5f5f",
                    marginBottom: "1rem",
                  }}
                >
                  {product.description}
                </p>

                {/* Read More Link */}
                <a
                  href="#"
                  onClick={(e) => e.preventDefault()}
                  style={{
                    fontSize: "0.85rem",
                    color: "#d32f2f",
                    textDecoration: "underline",
                    marginBottom: "1.5rem",
                    display: "inline-block",
                  }}
                >
                  Read more +
                </a>

                {/* Size Guide */}
                <div style={{ marginBottom: "1.5rem" }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: "0.75rem",
                    }}
                  >
                    <span
                      style={{
                        fontSize: "0.85rem",
                        fontWeight: "500",
                      }}
                    >
                      Size guide
                    </span>
                  </div>
                  <select
                    value={selectedSize}
                    onChange={(e) => setSelectedSize(e.target.value)}
                    style={{
                      width: "100%",
                      padding: "0.85rem 1rem",
                      border: "1px solid #e0e0e0",
                      fontSize: "0.9rem",
                      cursor: "pointer",
                      appearance: "none",
                      backgroundImage:
                        "url(\"data:image/svg+xml;charset=UTF-8,%3csvg width='14' height='8' viewBox='0 0 14 8' fill='none' xmlns='http://www.w3.org/2000/svg'%3e%3cpath d='M1 1L7 7L13 1' stroke='%23000' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3e%3c/svg%3e\")",
                      backgroundRepeat: "no-repeat",
                      backgroundPosition: "right 1rem center",
                      paddingRight: "3rem",
                    }}
                  >
                    <option>{product.name} - {product.size}</option>
                  </select>
                </div>

                {/* Color Selection */}
                <div style={{ marginBottom: "1.5rem" }}>
                  <div
                    style={{
                      fontSize: "0.85rem",
                      marginBottom: "0.75rem",
                    }}
                  >
                    Colour:{" "}
                    <span style={{ fontWeight: "500" }}>
                      {product.colors[selectedColor]}
                    </span>
                  </div>
                  <div style={{ display: "flex", gap: "0.75rem" }}>
                    {product.colors.map((color, index) => (
                      <button
                        key={index}
                        onClick={() => setSelectedColor(index)}
                        style={{
                          width: "40px",
                          height: "40px",
                          border:
                            selectedColor === index
                              ? "2px solid #1a1a1a"
                              : "1px solid #d0d0d0",
                          borderRadius: "4px",
                          cursor: "pointer",
                          backgroundColor: getColorHex(color),
                          transition: "border 0.2s",
                        }}
                        title={color}
                      />
                    ))}
                  </div>
                  {product.colors.length > 3 && (
                    <div
                      style={{
                        fontSize: "0.75rem",
                        color: "#999",
                        marginTop: "0.5rem",
                      }}
                    >
                      +{product.colors.length - 3} more colors available
                    </div>
                  )}
                </div>

                {/* Add to Wishlist */}
                <button
                  style={{
                    background: "none",
                    border: "none",
                    color: "#d32f2f",
                    fontSize: "0.85rem",
                    textDecoration: "underline",
                    cursor: "pointer",
                    padding: "0.5rem 0",
                    marginBottom: "2rem",
                  }}
                >
                  ♡ Add to Wishlist
                </button>

                {/* Key Elements Section */}
                <div
                  style={{
                    borderTop: "1px solid #e6e2dd",
                    paddingTop: "1.5rem",
                    marginBottom: "2rem",
                  }}
                >
                  <h3
                    style={{
                      fontSize: "0.85rem",
                      fontWeight: "500",
                      marginBottom: "1.5rem",
                      color: "#d32f2f",
                    }}
                  >
                    Key Elements
                  </h3>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(2, 1fr)",
                      gap: "1.5rem",
                    }}
                  >
                    {/* Feature 1 */}
                    <div>
                      <div
                        style={{
                          width: "100%",
                          height: "120px",
                          background: "#f5f5f5",
                          borderRadius: "4px",
                          marginBottom: "0.75rem",
                        }}
                      />
                      <h4
                        style={{
                          fontSize: "0.85rem",
                          fontWeight: "500",
                          marginBottom: "0.5rem",
                        }}
                      >
                        Premium {product.material}
                      </h4>
                      <p
                        style={{
                          fontSize: "0.8rem",
                          color: "#666",
                          lineHeight: "1.5",
                        }}
                      >
                        High-performance materials built to last through years of
                        travel.
                      </p>
                    </div>

                    {/* Feature 2 */}
                    <div>
                      <div
                        style={{
                          width: "100%",
                          height: "120px",
                          background: "#f5f5f5",
                          borderRadius: "4px",
                          marginBottom: "0.75rem",
                        }}
                      />
                      <h4
                        style={{
                          fontSize: "0.85rem",
                          fontWeight: "500",
                          marginBottom: "0.5rem",
                        }}
                      >
                        TSA-Approved Locks
                      </h4>
                      <p
                        style={{
                          fontSize: "0.8rem",
                          color: "#666",
                          lineHeight: "1.5",
                        }}
                      >
                        Secure locks that can be opened by security without causing
                        damage.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Specifications */}
                <div
                  style={{
                    background: "#f9f9f9",
                    padding: "1.25rem",
                    borderRadius: "4px",
                    marginBottom: "1.5rem",
                  }}
                >
                  <div
                    style={{
                      display: "grid",
                      gap: "0.75rem",
                      fontSize: "0.85rem",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                      }}
                    >
                      <span style={{ color: "#666" }}>Material:</span>
                      <span style={{ fontWeight: "500" }}>{product.material}</span>
                    </div>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                      }}
                    >
                      <span style={{ color: "#666" }}>Size:</span>
                      <span style={{ fontWeight: "500" }}>{product.size}</span>
                    </div>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                      }}
                    >
                      <span style={{ color: "#666" }}>Price:</span>
                      <span style={{ fontWeight: "600", fontSize: "1.1rem" }}>
                        ${product.price.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Add to Cart Button */}
                <button
                  style={{
                    width: "100%",
                    padding: "1rem",
                    backgroundColor: "#1a1a1a",
                    color: "white",
                    border: "none",
                    cursor: "pointer",
                    fontSize: "0.85rem",
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                    fontWeight: "500",
                    transition: "background-color 0.2s",
                  }}
                  onMouseEnter={(e) => (e.target.style.backgroundColor = "#333")}
                  onMouseLeave={(e) =>
                    (e.target.style.backgroundColor = "#1a1a1a")
                  }
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// Helper function to get color hex codes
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

export default ProductModal;
