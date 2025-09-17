import { useState } from "react";
import "./navbar.css";
import { assets } from "../../assets/assets";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Left - Logo */}
        <div className="logo">
          <img src={assets.logo} alt="BiteBox Logo" />
        </div>

        {/* Center - Links */}
        <ul className={`nav-links ${isOpen ? "open" : ""}`}>
          <li><a href="#">Home</a></li>
          <li><a href="#">Browse</a></li>
          <li><a href="#">Profile</a></li>
          <li><a href="#">Contact</a></li>
          <li className="mobile-signin">
            <button className="signin-btn">Sign In</button>
          </li>
        </ul>

        {/* Right - Search + Cart + Button (desktop only) */}
        <div className="right-section">
          <img src={assets.search_icon} alt="Search" className="icon" />
          <div className="navbar-cart">
            <img src={assets.basket_icon} alt="Cart" className="icon" />
            <span className="cart-badge">3</span>
          </div>
          <button className="signin-btn desktop-signin">Sign In</button>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="menu-toggle" onClick={() => setIsOpen(!isOpen)}>
          ☰
        </div>
      </div>
    </nav>
  );
}
