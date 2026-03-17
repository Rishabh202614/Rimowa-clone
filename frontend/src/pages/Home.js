import React, { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";

const collections = [
  {
    title: "Signature Cabin",
    description: "Lightweight carry-ons for modern travel.",
    tag: "Cabin",
  },
  {
    title: "Voyager Series",
    description: "Durable silhouettes for long-haul journeys.",
    tag: "Check-In",
  },
  {
    title: "Heritage Edition",
    description: "Classic lines with a contemporary finish.",
    tag: "Classic",
  },
];

const editorials = [
  {
    title: "Design that holds its own",
    description:
      "Precision details, balanced proportions, and a calm palette for modern travel.",
  },
  {
    title: "Inside the workshop",
    description:
      "Refined construction techniques and premium materials built to last.",
  },
];

const Home = () => {
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState("idle");

  useEffect(() => {
    const fetchProducts = async () => {
      setStatus("loading");
      try {
        const response = await fetch(`${process.env.REACT_APP_API_URL || ""}/api/products?featured=true`);
        const data = await response.json();
        setProducts(Array.isArray(data) ? data : data.data || []);
        setStatus("success");
      } catch (error) {
        setStatus("error");
      }
    };

    fetchProducts();
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll(".reveal");
    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="home-page">
      <section className="section reveal">
        <div className="section-header">
          <h2>Featured Collections</h2>
          <p>Curated lines inspired by luxury travel.</p>
        </div>
        <div className="collection-grid">
          {collections.map((collection) => (
            <div className="collection-card" key={collection.title}>
              <div className="collection-image" aria-hidden="true">
                <span>{collection.tag}</span>
              </div>
              <h3>{collection.title}</h3>
              <p>{collection.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section reveal">
        <div className="section-header">
          <h2>Editorial</h2>
          <p>Stories behind the materials, craftsmanship, and finish.</p>
        </div>
        <div className="editorial-grid">
          <article className="editorial-feature">
            <div className="editorial-image" aria-hidden="true" />
            <div>
              <p className="editorial-tag">Atelier Journal</p>
              <h3>Travel design for a quieter journey.</h3>
              <p className="editorial-copy">
                Subtle textures, premium hardware, and refined profiles set the
                tone for a calm, confident departure.
              </p>
              <a className="text-link" href="/products">
                Read the story
              </a>
            </div>
          </article>
          <div className="editorial-stack">
            {editorials.map((item) => (
              <article className="editorial-card" key={item.title}>
                <h4>{item.title}</h4>
                <p>{item.description}</p>
                <a className="text-link" href="/products">
                  Learn more
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section reveal">
        <div className="section-header">
          <h2>Featured Products</h2>
          <p>Hand-picked styles based on premium silhouettes.</p>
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
      </section>
    </div>
  );
};

export default Home;
