import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/sidebar";
import "../assets/css/pages.css";
import logo from "../assets/carriormitra.png";
import {
  FaUser,
  FaClipboardList,
  FaCheckCircle,
  FaBookmark,
} from "react-icons/fa";

let userLinks = [
  { to: "/userdashboard/profile", icon: <FaUser />, label: "My Profile" },
  { to: "/userdashboard/applyjobs", icon: <FaClipboardList />, label: "Apply For Jobs" },
  { to: "/userdashboard/viewapplicationstatus", icon: <FaClipboardList />, label: "Application Status" },  
  { to: "/userdashboard/appliedjobs", icon: <FaCheckCircle />, label: "Applied Jobs" },
  { to: "/userdashboard/savedjobs", icon: <FaBookmark />, label: "Saved Jobs" },
];

let Userdashboard = () => {
  let [sidebarOpen, setSidebarOpen] = useState(true);

  let toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  return (
    <div className="user-dashboard d-flex" style={{ minHeight: "100vh" }}>
      <Sidebar
        isOpen={sidebarOpen}
        links={userLinks}
        title={
          <div className="d-flex flex-column ">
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
              User Section
            </span>
          </div>
        }
      />

      <div className="flex-grow-1 d-flex flex-column">
        <nav className="usernavbar">
          <div className="container-fluid d-flex justify-content-between align-items-center">
            <span className="navbar-brand fw-bold fs-4 mt-3">User Dashboard</span>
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
export default Userdashboard;
