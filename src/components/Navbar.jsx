import React, { useState, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  const syncUser = () => {
    const token    = localStorage.getItem("token");
    const username = localStorage.getItem("username");
    setUser(token && username ? username : null);
  };

  useEffect(() => {
    syncUser();
    window.addEventListener("authChange", syncUser);
    return () => window.removeEventListener("authChange", syncUser);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    window.dispatchEvent(new Event("authChange"));
    navigate("/");
  };

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-brand">Bid<span>Vault</span></Link>
        <ul className="navbar-links">
          <li><NavLink to="/products">Browse</NavLink></li>
          {user ? (
            <>
              <li><NavLink to="/add-product">+ List Item</NavLink></li>
              <li><NavLink to="/my-bids">My Bids</NavLink></li>
              <li>
                <span style={{ color: "rgba(245,240,232,0.4)", fontSize: "0.8rem", padding: "0.5rem", fontFamily: "var(--font-mono)" }}>
                  {user}
                </span>
              </li>
              <li>
                <button onClick={handleLogout}
                  style={{ background: "transparent", border: "1.5px solid rgba(184,74,46,0.5)", color: "rgba(184,74,46,0.9)", padding: "0.4rem 0.875rem", borderRadius: "4px", cursor: "pointer", fontSize: "0.8rem", fontFamily: "var(--font-body)", fontWeight: 600 }}>
                  Logout
                </button>
              </li>
            </>
          ) : (
            <>
              <li><NavLink to="/login">Sign In</NavLink></li>
              <li><NavLink to="/register" className="btn-nav-cta">Register</NavLink></li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
}