
import React, { useState, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const username = localStorage.getItem("username");
    if (token && username) setUser(username);
  }, []);

  // Re-check on storage changes (login/logout in same tab)
  useEffect(() => {
    const handler = () => {
      const token = localStorage.getItem("token");
      const username = localStorage.getItem("username");
      setUser(token && username ? username : null);
    };
    window.addEventListener("storage", handler);
    // Also listen to a custom event for same-tab updates
    window.addEventListener("authChange", handler);
    return () => {
      window.removeEventListener("storage", handler);
      window.removeEventListener("authChange", handler);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    setUser(null);
    window.dispatchEvent(new Event("authChange"));
    navigate("/");
  };

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-brand">
          Bid<span>Vault</span>
        </Link>

        <ul className="navbar-links">
          <li>
            <NavLink to="/products">Browse</NavLink>
          </li>
          {user ? (
            <>
              <li>
                <NavLink to="/add-product">+ List Item</NavLink>
              </li>
              <li>
                <NavLink to="/my-bids">My Bids</NavLink>
              </li>
              <li>
                <span
                  style={{
                    color: "rgba(245,240,232,0.4)",
                    fontSize: "0.8rem",
                    padding: "0.5rem 0.5rem",
                    fontFamily: "var(--font-mono)",
                  }}
                >
                  {user}
                </span>
              </li>
              <li>
                <button
                  onClick={handleLogout}
                  style={{
                    background: "transparent",
                    border: "1.5px solid rgba(184,74,46,0.5)",
                    color: "rgba(184,74,46,0.9)",
                    padding: "0.4rem 0.875rem",
                    borderRadius: "4px",
                    cursor: "pointer",
                    fontSize: "0.8rem",
                    fontFamily: "var(--font-body)",
                    fontWeight: 600,
                    transition: "all 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.background = "rgba(184,74,46,0.12)";
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = "transparent";
                  }}
                >
                  Logout
                </button>
              </li>
            </>
          ) : (
            <>
              <li>
                <NavLink to="/login">Sign In</NavLink>
              </li>
              <li>
                <NavLink to="/register" className="btn-nav-cta">
                  Register
                </NavLink>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
}