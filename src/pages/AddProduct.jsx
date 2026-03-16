
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addProduct } from "../services/ApiService";

const CATEGORIES = [
  "Art & Paintings",
  "Antiques & Collectibles",
  "Jewellery & Watches",
  "Electronics",
  "Fashion & Apparel",
  "Books & Manuscripts",
  "Coins & Stamps",
  "Furniture & Decor",
  "Vehicles",
  "Other",
];

export default function AddProduct() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: "",
    description: "",
    startingPrice: "",
    category: "",
    imageUrl: "",
    endDate: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await addProduct({
        ...form,
        startingPrice: parseFloat(form.startingPrice),
      });
      navigate("/products");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add product.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div
        style={{
          background: "var(--ink)",
          padding: "2.5rem 2rem",
          borderBottom: "1px solid rgba(201,168,76,0.2)",
        }}
      >
        <div style={{ maxWidth: 720, margin: "0 auto" }}>
          <p
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.75rem",
              color: "var(--gold)",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              marginBottom: "0.5rem",
            }}
          >
            Seller Portal
          </p>
          <h1
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "2.25rem",
              color: "var(--white)",
              fontWeight: 700,
            }}
          >
            List a New Item
          </h1>
          <p style={{ color: "rgba(245,240,232,0.6)", marginTop: "0.5rem" }}>
            Fill in the details below to create your auction listing.
          </p>
        </div>
      </div>

      <div className="page-container">
        <div style={{ maxWidth: 720, margin: "0 auto" }}>
          {error && <div className="alert alert-error">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div
              style={{
                background: "var(--white)",
                border: "1px solid var(--border)",
                borderRadius: "var(--radius-lg)",
                padding: "2rem",
                marginBottom: "1.5rem",
              }}
            >
              <h3
                style={{
                  fontFamily: "var(--font-display)",
                  marginBottom: "1.5rem",
                  paddingBottom: "1rem",
                  borderBottom: "1px solid var(--border)",
                }}
              >
                Item Details
              </h3>

              <div className="form-group">
                <label className="form-label">Item Title *</label>
                <input
                  className="form-input"
                  name="title"
                  type="text"
                  placeholder="e.g. Vintage Rolex Submariner 1965"
                  value={form.title}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Description *</label>
                <textarea
                  className="form-textarea"
                  name="description"
                  placeholder="Describe the item's condition, provenance, dimensions, and any notable features…"
                  value={form.description}
                  onChange={handleChange}
                  required
                  rows={5}
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Category</label>
                  <select
                    className="form-select"
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                  >
                    <option value="">Select category…</option>
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Starting Price (₹) *</label>
                  <input
                    className="form-input"
                    name="startingPrice"
                    type="number"
                    min="1"
                    step="0.01"
                    placeholder="e.g. 5000"
                    value={form.startingPrice}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Image URL</label>
                  <input
                    className="form-input"
                    name="imageUrl"
                    type="url"
                    placeholder="https://…"
                    value={form.imageUrl}
                    onChange={handleChange}
                  />
                  <div className="form-hint">
                    Paste a public image URL for your item
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Auction End Date</label>
                  <input
                    className="form-input"
                    name="endDate"
                    type="datetime-local"
                    value={form.endDate}
                    onChange={handleChange}
                    min={new Date().toISOString().slice(0, 16)}
                  />
                </div>
              </div>
            </div>

            <div style={{ display: "flex", gap: "1rem" }}>
              <button
                type="submit"
                className="btn btn-primary"
                disabled={loading}
                style={{ flex: 1 }}
              >
                {loading ? "Publishing…" : "Publish Listing"}
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => navigate("/products")}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}