
import React from "react";
import "../pages/pages.css"; 

let Admindashboard = () => {

  let handleLogout = () => {
    
    window.location.href = "/Home"; 
    };

  return (
    <div className="admdash">
      
      <nav className="navbar navbar-dark bg-dark shadow-sm">
        <div className="container-fluid d-flex justify-content-between align-items-center">
          <a className="navbar-brand fw-bold fs-4" href="#">
            Admin Dashboard
          </a>

          <div className="d-flex align-items-center">
            <button
              className="btn btn-outline-light me-2"
              onClick={handleLogout}
            >
                  🔒 Logout
            </button>
            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="offcanvas"
              data-bs-target="#adminSidebar"
              aria-controls="adminSidebar"
            >
              <span className="navbar-toggler-icon"></span>
            </button>
          </div>
        </div>
      </nav>
         

      <div className="admdash d-flex">
        <div className="sidebar bg-dark text-white p-3" style={{ height: "100vh", width: "250px" }}>
          <h5 className="mb-4">Admin Menu</h5>
          <ul className="nav flex-column">
            <li className="nav-item">
              <a className="nav-link text-white" href="#"> 👥 Users Details</a>
            </li>
            <li className="nav-item">
              <a className="nav-link text-white" href="#"> 🏢  Company Details</a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Admindashboard;
