import React from "react";
import { Link, useLocation } from "react-router-dom";
// import "./Header.css";
import SES from "./Images/seslogo1.png";

import {
  FaPhoneAlt,
  FaInfoCircle,
  FaBoxOpen,
  FaHome,
  FaImage,
  FaSignOutAlt,
} from "react-icons/fa";

const navItems = [
  { to: "/", label: "Home", icon: FaHome },
  { to: "/about", label: "About", icon: FaInfoCircle },
  { to: "/product", label: "Products", icon: FaBoxOpen },
  { to: "/contact", label: "Contact", icon: FaPhoneAlt },
];

export default function Header({ handleLogout, userRole }) {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar navbar-expand-lg hdr-nav fixed-top">
      <style>{`
        .hdr-nav {
          --pd-ink: #14283d;
          --pd-ink-soft: #4c5c6e;
          --pd-line: #dde3e9;
          --pd-accent: #c9631a;
          --pd-accent-dark: #a54f13;
          background: #fff;
          border-bottom: 1px solid var(--pd-line);
          padding: 8px 0;
        }

        .hdr-nav .navbar-brand {
          display: flex;
          align-items: center;
          padding: 4px 0;
        }
        .hdr-nav .logo-img {
          height: 58px;
          width: auto;
          max-width: 240px;
          object-fit: contain;
        }
        @media (max-width: 575.98px) {
          .hdr-nav .logo-img {
            height: 46px;
          }
        }

        .hdr-link {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.92rem;
          font-weight: 600;
          color: var(--pd-ink-soft);
          padding: 10px 16px !important;
          text-decoration: none;
          border-bottom: 2px solid transparent;
        }
        .hdr-link:hover {
          color: var(--pd-ink);
        }
        .hdr-link.hdr-active {
          color: var(--pd-ink);
          border-bottom-color: var(--pd-accent);
        }
        .hdr-link svg {
          font-size: 0.85rem;
          opacity: 0.85;
        }

        .hdr-cta {
          display: flex;
          align-items: center;
          gap: 8px;
          background: var(--pd-accent);
          color: #fff;
          font-weight: 600;
          font-size: 0.88rem;
          padding: 0.55rem 1.2rem;
          border-radius: 4px;
          text-decoration: none;
          white-space: nowrap;
        }
        .hdr-cta:hover {
          background: var(--pd-accent-dark);
          color: #fff;
        }

        .hdr-logout {
          border: 1px solid #dde3e9;
          background: #fff;
          color: var(--pd-ink-soft);
          font-weight: 600;
          font-size: 0.85rem;
          padding: 0.5rem 1rem;
        }
        .hdr-logout:hover {
          border-color: #c0392b;
          color: #c0392b;
        }

        @media (max-width: 991.98px) {
          .hdr-link {
            border-bottom: none;
            border-left: 2px solid transparent;
            padding: 10px 8px !important;
          }
          .hdr-link.hdr-active {
            border-left-color: var(--pd-accent);
            background: #f6f8fa;
          }
          .hdr-cta {
            margin-top: 10px;
            justify-content: center;
          }
        }
      `}</style>

      <div className="container">
        {/* LOGO */}
        <Link className="navbar-brand" to="/">
          <img src={SES} alt="Suscom Energy Solutions" className="logo-img" />
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          {/* CENTER MENU */}
          <ul className="navbar-nav mx-auto">
            {navItems.map(({ to, label, icon: Icon }) => (
              <li className="nav-item" key={to}>
                <Link
                  className={`hdr-link${isActive(to) ? " hdr-active" : ""}`}
                  to={to}
                >
                  <Icon />
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          {/* RIGHT SIDE */}
          <div className="d-flex align-items-center gap-2">
            <a href="tel:+917697451009" className="hdr-cta">
              <FaPhoneAlt />
              +91 76974 51009
            </a>

            {userRole === "admin" && (
              <button className="btn hdr-logout" onClick={handleLogout}>
                <FaSignOutAlt className="me-2" />
                Logout
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
