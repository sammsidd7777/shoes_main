import React from "react";
import { Instagram } from "lucide-react";
import {  } from "../../css/ComponentCSS/footer.css";
const Footer = () => {
  return (
    <footer className="footer">
      {/* Top Signup Banner */}
      <div className="signup-banner">
        <div className="signup-inner">
          <h2>JOIN ADIDAS AND GET 10% OFF</h2>
          <button className="signup-btn">SIGN UP FOR FREE →</button>
        </div>
      </div>

      {/* Main Footer */}
      <div className="footer-main">
        <div className="footer-columns">
          <div className="footer-col">
            <h4>PRODUCTS</h4>
            <a href="#">Footwear</a>
            <a href="#">Clothing</a>
            <a href="#">Accessories</a>
            <a href="#">Outlet-Sale</a>
            <a href="#">New Arrivals</a>
            <a href="#">Flat 50% Off!</a>
          </div>

          <div className="footer-col">
            <h4>SPORTS</h4>
            <a href="#">Cricket</a>
            <a href="#">Running</a>
            <a href="#">Football</a>
            <a href="#">Gym/Training</a>
            <a href="#">Tennis</a>
            <a href="#">Hiking & Outdoor</a>
            <a href="#">Basketball</a>
            <a href="#">Swimming</a>
            <a href="#">Skateboarding</a>
          </div>

          <div className="footer-col">
            <h4>COLLECTIONS</h4>
            <a href="#">Ultraboost</a>
            <a href="#">Superstar</a>
            <a href="#">NMD</a>
            <a href="#">Stan Smith</a>
            <a href="#">Sustainability</a>
            <a href="#">Predator</a>
            <a href="#">Parley</a>
            <a href="#">Adicolor</a>
          </div>

          <div className="footer-col">
            <h4>SUPPORT</h4>
            <a href="#">Help</a>
            <a href="#">UNiDAYS</a>
            <a href="#">Customer Services</a>
            <a href="#">Returns & Exchanges</a>
            <a href="#">Shipping</a>
            <a href="#">Order Tracker</a>
            <a href="#">Store Finder</a>
            <a href="#">adiClub</a>
            <a href="#">adiClub Terms and Conditions</a>
            <a href="#">Sitemap</a>
          </div>

          <div className="footer-col">
            <h4>COMPANY INFO</h4>
            <a href="#">About Us</a>
            <a href="#">adidas stories</a>
            <a href="#">adidas Apps</a>
            <a href="#">Entity Details</a>
            <a href="#">Press</a>
            <a href="#">Careers</a>
          </div>

          <div className="footer-col">
            <h4>FOLLOW US</h4>
            <a href="#">
              <Instagram className="icon" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <div className="footer-bottom-links">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms and Conditions</a>
          <a href="#">Cookies</a>
        </div>
        <p>©2024 adidas India Marketing Pvt. Ltd</p>
      </div>
    </footer>
  );
};

export default Footer;
