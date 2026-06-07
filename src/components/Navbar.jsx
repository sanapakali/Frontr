import React from "react";
import { useNavigate } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("key");
    navigate("/");
  };

  return (
    <nav className="navbar">
      <h2 className="logo">Flipcart</h2>

      <div className="search-wrapper">
        <span className="search-icon">🔍</span>
        <input
          type="text"
          placeholder="Search camera, mic, products..."
          className="search-bar"
        />
        <div className="search-actions">
          <span className="search-action">📷</span>
          <span className="search-action">🎤</span>
        </div>
      </div>

      <div className="nav-buttons">
        <button className="cart-btn">
          🛒 Cart
        </button>

        <button
          className="logout-btn"
          onClick={logout}
        >
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;