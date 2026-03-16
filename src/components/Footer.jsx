
import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <h3>BidVault</h3>
          <p>
            A curated marketplace where extraordinary items find their true
            value through competitive bidding.
          </p>
        </div>

        <div className="footer-col">
          <h4>Navigate</h4>
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/products">Browse Auctions</Link>
            </li>
            <li>
              <Link to="/add-product">List an Item</Link>
            </li>
            <li>
              <Link to="/my-bids">My Bids</Link>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Account</h4>
          <ul>
            <li>
              <Link to="/login">Sign In</Link>
            </li>
            <li>
              <Link to="/register">Create Account</Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} BidVault. All rights reserved.</span>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem" }}>
          v1.0.0
        </span>
      </div>
    </footer>
  );
}