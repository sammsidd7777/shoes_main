import React from "react";
import "../../css/User CSS/profile.css";

const Profile = ({ user }) => {
  // user object example: { name, email, phone, avatar }
  return (
    <div className="profile-container">
      <div className="profile-card">
        <div className="profile-avatar">
          <img
            src={user.avatar || "https://via.placeholder.com/150"}
            alt={user.name}
          />
        </div>
        <div className="profile-info">
          <h2>{user.name}</h2>
          <p>Email: {user.email}</p>
          <p>Phone: {user.phone || "Not provided"}</p>
        </div>
        <div className="profile-actions">
          <button>Edit Profile</button>
          <button>Logout</button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
