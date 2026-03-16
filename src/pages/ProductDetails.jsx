
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  getProductById,
  getBidsForProduct,
  placeBid,
} from "../services/ApiService";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [bids, setBids] = useState([]);
  const [bidAmount, setBidAmount] = useState("");
  const [loading, setLoading] = useState(true);
  const [bidLoading, setBidLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const token = localStorage.getItem("token");

  const fetchData = () => {
    setLoading(true);
    Promise.all([getProductById(id), getBidsForProduct(id)])
      .then(([pRes, bRes]) => {
        setProduct(pRes.data);
        setBids(bRes.data || []);
      })
      .catch(() => setError("Failed to load product."))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchData();
  }, [id]);

  const handleBid = async () => {
    if (!token) return navigate("/login");
    if (!bidAmount || isNaN(bidAmount) || Number(bidAmount) <= 0)
      return setError("Please enter a valid bid amount.");
    const minBid = (product.currentBid || product.startingPrice || 0) + 1;
    if (Number(bidAmount) < minBid)
      return setError(`Bid must be at least ₹${minBid.toLocaleString("en-IN")}.`);

    setError("");
    setBidLoading(true);
    try {
      await placeBid(id, parseFloat(bidAmount));
      setSuccess("🎉 Bid placed successfully!");
      setBidAmount("");
      fetchData();
      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to place bid.");
    } finally {
      setBidLoading(false);
    }
  };

  if (loading)
    return (
      <div className="loading-center" style={{ minHeight: "60vh" }}>
        <div className="spinner" />
        <span>Loading auction…</span>
      </div>
    );

  if (!product)
    return (
      <div className="empty-state" style={{ minHeight: "60vh" }}>
        <div className="empty-state-icon">❌</div>
        <h3>Product not found</h3>
      </div>
    );

  const displayPrice = product.currentBid || product.startingPrice || 0;

  return (
    <div className="page-container">
      <div className="product-detail-grid">
        {/* Image */}
        <div className="product-detail-img">
          {product.imageUrl ? (
            <img src={product.imageUrl} alt={product.title} />
          ) : (
            "🏺"
          )}
        </div>

        {/* Info */}
        <div className="product-detail-info">
          <div className="product-detail-meta">
            {product.category && (
              <span className="meta-tag">{product.category}</span>
            )}
            <span
              className={`product-card-badge ${
                product.status === "ACTIVE" || !product.status
                  ? "badge-active"
                  : "badge-ended"
              }`}
            >
              {product.status === "ACTIVE" || !product.status
                ? "● Live"
                : "Ended"}
            </span>
          </div>

          <h1>{product.title}</h1>
          <p
            style={{
              color: "var(--muted)",
              lineHeight: 1.8,
              marginBottom: "1.5rem",
            }}
          >
            {product.description}
          </p>

          {product.sellerUsername && (
            <p style={{ fontSize: "0.875rem", color: "var(--muted)" }}>
              Listed by{" "}
              <strong style={{ color: "var(--ink)" }}>
                {product.sellerUsername}
              </strong>
            </p>
          )}

          {/* Bid Box */}
          <div className="bid-box">
            <div className="bid-box-price">
              <div>
                <div className="label">
                  {product.currentBid ? "Current Bid" : "Starting Price"}
                </div>
                <div className="amount">
                  ₹{Number(displayPrice).toLocaleString("en-IN")}
                </div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div
                  style={{
                    color: "rgba(245,240,232,0.4)",
                    fontSize: "0.75rem",
                    fontFamily: "var(--font-mono)",
                    marginBottom: "0.2rem",
                  }}
                >
                  Total Bids
                </div>
                <div
                  style={{
                    color: "var(--gold)",
                    fontFamily: "var(--font-display)",
                    fontSize: "1.5rem",
                    fontWeight: 700,
                  }}
                >
                  {bids.length}
                </div>
              </div>
            </div>

            {error && (
              <div
                className="alert alert-error"
                style={{ marginBottom: "1rem" }}
              >
                {error}
              </div>
            )}
            {success && (
              <div
                className="alert alert-success"
                style={{ marginBottom: "1rem" }}
              >
                {success}
              </div>
            )}

            <div className="bid-input-row">
              <input
                className="form-input"
                type="number"
                placeholder={`Min ₹${(
                  (product.currentBid || product.startingPrice || 0) + 1
                ).toLocaleString("en-IN")}`}
                value={bidAmount}
                onChange={(e) => setBidAmount(e.target.value)}
                min={(product.currentBid || product.startingPrice || 0) + 1}
              />
              <button
                className="btn btn-primary"
                onClick={handleBid}
                disabled={bidLoading}
              >
                {bidLoading ? "Placing…" : "Place Bid"}
              </button>
            </div>

            {!token && (
              <p
                style={{
                  color: "rgba(245,240,232,0.45)",
                  fontSize: "0.8rem",
                  marginTop: "0.75rem",
                  textAlign: "center",
                }}
              >
                You must be logged in to place a bid.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Bids History */}
      <div className="bids-list">
        <h3>Bid History ({bids.length})</h3>
        {bids.length === 0 ? (
          <p style={{ color: "var(--muted)", padding: "1rem 0" }}>
            No bids yet — be the first!
          </p>
        ) : (
          bids
            .slice()
            .sort((a, b) => b.amount - a.amount)
            .map((bid, i) => (
              <div key={i} className="bid-row">
                <span className="bidder">
                  {bid.username || bid.bidderUsername || "Anonymous"}
                </span>
                <span className="bid-amount">
                  ₹{Number(bid.amount).toLocaleString("en-IN")}
                </span>
              </div>
            ))
        )}
      </div>
    </div>
  );
}