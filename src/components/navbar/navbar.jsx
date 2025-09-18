import { useState } from "react";
import "./navbar.css";
import { assets } from "../../assets/assets";

const Navbar =()=>{
   const [menu,setMenu]=useState("home");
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
          <li onClick={()=>setMenu("browse")}className={menu ==="browse"?"active":""}>Browse</li>
          <li onClick={()=>setMenu("home")}className={menu ==="home"?"active":""}>Home</li>
          <li onClick={()=>setMenu("profile")}className={menu ==="profile"?"active":""}>Profile</li>
          <li onClick={()=>setMenu("contact")}className={menu ==="contact"?"active":""}>Contact</li>
          <li className="mobile-signin">
            <button className="signin-btn">Sign In</button>
          </li>
        </ul>

        {/* Right - Search + Cart + Button (desktop only) */}
        <div className="right-section">
          <img src={assets.search_icon} alt=""/>
          <div className="navbar-search-icon">
            <img src={assets.basket_icon} alt=""/>
            <div className="dot"></div>
          </div>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="menu-toggle" onClick={() => setIsOpen(!isOpen)}>
          ☰
        </div>
      </div>
    </nav>
  );
}
export default Navbar;