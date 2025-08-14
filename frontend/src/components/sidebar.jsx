import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FaSignOutAlt } from "react-icons/fa";

const Sidebar = ({ isOpen, links, title }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/login");
  };

  return (
    <nav
      className="sidebar bg-dark text-white p-3 d-flex flex-column justify-content-between"
      style={{ width: isOpen ? 250 : 60, minHeight: "100vh", transition: "width 0.3s" }}
    >
      <div>
        <h5 className="mb-4 text-center">
          {isOpen ? title : title.split(" ").map((w) => w[0]).join("")}
        </h5>
        <ul className="nav flex-column">
          {links.map(({ to, icon, label }) => (
            <li key={to} className="nav-item mb-3">
              <Link
                className={`nav-link d-flex align-items-center text-white ${
                  location.pathname === to ? "active" : ""
                }`}
                to={to}
              >
                <span style={{ fontSize: "1.3rem", marginRight: isOpen ? 10 : 0 }}>
                  {icon}
                </span>
                {isOpen && label}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <button
          onClick={handleLogout}
          className="btn btn-outline-light w-100 d-flex align-items-center justify-content-center"
          style={{ gap: "0.5rem" }}
          title="Logout"
        >
          <FaSignOutAlt size={18} />
          {isOpen && <span>Logout</span>}
        </button>
      </div>
    </nav>
  );
};

export default Sidebar;
