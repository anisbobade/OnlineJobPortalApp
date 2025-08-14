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

let recuiterLinks = [
    { to: "/recuiterdashboard/rprofile", icon: <FaUser />, label: "My Profile" },
    { to: "/recuiterdashboard/rdetails", icon: <FaUser />, label: "Add Recruiter Details" },
    { to: "/recuiterdashboard/companydetails", icon: <FaClipboardList />, label: "Add Company Details" },
    { to: "/recuiterdashboard/postjobs", icon: <FaCheckCircle />, label: "Post Jobs" },
    { to: "/recuiterdashboard/rappstatus", icon: <FaBookmark />, label: "Applied Application Status" }
];

let Recuiterdashboard = () => {
  let [sidebarOpen, setSidebarOpen] = useState(true);

  let toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  return (
    <div className="user-dashboard d-flex" style={{ minHeight: "100vh" }}>
      <Sidebar
        isOpen={sidebarOpen}
        links={recuiterLinks}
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
              Recruiter Section
            </span>
          </div>
        }
      />
      <div className="flex-grow-1 d-flex flex-column">
        <nav className="recuiternavbar">
          <div className="container-fluid d-flex justify-content-between align-items-center">
           
            <span className="navbar-brand fw-bold fs-4 mt-3">Recruiter Dashboard</span>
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
