import React from "react";
import "../../css/AdminCSS/Dashboard.css"; // optional CSS file
import { useGetdashboardStatsQuery } from "../../RTK/service/AuthService";

const Dashboard = () => {
  const { data, isLoading, isError } = useGetdashboardStatsQuery();

  if (isLoading) return <p className="dashboard-loading">Loading Dashboard...</p>;
  if (isError) return <p className="dashboard-error">Failed to load data.</p>;

  console.log(data,"dashboard data")
  return (
    <div className="dashboard-container">
      <h2 className="dashboard-title">Admin Dashboard</h2>

      <div className="dashboard-cards">
        <div className="dashboard-card user">
          <h3>Total Users</h3>
          <p>{data?.totalUsers || 0}</p>
        </div>

        <div className="dashboard-card admin">
          <h3>Total Admins</h3>
          <p>{data?.totalAdmins || 0}</p>
        </div>

        <div className="dashboard-card product">
          <h3>Total Products</h3>
          <p>{data?.totalProducts || 0}</p>
        </div>

        <div className="dashboard-card order">
          <h3>Total Orders</h3>
          <p>{data?.totalOrders || 0}</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
