import React from "react";
import { Link, useLocation } from "react-router-dom";
import "./Header.css";
import SES from "./Images/Ses1.png";
import {
  FaShoppingCart,
  FaUserShield,
  FaHome,
  FaInfoCircle,
  FaBoxOpen,
  FaPhoneAlt,
  FaComments,
  FaImage,
} from "react-icons/fa";

export default function Header({ cart, handleLogout, userRole }) {
  const location = useLocation();

  const closeMenu = () => {
    const navbar = document.querySelector(".navbar-collapse");
    if (navbar && navbar.classList.contains("show")) {
      navbar.classList.remove("show");
    }
  };

  const activeLink = (path) =>
    `nav-link text-dark ${location.pathname === path ? "active" : ""}`;

  return (
    <nav className="navbar navbar-expand-lg bg-light  py-2 fixed-top shadow-sm">
      <div className="container-fluid">
        <Link className="navbar-brand" to="/" onClick={closeMenu}>
          <span className="brand-name">
            <img src={SES} alt="" />
          </span>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div
          className="collapse navbar-collapse justify-content-center"
          id="navbarNav"
        >
          <ul className="navbar-nav mx-auto">
            <li className="nav-item px-3">
              <Link className={activeLink("/")} to="/" onClick={closeMenu}>
                <FaHome className="me-1" /> Home
              </Link>
            </li>

            <li className="nav-item px-3">
              <Link
                className={activeLink("/About")}
                to="/about"
                onClick={closeMenu}
              >
                <FaInfoCircle className="me-1" /> About
              </Link>
            </li>

            <li className="nav-item px-3">
              <Link
                className={activeLink("/Product")}
                to="/product"
                onClick={closeMenu}
              >
                <FaBoxOpen className="me-1" /> Products
              </Link>
            </li>

            {userRole === "admin" && (
              <li className="nav-item px-3">
                <Link
                  className={activeLink("/Orders")}
                  to="/orders"
                  onClick={closeMenu}
                >
                  <FaComments className="me-1" /> Enquiries
                </Link>
              </li>
            )}
            <li className="nav-item px-3">
              <Link
                className={activeLink("/Gallery")}
                to="/gallery"
                onClick={closeMenu}
              >
                <FaImage className="me-1" /> Gallery
              </Link>
            </li>

            <li className="nav-item px-3">
              <Link
                className={activeLink("/Contact")}
                to="/contact"
                onClick={closeMenu}
              >
                <FaPhoneAlt className="me-1" /> Contact Us
              </Link>
            </li>
          </ul>

          <div className="d-flex align-items-center">
            <Link
              className="btn btn-sm cart-btn me-2"
              to="/cart"
              onClick={closeMenu}
            >
              <FaShoppingCart className="me-1" />
              Enquiry Cart ({cart.length})
            </Link>

            {userRole === "admin" && (
              <button
                className="btn bg-danger text-light p-1 btn-sm cart-btn"
                onClick={() => {
                  handleLogout();
                  closeMenu();
                  window.location.href = "/";
                }}
              >
                <FaUserShield className="me-1" /> Logout
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
