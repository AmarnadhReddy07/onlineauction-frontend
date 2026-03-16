
import React from "react";
import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  const {
    id,
    title,
    description,
    startingPrice,
    currentBid,
    imageUrl,
    category,
    status,
    endDate,
  } = product;

  const displayPrice = currentBid || startingPrice;
  const isActive = status === "ACTIVE" || !status;

  const timeLeft = () => {
    if (!endDate) return null;
    const diff = new Date(endDate) - new Date();
    if (diff <= 0) return "Ended";
    const days = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    if (days > 0) return `${days}d ${hours}h left`;
    const mins = Math.floor((diff % 3600000) / 60000);
    return `${hours}h ${mins}m left`;
  };

  return (
    <div className="product-card animate-fade-up">
      {imageUrl ? (
        <img src={imageUrl} alt={title} className="product-card-img" />
      ) : (
        <div className="product-card-img-placeholder">🏺</div>
      )}

      <div className="product-card-body">
        {category && (
          <div className="product-card-category">{category}</div>
        )}
        <h3 className="product-card-title">{title}</h3>
        <p className="product-card-desc">{description}</p>
      </div>

      <div className="product-card-footer">
        <div className="product-card-price">
          <span className="price-label">
            {currentBid ? "Current Bid" : "Starting"}
          </span>
          <span className="price-value">
            ₹{Number(displayPrice).toLocaleString("en-IN")}
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "0.4rem" }}>
          <span className={`product-card-badge ${isActive ? "badge-active" : "badge-ended"}`}>
            {isActive ? "● Live" : "Ended"}
          </span>
          {timeLeft() && (
            <span style={{ fontSize: "0.7rem", color: "var(--muted)", fontFamily: "var(--font-mono)" }}>
              {timeLeft()}
            </span>
          )}
        </div>
      </div>

      <div style={{ padding: "0.75rem 1.25rem", paddingTop: 0 }}>
        <Link to={`/products/${id}`} className="btn btn-dark btn-full btn-sm">
          View Auction →
        </Link>
      </div>
    </div>
  );
}