import React from "react";
import "./navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      {/* Left: Logo */}
      <div className="navbar-logo">
        <img src="https://upload.wikimedia.org/wikipedia/en/6/65/Swami_Vivekananda_University%2C_Barrackpore_Logo.png" alt="Logo" />
      </div>

      {/* Center: Navigation Links */}
      <ul className="navbar-links">
        <li>Home</li>
        <li>About</li>
        <li>Services</li>
        <li>Projects</li>
        <li>Contact</li>
      </ul>

      {/* Right: Search */}
      <div className="navbar-search">
        <input type="text" placeholder="Search..." />
        <button>🔍</button>
      </div>
    </nav>
  );
};

export default Navbar;
