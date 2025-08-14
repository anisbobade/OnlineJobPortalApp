import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/sidebar";
import { FaUser } from "react-icons/fa";

const adminLinks = [
  { to: "/admindashboard/viewuser", icon: <FaUser />, label: "View Users" },
  { to: "/admindashboard/viewrecruiter", icon: <FaUser />, label: "View Recruiters" },
];

const Admindashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  return (
    <div className="admin-dashboard d-flex" style={{ minHeight: "100vh" }}>
      <Sidebar isOpen={sidebarOpen} links={adminLinks} title="Admin Section" />

      <div className="flex-grow-1 d-flex flex-column">
        <nav className="navbar navbar-dark bg-dark shadow-sm">
          <div className="container-fluid d-flex justify-content-between align-items-center">
            {/* <button
              className="btn btn-outline-light btn-sm"
              onClick={toggleSidebar}
            >
              ☰
            </button> */}
            <span className="navbar-brand fw-bold fs-4">Admin Dashboard</span>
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
