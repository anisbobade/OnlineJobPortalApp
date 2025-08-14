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
    { to: "/recuiterdashboard/rprofile", icon: <FaUser />, label: "My Profile" },
    { to: "/recuiterdashboard/rdetails", icon: <FaUser />, label: "Add Recuiter Details" },
    { to: "/recuiterdashboard/companydetails", icon: <FaClipboardList />, label: "Add Company Details" },
    { to: "/recuiterdashboard/postjobs", icon: <FaCheckCircle />, label: "Post Jobs" },
    { to: "/recuiterdashboard/rappstatus", icon: <FaBookmark />, label: "Applied Application Status" }
];

let Recuiterdashboard = () => {
  let [sidebarOpen, setSidebarOpen] = useState(true);

  let toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  return (
    <div className="user-dashboard d-flex" style={{ minHeight: "100vh" }}>
      <Sidebar isOpen={sidebarOpen} links={userLinks} title="Recuiter Section" />

      <div className="flex-grow-1 d-flex flex-column">
        <nav className="navbar navbar-dark bg-dark shadow-sm">
          <div className="container-fluid d-flex justify-content-between align-items-center">
           
            <span className="navbar-brand fw-bold fs-4">Recuiter Dashboard</span>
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

export default Recuiterdashboard;
