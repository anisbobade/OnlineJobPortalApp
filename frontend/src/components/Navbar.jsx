import React from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logo1.jpeg";

class Navbar extends React.Component {
  render() {
    return (
      <nav className="navbar navbar-expand-lg bg-dark">
        <div className="container-fluid">
          <div className="imagess">
            <img
              src={logo}
              alt="No image found"
              style={{
                height: "8vh",
                width: "15vh",
                transition: "height 0.3s ease",
                border: "2px solid yellow",
              }}
            />
          </div>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <Link className="nav-link active text-white" to="/">
                  Home
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link active text-white" to="/about">
                  About Us
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link active text-white" to="/admin">
                  Admin Login
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link active text-white" to="/login">
                  User Login
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link active text-white" to="/recruiter">
                  Recruiter Login
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    );
  }
}

export default Navbar;
