import React from "react";
import { Outlet } from "react-router-dom";
import NavbarAdmin from "./componentAdmin/Navbar";
import {  } from "./DashboardAdmin.css";

const DashboardAdmin = () => {
  return (
    <div className="dashboard-admin">
      <NavbarAdmin /> 
      
      <main className="dashboard-content">
        <Outlet />
      </main>
    </div>
  );
};

export default DashboardAdmin;
