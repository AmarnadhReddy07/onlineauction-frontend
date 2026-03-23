import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getProductById, getBidsForProduct, placeBid } from "../services/ApiService";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct]       = useState(null);
  const [bids, setBids]             = useState([]);
  const [bidAmount, setBidAmount]   = useState("");
  const [loading, setLoading]       = useState(true);
  const [bidLoading, setBidLoading] = useState(false);
  const [error, setError]           = useState("");
  const [success, setSuccess]       = useState("");
  const token = localStorage.getItem("token");

  const fetchData = () => {
    setLoading(true);
    Promise.all([getProductById(id), getBidsForProduct(id)])
      .then(([pRes, bRes]) => { setProduct(pRes.data); setBids(bRes.data || []); })
      .catch(() => setError("Failed to load product."))
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchData(); }, [id]);

  const handleBid = async () => {
    if (!token) return navigate("/login");
    const amount = parseFloat(bidAmount);
    if (!amount || amount <= 0) return setError("Enter a valid bid amount.");
    const currentVal = product.currentPrice || product.startingPrice || 0;
    if (amount < currentVal + 1)
      return setError(`Bid must be at least ₹${(currentVal + 1).toLocaleString("en-IN")}.`);
    setError("");
    setBidLoading(true);
    try {
      await placeBid(id, amount);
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

  if (loading) return <div className="loading-center" style={{ minHeight: "60vh" }}><div className="spinner" /><span>Loading auction…</span></div>;
  if (!product) return <div className="empty-state" style={{ minHeight: "60vh" }}><div className="empty-state-icon">❌</div><h3>Product not found</h3></div>;

  const displayName  = product.productName || product.title || "Untitled";
  const displayPrice = product.currentPrice || product.currentBid || product.startingPrice || 0;
  const isActive     = product.status === "ACTIVE" || !product.status;

  return (
    <div className="page-container">
      <div className="product-detail-grid">
        <div className="product-detail-img">
          {product.imageUrl ? <img src={product.imageUrl} alt={displayName} /> : "🏺"}
        </div>
        <div className="product-detail-info">
          <div className="product-detail-meta">
            {product.category && <span className="meta-tag">{product.category}</span>}
            <span className={`product-card-badge ${isActive ? "badge-active" : "badge-ended"}`}>
              {isActive ? "● Live" : "Ended"}
            </span>
          </div>
          <h1>{displayName}</h1>
          <p style={{ color: "var(--muted)", lineHeight: 1.8, marginBottom: "1.5rem" }}>{product.description}</p>
          {(product.sellerName || product.sellerEmail) && (
            <p style={{ fontSize: "0.875rem", color: "var(--muted)", marginBottom: "0.5rem" }}>
              Listed by <strong style={{ color: "var(--ink)" }}>{product.sellerName || product.sellerEmail}</strong>
            </p>
          )}
          {(product.auctionEndTime || product.endDate) && (
            <p style={{ fontSize: "0.8rem", color: "var(--muted)", fontFamily: "var(--font-mono)", marginBottom: "0.5rem" }}>
              Ends: {new Date(product.auctionEndTime || product.endDate).toLocaleString()}
            </p>
          )}
          <div className="bid-box">
            <div className="bid-box-price">
              <div>
                <div className="label">{product.currentPrice ? "Current Bid" : "Starting Price"}</div>
                <div className="amount">₹{Number(displayPrice).toLocaleString("en-IN")}</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ color: "rgba(245,240,232,0.4)", fontSize: "0.75rem", fontFamily: "var(--font-mono)", marginBottom: "0.2rem" }}>Total Bids</div>
                <div style={{ color: "var(--gold)", fontFamily: "var(--font-display)", fontSize: "1.5rem", fontWeight: 700 }}>{bids.length}</div>
              </div>
            </div>
            {error   && <div className="alert alert-error"   style={{ marginBottom: "1rem" }}>{error}</div>}
            {success && <div className="alert alert-success" style={{ marginBottom: "1rem" }}>{success}</div>}
            {isActive ? (
              <>
                <div className="bid-input-row">
                  <input className="form-input" type="number"
                    placeholder={`Min ₹${(displayPrice + 1).toLocaleString("en-IN")}`}
                    value={bidAmount} onChange={(e) => setBidAmount(e.target.value)} min={displayPrice + 1} />
                  <button className="btn btn-primary" onClick={handleBid} disabled={bidLoading}>
                    {bidLoading ? "Placing…" : "Place Bid"}
                  </button>
                </div>
                {!token && <p style={{ color: "rgba(245,240,232,0.45)", fontSize: "0.8rem", marginTop: "0.75rem", textAlign: "center" }}>You must be logged in to place a bid.</p>}
              </>
            ) : (
              <p style={{ color: "rgba(245,240,232,0.5)", textAlign: "center", padding: "0.5rem 0" }}>This auction has ended.</p>
            )}
          </div>
        </div>
      </div>
      <div className="bids-list">
        <h3>Bid History ({bids.length})</h3>
        {bids.length === 0 ? (
          <p style={{ color: "var(--muted)", padding: "1rem 0" }}>No bids yet — be the first!</p>
        ) : (
          bids.slice().sort((a, b) => b.amount - a.amount).map((bid, i) => (
            <div key={i} className="bid-row">
              <span className="bidder">{bid.bidderName || bid.username || bid.bidderEmail || "Anonymous"}</span>
              <span className="bid-amount">₹{Number(bid.amount).toLocaleString("en-IN")}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}