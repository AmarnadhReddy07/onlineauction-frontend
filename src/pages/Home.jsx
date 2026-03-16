
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { getAllProducts } from "../services/ApiService";

export default function Home() {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAllProducts()
      .then((res) => setFeatured((res.data || []).slice(0, 3)))
      .catch(() => setFeatured([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      {/* Hero */}
      <section className="page-hero">
        <div className="page-hero-content">
          <h1>
            Where Rare Finds
            <br />
            <em>Meet Their Worth</em>
          </h1>
          <p>
            Discover, bid, and win extraordinary items in real-time auctions.
            From vintage collectibles to modern art — every lot tells a story.
          </p>
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <Link to="/products" className="btn btn-primary">
              Browse Auctions
            </Link>
            <Link to="/register" className="btn btn-secondary">
              Start Bidding Free
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <div className="stats-bar">
        {[
          { value: "2,400+", label: "Active Listings" },
          { value: "18K+", label: "Registered Bidders" },
          { value: "₹4.2Cr", label: "Total Value Sold" },
          { value: "99.8%", label: "Satisfaction Rate" },
        ].map((s) => (
          <div key={s.label} className="stat-item">
            <div className="stat-value">{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Featured */}
      <div className="page-container">
        <div className="section-header">
          <div>
            <h2>Featured Auctions</h2>
            <p>Handpicked lots closing soon</p>
          </div>
          <Link to="/products" className="btn btn-secondary btn-sm">
            View All →
          </Link>
        </div>

        {loading ? (
          <div className="loading-center">
            <div className="spinner" />
            <span>Loading auctions…</span>
          </div>
        ) : featured.length > 0 ? (
          <div className="products-grid">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-state-icon">🏺</div>
            <h3>No listings yet</h3>
            <p>Be the first to list an item for auction.</p>
            <Link to="/add-product" className="btn btn-primary">
              List an Item
            </Link>
          </div>
        )}
      </div>

      {/* CTA Band */}
      <div
        style={{
          background: "var(--gold)",
          padding: "3rem 2rem",
          textAlign: "center",
          marginTop: "3rem",
        }}
      >
        <h2
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "2rem",
            color: "var(--ink)",
            marginBottom: "0.75rem",
          }}
        >
          Have something to sell?
        </h2>
        <p style={{ color: "rgba(13,13,13,0.65)", marginBottom: "1.5rem" }}>
          List your item in minutes and reach thousands of active bidders.
        </p>
        <Link to="/add-product" className="btn btn-dark">
          List Your Item Today
        </Link>
      </div>
    </>
  );
}