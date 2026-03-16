import React, { useEffect, useState } from "react";
import { getMyBids } from "../services/ApiService";
import { Link } from "react-router-dom";

export default function MyBids() {
  const [bids, setBids] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getMyBids()
      .then((res) => setBids(res.data || []))
      .catch(() => setError("Failed to load your bids."))
      .finally(() => setLoading(false));
  }, []);

  const totalSpent = bids.reduce((sum, b) => sum + (b.amount || 0), 0);
  const winning = bids.filter((b) => b.isWinning || b.status === "WINNING").length;

  return (
    <>
      <div
        style={{
          background: "var(--ink)",
          padding: "2.5rem 2rem",
          borderBottom: "1px solid rgba(201,168,76,0.2)",
        }}
      >
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <h1
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "2.5rem",
              color: "var(--white)",
              fontWeight: 700,
            }}
          >
            My Bids
          </h1>
          <p style={{ color: "rgba(245,240,232,0.55)", marginTop: "0.5rem" }}>
            Track all your auction activity in one place
          </p>
        </div>
      </div>

      <div className="page-container">
        {/* Summary Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "1.25rem",
            marginBottom: "2.5rem",
          }}
        >
          {[
            { label: "Total Bids", value: bids.length },
            {
              label: "Currently Winning",
              value: winning,
              highlight: winning > 0,
            },
            {
              label: "Total Bid Value",
              value: `₹${totalSpent.toLocaleString("en-IN")}`,
            },
          ].map((s) => (
            <div
              key={s.label}
              style={{
                background: "var(--white)",
                border: "1px solid var(--border)",
                borderRadius: "var(--radius-lg)",
                padding: "1.5rem",
              }}
            >
              <div
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.7rem",
                  color: "var(--muted)",
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                  marginBottom: "0.5rem",
                }}
              >
                {s.label}
              </div>
              <div
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "1.75rem",
                  fontWeight: 700,
                  color: s.highlight ? "var(--sage)" : "var(--ink)",
                }}
              >
                {s.value}
              </div>
            </div>
          ))}
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        {loading ? (
          <div className="loading-center">
            <div className="spinner" />
            <span>Loading your bids…</span>
          </div>
        ) : bids.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">🔨</div>
            <h3>No bids yet</h3>
            <p>You haven't placed any bids. Start exploring auctions!</p>
            <Link to="/products" className="btn btn-primary">
              Browse Auctions
            </Link>
          </div>
        ) : (
          <div
            style={{
              background: "var(--white)",
              border: "1px solid var(--border)",
              borderRadius: "var(--radius-lg)",
              overflow: "hidden",
            }}
          >
            <table className="bids-table">
              <thead>
                <tr>
                  <th>Item</th>
                  <th>Your Bid</th>
                  <th>Current High</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {bids.map((bid, i) => {
                  const isWinning = bid.isWinning || bid.status === "WINNING";
                  const isEnded = bid.auctionStatus === "ENDED";
                  return (
                    <tr key={i}>
                      <td>
                        <div
                          style={{ fontWeight: 600, marginBottom: "0.2rem" }}
                        >
                          {bid.productTitle || bid.title || `Item #${bid.productId}`}
                        </div>
                        {bid.category && (
                          <div
                            style={{
                              fontSize: "0.75rem",
                              color: "var(--muted)",
                              fontFamily: "var(--font-mono)",
                            }}
                          >
                            {bid.category}
                          </div>
                        )}
                      </td>
                      <td
                        style={{
                          fontFamily: "var(--font-display)",
                          fontWeight: 700,
                          color: "var(--gold-dark)",
                        }}
                      >
                        ₹{Number(bid.amount).toLocaleString("en-IN")}
                      </td>
                      <td style={{ color: "var(--muted)" }}>
                        {bid.currentHighBid
                          ? `₹${Number(bid.currentHighBid).toLocaleString("en-IN")}`
                          : "—"}
                      </td>
                      <td>
                        {isEnded ? (
                          <span className={isWinning ? "bid-status-win" : "bid-status-lost"}>
                            {isWinning ? "🏆 Won" : "Ended"}
                          </span>
                        ) : (
                          <span className={isWinning ? "bid-status-win" : "bid-status-active"}>
                            {isWinning ? "● Winning" : "Outbid"}
                          </span>
                        )}
                      </td>
                      <td>
                        {bid.productId && (
                          <Link
                            to={`/products/${bid.productId}`}
                            className="btn btn-secondary btn-sm"
                          >
                            View
                          </Link>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}