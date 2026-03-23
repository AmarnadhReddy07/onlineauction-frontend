import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAllProducts } from "../services/ApiService";
import ProductCard from "../components/ProductCard";

export default function ViewProducts() {
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [search, setSearch]     = useState("");
  const [category, setCategory] = useState("All");
  const [error, setError]       = useState("");

  useEffect(() => {
    getAllProducts()
      .then((res) => { setProducts(res.data || []); setFiltered(res.data || []); })
      .catch(() => setError("Failed to load products. Is the backend running?"))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    let result = products;
    if (search)
      result = result.filter((p) => {
        const name = p.productName || p.title || "";
        return name.toLowerCase().includes(search.toLowerCase()) ||
               (p.description || "").toLowerCase().includes(search.toLowerCase());
      });
    if (category !== "All") result = result.filter((p) => p.category === category);
    setFiltered(result);
  }, [search, category, products]);

  const categories = ["All", ...new Set(products.map((p) => p.category).filter(Boolean))];

  return (
    <>
      <div style={{ background: "var(--ink)", padding: "2.5rem 2rem", borderBottom: "1px solid rgba(201,168,76,0.2)" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <h1 style={{ fontFamily: "var(--font-display)", fontSize: "2.5rem", color: "var(--white)", fontWeight: 700 }}>Live Auctions</h1>
          <p style={{ color: "rgba(245,240,232,0.55)", marginTop: "0.5rem" }}>{products.length} items available — bidding now</p>
        </div>
      </div>
      <div className="page-container">
        <div className="filter-bar">
          <input className="form-input" type="text" placeholder="Search auctions…"
            value={search} onChange={(e) => setSearch(e.target.value)} style={{ maxWidth: 320 }} />
          <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
            {categories.map((c) => (
              <button key={c} onClick={() => setCategory(c)}
                className={`btn btn-sm ${category === c ? "btn-primary" : "btn-secondary"}`}>{c}</button>
            ))}
          </div>
        </div>
        {error && <div className="alert alert-error">{error}</div>}
        {loading ? (
          <div className="loading-center"><div className="spinner" /><span>Loading auctions…</span></div>
        ) : filtered.length > 0 ? (
          <div className="products-grid">
            {filtered.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-state-icon">🔍</div>
            <h3>No auctions yet</h3>
            <p>Be the first to list an item!</p>
            <Link to="/add-product" className="btn btn-primary">List an Item</Link>
          </div>
        )}
      </div>
    </>
  );
}