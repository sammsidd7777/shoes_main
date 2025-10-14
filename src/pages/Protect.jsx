import { useEffect, useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import DashboadAdmin from "./AdminPages/DashboadAdmin";

export default function Protect() {
  const [userRole, setUserRole] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("http://localhost:5000/user/current", {
          credentials: "include",
        });

        if (!response.ok) throw new Error(`HTTP error: ${response.status}`);

        const data = await response.json();
        setUserRole(data?.message?.userRole);
      } catch (error) {
        console.error("Auth error:", error);
        setUserRole(null);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return <h2 style={{ textAlign: "center", marginTop: "20%" }}>Checking access...</h2>;
  }

  // ✅ Allow only admins to access this route
  if (userRole == "admin") {
    return <DashboadAdmin />; // ✅ This contains NavbarAdmin + Outlet
  }

  // ❌ Not authorized
  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#f8f8f8",
        color: "#333",
      }}
    >
      <div style={{ textAlign: "center" }}>
        <h1>Access Denied 🚫</h1>
        <p>You do not have permission to view this page.</p>
        <button
          onClick={() => navigate("/login")}
          style={{
            marginTop: "1rem",
            padding: "10px 20px",
            border: "none",
            backgroundColor: "#e11d48",
            color: "white",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Go to Login
        </button>
      </div>
    </div>
  );
}
