import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/sidebar";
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
      <Sidebar isOpen={sidebarOpen} links={userLinks} title="User Section" />

      <div className="flex-grow-1 d-flex flex-column">
        <nav className="navbar navbar-dark bg-dark shadow-sm">
          <div className="container-fluid d-flex justify-content-between align-items-center">
           
            <span className="navbar-brand fw-bold fs-4">User Dashboard</span>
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
