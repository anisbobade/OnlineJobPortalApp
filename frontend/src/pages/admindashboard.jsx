import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/sidebar";
import { FaUser } from "react-icons/fa";
import logo from "../assets/carriormitra.png";
import "../assets/css/pages.css"

const adminLinks = [
  { to: "/admindashboard/viewuser", icon: <FaUser />, label: "View Users" },
  { to: "/admindashboard/viewrecruiter", icon: <FaUser />, label: "View Recruiters" },
];

const Admindashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  return (
    <div className="admin-dashboard d-flex" style={{ minHeight: "100vh" }}>
      <Sidebar
        isOpen={sidebarOpen}
        links={adminLinks}
        title={
          <div className="d-flex flex-column align-items-center">
            <img
              src={logo}
              alt="CareerMitra Logo"
              style={{
                height: "100px",
                width: "auto",
                objectFit: "contain",
                marginBottom: "8px", 
              }}
            />
            <span style={{ fontWeight: "bold", fontSize: "1rem", marginRight: "5px" }}>
              Admin Section
            </span>
          </div>
        }
      />

      <div className="flex-grow-1 d-flex flex-column">
        <nav className="admnavbar">
          <div className="container-fluid d-flex justify-content-between align-items-center">
            <span className="navbar-brand fw-bold fs-4 mt-3">Admin Dashboard</span>
            <div></div>
          </div>
        </nav>

        <main className="p-4 flex-grow-1" style={{ backgroundColor: "#f8f9fa" }}>
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Admindashboard;
