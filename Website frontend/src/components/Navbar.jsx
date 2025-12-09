/* eslint-disable */
// @ts-nocheck
import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";

const buttonStyle = (isActive) => ({
  padding: "8px 18px",
  borderRadius: "8px",
  margin: "4px",
  fontWeight: "600",
  backgroundColor: isActive ? "#28a745" : "white",
  color: isActive ? "white" : "black",
  border: "1px solid #28a745",
});

function Navbar() {
  const location = useLocation();
  const [activeSection, setActiveSection] = useState("home");
  const user = JSON.parse(localStorage.getItem("user"));
  const [showMenu, setShowMenu] = useState(false);
  const menuRef = useRef();

  useEffect(() => {
    let path = location.pathname.replace("/", "");
    setActiveSection(path === "" ? "home" : path);
  }, [location.pathname]);

  useEffect(() => {
    function handleClickOutside(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setShowMenu(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className="navbar navbar-expand-lg bg-light shadow-sm sticky-top">
      <div className="container-fluid">
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <img
            src="https://edupoly.com/assets/website%20logo.png"
            style={{ width: "200px" }}
            alt="logo"
          />

          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link
                to="/"
                className="nav-link"
                style={buttonStyle(activeSection === "home")}
              >
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link
                to="/aboutus"
                className="nav-link"
                style={buttonStyle(activeSection === "aboutus")}
              >
                About Us
              </Link>
            </li>

            <li className="nav-item">
              <Link
                to="/courses"
                className="nav-link"
                style={buttonStyle(activeSection === "courses")}
              >
                Courses
              </Link>
            </li>

            <li className="nav-item">
              <Link
                to="/contactus"
                className="nav-link"
                style={buttonStyle(activeSection === "contactus")}
              >
                Contact Us
              </Link>
            </li>

            {user && (
              <li className="nav-item position-relative" ref={menuRef}>
                <span
                  className="nav-link"
                  style={{ cursor: "pointer", fontWeight: "600" }}
                  onClick={() => setShowMenu(!showMenu)}
                >
                  {user.role === "admin" ? (
                    <i className="bi bi-person-badge" style={{ fontSize: "24px" }}></i>
                  ) : (
                    <i className="bi bi-person-circle" style={{ fontSize: "24px" }}></i>
                  )}
                </span>

                {showMenu && (
                  <div
                    className="shadow"
                    style={{
                      position: "absolute",
                      right: 0,
                      top: "45px",
                      background: "white",
                      borderRadius: "10px",
                      padding: "12px",
                      width: "220px",
                      zIndex: 1000,
                    }}
                  >
                    {user.role === "user" && (
                      <>
                        <Link className="dropdown-item mb-2" to="/account-info">
                          Account Information
                        </Link>
                        <Link className="dropdown-item mb-2" to="/registered-courses">
                          Registered Courses
                        </Link>
                        <Link className="dropdown-item mb-2" to="/change">
                          Change Password
                        </Link>
                        <Link className="dropdown-item mb-2" to="/payments/add">
                          Make Payment
                        </Link>
                        <button
                          className="dropdown-item text-danger"
                          onClick={() => {
                            localStorage.clear();
                            window.location.href = "/";
                          }}
                        >
                          Logout
                        </button>
                      </>
                    )}

                    {user.role === "admin" && (
                      <>
                        <Link className="dropdown-item mb-2" to="/admin-students">
                          View Registrations
                        </Link>
                        <Link className="dropdown-item mb-2" to="/admin-registers">
                          Manage Students
                        </Link>
                        <Link className="dropdown-item mb-2" to="/admin-add-technology">
                          Add Technology
                        </Link>
                        <Link className="dropdown-item mb-2" to="/admin-technologies">
                          Manage Technologies
                        </Link>
                        <Link className="dropdown-item mb-2" to="/admin/pending-payments">
                          Manage Payments
                        </Link>
                        <button
                          className="dropdown-item text-danger"
                          onClick={() => {
                            localStorage.clear();
                            window.location.href = "/";
                          }}
                        >
                          Logout
                        </button>
                      </>
                    )}
                  </div>
                )}
              </li>
            )}

            {!user && (
              <>
                <li className="nav-item">
                  <Link
                    to="/login"
                    className="nav-link"
                    style={buttonStyle(activeSection === "login")}
                  >
                    Login
                  </Link>
                </li>

                <li className="nav-item">
                  <Link
                    to="/signup"
                    className="nav-link"
                    style={buttonStyle(activeSection === "signup")}
                  >
                    SignUp
                  </Link>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;