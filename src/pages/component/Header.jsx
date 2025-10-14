import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Search, Heart, ShoppingBag, ArrowUpRight } from "lucide-react";
import { useSelector } from "react-redux";
import "../../css/ComponentCSS/header.css";
import AuthModal from "./AuthModal";
import ProfileCard from "./ProfileCard";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showAuth, setShowAuth] = useState(false);
  const [showProfile,setShowProfile]=useState(false);

  let location =useLocation();

  console.log(location,"location")

  const user = useSelector((state) => state.auth.user);
  
  if(user == "null"){
    return <p>loading</p>
  }


  return (
    <>
      <header className="header">
        {/* Logo */}
        <Link to="/" className="logo-link">
          <img src="/imagesss/logo.png" alt="Logo" className="logo" />
        </Link>

        {/* Toggler for mobile */}
        <button className="menu-toggle" onClick={() => setIsOpen(!isOpen)}>
          ☰
        </button>

        {/* Navbar links */}
        <nav className={`nav-links ${isOpen ? "open" : ""}`}>
          <Link className="nav-btn" to="/home">Home</Link>
          <Link   className={`nav-btn ${location.pathname === "/men" ? "active" : ""}`}  to="/men">Men</Link>
          <Link className={`nav-btn ${location.pathname === "/women" ? "active" : ""}`} to="/women">Women</Link>
          <Link className={`nav-btn ${location.pathname === "/kids" ? "active" : ""}`} to="/kids">Kids</Link>
          <Link className={`nav-btn ${location.pathname === "/shop" ? "active" : ""}`} to="/shop">Shop</Link>
        </nav>

        {/* Icons & Profile */}
        <div className="icons">
       

         

          {/* Profile / Auth */}
          {user ? (
            <button to="/profile" className="cta-btn" onClick={()=>setShowProfile(true)}> 
              Open Profile <ArrowUpRight color="green" size={16} />

          </button>
          ) : (
            <button className="cta-btn" onClick={() => setShowAuth(true)}>
              Sign Up / Log In <ArrowUpRight  color="red" size={16} />
            </button>
          )}
        </div>
      </header>
      {showProfile && <ProfileCard userName={user?.name} onClose={()=>setShowProfile(false)} /> }

      {showAuth && <AuthModal onClose={() => setShowAuth(false)} />}
    </>
  );
};

export default Header;
