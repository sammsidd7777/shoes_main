import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "../../css/ComponentCSS/profileCard.css";
import { logout } from "../../RTK/redux/slice/AuthSlice";
import { useLogoutMutation } from "../../RTK/service/AuthService";
import { useDispatch } from "react-redux";

const ProfileCard = ({ userName, onClose }) => {
  const navigate = useNavigate();
const dispatch = useDispatch();


  const handleLogout = () => {
    try {
      // 🔹 Clear Redux state
      dispatch(logout());

      // 🔹 Clear any localStorage if you store tokens/user info
      localStorage.removeItem("token");
      localStorage.removeItem("user");

      // 🔹 Redirect to home/login
      navigate("/");

      console.log("✅ User logged out successfully");
    } catch (error) {
      console.error("❌ Logout failed:", error);
    }
  };
  return (
    <div className="profile-card">
      {/* Close Button */}
      <button className="modal-close" onClick={onClose}>✖</button>

      {/* Avatar + Name */}
      <div className="profile-header">
        <img 
          src="/imagesss/siddpic.jpg" 
          alt="avatar" 
          className="profile-avatar" 
        />
        <div>
          <h4>{userName}</h4>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="quick-actions">
        <Link to="/wishlist">❤️ Wishlist</Link>
        <Link to="/cart">🛒 Cart</Link>
        <Link to="/orders">📦 Orders</Link>
        <Link to="/settings">⚙️ Settings</Link>
      </div>

      {/* Logout */}
      <button onClick={handleLogout} className="profile-logout-btn">
        🚪 Logout
      </button>
    </div>
  );
};

export default ProfileCard;
