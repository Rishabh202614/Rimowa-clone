import React, { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";

const navMenuData = {
  new: {
    title: "NEW",
    categories: [
      {
        title: "COLLECTIONS",
        links: [
          { label: "Latest Collections", href: "/products?category=new" },
          { label: "Classic in Titanium", href: "/products?filter=titanium" },
          { label: "Powder Blue Collection", href: "/products?filter=blue" },
          { label: "Terracotta & Clay", href: "/products?filter=terracotta" },
          { label: "The Harness Backpack", href: "/products?filter=harness" },
          { label: "All new products", href: "/products?category=new" },
        ]
      },
    ],
    featured: [
      { 
        title: "Introducing the Classic Titanium Collection",
        subtitle: "Timeless Travel, Reimagined",
        image: "https://images.unsplash.com/photo-1585399781471-4e28fac1df53?w=600&h=600&fit=crop"
      },
      { 
        title: "Powder Blue Collection",
        subtitle: "Explore Our Newest Seasonal Hue",
        image: "https://images.unsplash.com/photo-1569763677153-ff0b50d3c37d?w=600&h=600&fit=crop"
      },
      { 
        title: "Terracotta & Clay Collection",
        subtitle: "Discover",
        image: "https://images.unsplash.com/photo-1495679274568-642cab08b41a?w=600&h=600&fit=crop"
      },
    ],
  },
  luggage: {
    title: "LUGGAGE",
    categories: [
      {
        title: "COLLECTIONS",
        links: [
          { label: "All luggage", href: "/luggage" },
          { label: "Short trips", href: "/luggage#short" },
          { label: "Emblematic pieces", href: "/luggage#emblematic" },
          { label: "Long haul", href: "/luggage#longhaul" },
          { label: "Business selection", href: "/luggage#business" },
          { label: "Size range by collection", href: "/luggage#size" },
        ]
      },
    ],
    featured: [
      { 
        title: "Cabin Size",
        subtitle: "Perfect for short trips",
        image: "https://images.unsplash.com/photo-1585399781471-4e28fac1df53?w=600&h=600&fit=crop"
      },
      { 
        title: "Check-In Size",
        subtitle: "Ideal for weekend getaways",
        image: "https://images.unsplash.com/photo-1569763677153-ff0b50d3c37d?w=600&h=600&fit=crop"
      },
      { 
        title: "Trunk Size",
        subtitle: "Ultimate travel companion",
        image: "https://images.unsplash.com/photo-1495679274568-642cab08b41a?w=600&h=600&fit=crop"
      },
    ],
  },
  bags: {
    title: "BAGS",
    categories: [
      {
        title: "CATEGORIES",
        links: [
          { label: "Crossbodies", href: "/bags#crossbody" },
          { label: "Totes", href: "/bags#totes" },
          { label: "Backpacks", href: "/bags#backpacks" },
          { label: "Briefcases", href: "/bags#briefcases" },
          { label: "Duffle Bags", href: "/bags#duffle" },
          { label: "Shoulder Bags", href: "/bags#shoulder" },
          { label: "See all shapes", href: "/bags" },
        ]
      },
      {
        title: "FAVOURITES",
        links: [
          { label: "Leather", href: "/bags?material=leather" },
          { label: "Nylon", href: "/bags?material=nylon" },
          { label: "Aluminium", href: "/bags?material=aluminium" },
          { label: "Business Bags", href: "/bags#business" },
          { label: "Travel Bags", href: "/bags#travel" },
        ]
      },
      {
        title: "HIGHLIGHTS",
        links: [
          { label: "Everyday mobility", href: "/bags#everyday" },
          { label: "Bag Straps", href: "/bags#straps" },
          { label: "All gifts", href: "/bags#gifts" },
          { label: "Emblematic pieces", href: "/bags#emblematic" },
        ]
      },
    ],
    featured: [
      { 
        title: "Groove",
        subtitle: "Elegant bags with purpose",
        image: "https://images.unsplash.com/photo-1566022592519-30f6b25b6bfa?w=600&h=600&fit=crop"
      },
      { 
        title: "Original",
        subtitle: "An aluminium companion for any occasion",
        image: "https://images.unsplash.com/photo-1585399781471-4e28fac1df53?w=600&h=600&fit=crop"
      },
      { 
        title: "Never Still",
        subtitle: "Functional designs for daily life",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=600&fit=crop"
      },
      { 
        title: "Personal",
        subtitle: "Portable pieces in iconic materials",
        image: "https://images.unsplash.com/photo-1559056199-641a0ac8b8d5?w=600&h=600&fit=crop"
      },
      { 
        title: "Attaché",
        subtitle: "The aluminium minimalist briefcase",
        image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&h=600&fit=crop"
      },
    ],
  },
  accessories: {
    title: "ACCESSORIES",
    categories: [
      {
        title: "CATEGORIES",
        links: [
          { label: "All accessories", href: "/accessories" },
          { label: "Travel kits", href: "/accessories#kits" },
          { label: "Tech cases", href: "/accessories#tech" },
          { label: "Packing essentials", href: "/accessories#packing" },
          { label: "Care products", href: "/accessories#care" },
        ]
      },
    ],
    featured: [
      { 
        title: "Travel Kits",
        subtitle: "Complete your journey",
        image: "https://images.unsplash.com/photo-1546456073-92b9c080a406?w=600&h=600&fit=crop"
      },
      { 
        title: "Tech Cases",
        subtitle: "Protect your devices",
        image: "https://images.unsplash.com/photo-1495679274568-642cab08b41a?w=600&h=600&fit=crop"
      },
      { 
        title: "Packing Essentials",
        subtitle: "Organize with style",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=600&fit=crop"
      },
    ],
  },
  specialties: {
    title: "SPECIALTIES",
    categories: [
      {
        title: "COLLECTIONS",
        links: [
          { label: "All specialties", href: "/specialties" },
          { label: "Limited editions", href: "/specialties#limited" },
          { label: "Collaborations", href: "/specialties#collab" },
          { label: "Special collections", href: "/specialties#collections" },
        ]
      },
    ],
    featured: [
      { 
        title: "Limited Editions",
        subtitle: "Exclusive designs",
        image: "https://images.unsplash.com/photo-1585399781471-4e28fac1df53?w=600&h=600&fit=crop"
      },
      { 
        title: "Collaborations",
        subtitle: "Designer partnerships",
        image: "https://images.unsplash.com/photo-1569763677153-ff0b50d3c37d?w=600&h=600&fit=crop"
      },
      { 
        title: "Special Collections",
        subtitle: "Curated selections",
        image: "https://images.unsplash.com/photo-1566022592519-30f6b25b6bfa?w=600&h=600&fit=crop"
      },
    ],
  },
  customise: {
    title: "CUSTOMISE",
    categories: [
      {
        title: "OPTIONS",
        links: [
          { label: "Personalise your items", href: "/customise" },
          { label: "Monogramming", href: "/customise#mono" },
          { label: "Color options", href: "/customise#colors" },
        ]
      },
    ],
    featured: [
      { 
        title: "Monogramming",
        subtitle: "Add your personal touch",
        image: "https://images.unsplash.com/photo-1585399781471-4e28fac1df53?w=600&h=600&fit=crop"
      },
      { 
        title: "Color Options",
        subtitle: "Choose your style",
        image: "https://images.unsplash.com/photo-1569763677153-ff0b50d3c37d?w=600&h=600&fit=crop"
      },
      { 
        title: "Custom Combinations",
        subtitle: "Mix and match",
        image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&h=600&fit=crop"
      },
    ],
  },
  services: {
    title: "SERVICES",
    categories: [
      {
        title: "SUPPORT",
        links: [
          { label: "Concierge services", href: "/services" },
          { label: "Repair & maintenance", href: "/services#repair" },
          { label: "Returns & support", href: "/services#support" },
        ]
      },
    ],
    featured: [
      { 
        title: "Repair & Maintenance",
        subtitle: "Keep your luggage perfect",
        image: "https://images.unsplash.com/photo-1585399781471-4e28fac1df53?w=600&h=600&fit=crop"
      },
      { 
        title: "Extended Warranty",
        subtitle: "Peace of mind",
        image: "https://images.unsplash.com/photo-1569763677153-ff0b50d3c37d?w=600&h=600&fit=crop"
      },
      { 
        title: "Concierge Support",
        subtitle: "Always here to help",
        image: "https://images.unsplash.com/photo-1566022592519-30f6b25b6bfa?w=600&h=600&fit=crop"
      },
    ],
  },
  discover: {
    title: "DISCOVER",
    categories: [
      {
        title: "BROWSE",
        links: [
          { label: "All", href: "/discover" },
          { label: "Trending now", href: "/discover#trending" },
          { label: "New arrivals", href: "/discover#new" },
          { label: "Best sellers", href: "/discover#bestsellers" },
        ]
      },
    ],
    featured: [
      { 
        title: "Trending Now",
        subtitle: "What everyone loves",
        image: "https://images.unsplash.com/photo-1585399781471-4e28fac1df53?w=600&h=600&fit=crop"
      },
      { 
        title: "New Arrivals",
        subtitle: "Latest additions",
        image: "https://images.unsplash.com/photo-1569763677153-ff0b50d3c37d?w=600&h=600&fit=crop"
      },
      { 
        title: "Best Sellers",
        subtitle: "Customer favorites",
        image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&h=600&fit=crop"
      },
    ],
  },
};

const fallbackMenuImage =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 600 600'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0%' stop-color='%23e9e7e3'/><stop offset='100%' stop-color='%23d7d2cb'/></linearGradient></defs><rect width='600' height='600' fill='url(%23g)'/><text x='50%' y='52%' text-anchor='middle' font-family='Arial' font-size='28' fill='%238a8277' letter-spacing='3'>ADRASTI</text></svg>";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const location = useLocation();

  const isAuthPage = location.pathname === "/login" || location.pathname === "/signup" || location.pathname === "/profile";
  
  useEffect(() => {
    // Check if user is logged in
    const userData = localStorage.getItem("user");
    setIsLoggedIn(!!userData);
  }, [location.pathname]);
  const isCategoryPage = ["/new", "/luggage", "/bags", "/accessories", "/specialties", "/customise", "/services", "/discover"].includes(location.pathname);
  const isNewPage = location.pathname === "/new";

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 12);
      // Close dropdown when scrolling
      if (activeDropdown) {
        setActiveDropdown(null);
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navItems = [
    { key: "new", label: "NEW", path: "/new" },
    { key: "luggage", label: "LUGGAGE", path: "/luggage" },
    { key: "bags", label: "BAGS", path: "/bags" },
    { key: "accessories", label: "ACCESSORIES", path: "/accessories" },
    { key: "specialties", label: "SPECIALTIES", path: "/specialties" },
    { key: "customise", label: "CUSTOMISE", path: "/customise" },
    { key: "services", label: "SERVICES", path: "/services" },
    { key: "discover", label: "DISCOVER", path: "/discover" },
  ];

  return (
    <header className={`navbar ${isScrolled ? "is-scrolled" : ""} ${isAuthPage ? "navbar-simple" : ""} ${isNewPage ? "navbar-transparent" : ""}`}>
      <div className="navbar-sections">
        <div className="top-bar">
          <div className="top-bar-inner">
            <div className="region">India</div>
            <div className="language">English</div>
          </div>
        </div>
        <div className="navbar-main">
          <div className="navbar-spacer" />
          <div className="brand">ADRASTI</div>      
          <div className="navbar-right">
            <div className="search-box">
              <span className="search-icon">⌕</span>
              <input type="text" placeholder="Search" />
            </div>
            <NavLink to={isLoggedIn ? "/profile" : "/login"} className="icon-link" aria-label="Account">
              <span>👤</span>
            </NavLink>
            <NavLink to="/products" className="icon-link" aria-label="Wishlist">
              <span>♡</span>
            </NavLink>
          </div>
        </div>
        <div className="nav-sub">
          <nav className="nav-sub-inner" style={{ position: "relative" }}>
            {navItems.map((item) => (
              <div 
                key={item.key}
                style={{ position: "static" }}
                onMouseEnter={() => setActiveDropdown(item.key)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <NavLink 
                  to={item.path}
                  style={{ 
                    position: "relative",
                    paddingBottom: "0.5rem",
                  }}
                >
                  {item.label}
                </NavLink>
                
                {/* Dropdown Menu */}
                {activeDropdown === item.key && (
                  <div 
                    style={{
                      position: "absolute",
                      top: "100%",
                      left: "50%",
                      transform: "translateX(-50%)",
                      width: "100vw",
                      backgroundColor: "#ffffff",
                      borderTop: "1px solid #e6e2dd",
                      padding: "2.25rem 0",
                      zIndex: 1000,
                      boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
                    }}
                    onMouseEnter={() => setActiveDropdown(item.key)}
                    onMouseLeave={() => setActiveDropdown(null)}
                  >
                    <div style={{ maxWidth: "1320px", margin: "0 auto", padding: "0 2.5rem", display: "grid", gridTemplateColumns: `repeat(${navMenuData[item.key]?.categories?.length || 1}, 1fr) 1.2fr`, gap: "2.1rem" }}>
                      {/* Categories Sections */}
                      {navMenuData[item.key]?.categories?.map((category, catIdx) => (
                        <div key={catIdx}>
                          <p style={{ fontSize: "0.65rem", color: "#999", letterSpacing: "0.2em", fontWeight: "700", marginBottom: "1.5rem", textTransform: "uppercase" }}>
                            {category.title}
                          </p>
                          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                            {category.links.map((link, i) => (
                              <li key={i} style={{ marginBottom: "1rem" }}>
                                <a href={link.href} style={{ color: "#1a1a1a", textDecoration: "none", fontSize: "0.8rem", lineHeight: "1.5", fontWeight: "400", transition: "color 0.2s" }} 
                                   onMouseEnter={(e) => e.target.style.color = "#999"}
                                   onMouseLeave={(e) => e.target.style.color = "#1a1a1a"}>
                                  {link.label}
                                </a>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                      
                      {/* Featured Products Section */}
                      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1.6rem" }}>
                        {navMenuData[item.key]?.featured?.map((product, i) => (
                          <div key={i} style={{ cursor: "pointer", transition: "transform 0.2s" }}
                               onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-4px)"}
                               onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}>
                            <div style={{ 
                              aspectRatio: "1", 
                              backgroundColor: "#f5f5f5", 
                              borderRadius: "2px",
                              marginBottom: "1.2rem",
                              overflow: "hidden",
                            }}>
                              <img 
                                src={product.image} 
                                alt={product.title}
                                onError={(e) => {
                                  e.currentTarget.onerror = null;
                                  e.currentTarget.src = fallbackMenuImage;
                                }}
                                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                              />
                            </div>
                            <h4 style={{ fontSize: "0.85rem", margin: "0.8rem 0 0.4rem", fontWeight: "500", color: "#1a1a1a", lineHeight: "1.3" }}>{product.title}</h4>
                            <p style={{ fontSize: "0.75rem", color: "#999", margin: 0, fontWeight: "400" }}>{product.subtitle}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>
        </div>
      </div>
      {!isAuthPage && !isCategoryPage && (
        <section className="hero reveal-main">
          <div className="hero-inner">
            <div className="hero-content">
              <p className="hero-tag">Luxury Travel Essentials</p>
              <h1>May this gift bring you as much joy as you bring to my life every day</h1>
              <p className="hero-subtitle">
                A premium-inspired storefront experience built for modern explorers.
              </p>
              <div className="hero-actions">
                <a className="hero-cta" href="/products">
                  Explore the collection
                </a>
                <a className="hero-link" href="/products">
                  View all luggage
                </a>
              </div>
            </div>
            <div className="hero-visual">
              <div className="hero-card">
                <span>New Arrival</span>
                <h3>Cabin Horizon</h3>
                <p>Structured profile with smooth-glide wheels.</p>
              </div>
              <div className="hero-card secondary">
                <span>Curated</span>
                <h3>Voyager Edit</h3>
                <p>Designed for long-haul comfort and balance.</p>
              </div>
            </div>       
          </div>
        </section>
      )}
    </header>
  );
};

export default Navbar;
