import React from "react";
import { Link } from "react-router-dom";
import "./footer.css";

const quickLinks = [
  { to: "/", label: "Home", icon: "bi-house-door" },
  { to: "/about", label: "About", icon: "bi-info-circle" },
  { to: "/product", label: "Products", icon: "bi-box-seam" },
  { to: "/contact", label: "Contact", icon: "bi-telephone" },
];

const groupCompanies = [
  { name: "Suscom Electromechanical", url: "https://suscom.in/home" },
  { name: "Suscom Agro Foods", url: "https://suscomagro.in" },
  {
    name: "Suscom Information Technology",
    url: "https://suscominfotech.in/",
  },
  {
    name: "Suscom Infra",
    url: "https://suscomgroup.in/suscom-infrastructure/",
  },
  { name: "Suscom Academy", url: "https://suscomgroup.in/suscom-academy/" },
  {
    name: "Susmech Enterprises",
    url: "https://suscomgroup.in/susmech-interprises/",
  },
  {
    name: "Sidesh Info-Tech System",
    url: "https://suscomgroup.in/sidesh-info-tech-system/",
  },
  {
    name: "Suscom Foundation",
    url: "https://suscomgroup.in/suscom-foundation/",
  },
];

const socialLinks = [
  {
    label: "Facebook",
    icon: "bi-facebook",
    url: "https://www.facebook.com/profile.php?id=61580005554897",
  },
  {
    label: "Instagram",
    icon: "bi-instagram",
    url: "https://www.instagram.com/suscom__energy__solutions/",
  },
  { label: "X (Twitter)", icon: "bi-twitter-x", url: "https://x.com/EnergySusc9431" },
];

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="ft-footer">
      <style>{`
        .ft-footer {
          --pd-accent: #c9631a;
          --pd-accent-dark: #a54f13;
          background: #101f30;
          color: #c9d3dd;
          padding: 56px 0 28px;
        }
        .ft-title {
          font-size: 0.95rem;
          font-weight: 700;
          color: #fff;
          letter-spacing: 0.02em;
          margin-bottom: 18px;
        }
        .ft-text {
          font-size: 0.88rem;
          color: #c9d3dd;
          line-height: 1.6;
          margin-bottom: 12px;
        }
        .ft-link {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 0.88rem;
          color: #c9d3dd;
          text-decoration: none;
          padding: 4px 0;
        }
        .ft-link:hover {
          color: var(--pd-accent);
        }
        .ft-social {
          display: flex;
          gap: 10px;
          margin-top: 18px;
        }
        .ft-social a {
          width: 36px;
          height: 36px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid rgba(255, 255, 255, 0.15);
          border-radius: 50%;
          color: #c9d3dd;
          text-decoration: none;
        }
        .ft-social a:hover {
          border-color: var(--pd-accent);
          color: var(--pd-accent);
        }
        .ft-rule {
          border-color: rgba(255, 255, 255, 0.12);
          margin: 40px 0 20px;
        }
        .ft-bottom {
          font-size: 0.82rem;
          color: #93a2b1;
          text-align: center;
          margin: 0;
        }
      `}</style>

      <div className="container">
        <div className="row">
          {/* Company info */}
          <div className="col-md-4 mb-4">
            <h5 className="ft-title">Suscom Energy Solutions</h5>
            <p className="ft-text">
              Manufacturer and supplier of servo cables, industrial
              automation cables and custom wiring solutions across India.
            </p>

            <div className="ft-social">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                >
                  <i className={`bi ${social.icon}`}></i>
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div className="col-md-2 mb-4">
            <h5 className="ft-title">Quick links</h5>
            <ul className="list-unstyled mb-0">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="ft-link">
                    <i className={`bi ${link.icon}`}></i>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Suscom Group */}
          <div className="col-md-3 mb-4">
            <h5 className="ft-title">Suscom Group</h5>
            <ul className="list-unstyled mb-0">
              {groupCompanies.map((company) => (
                <li key={company.name}>
                  <a
                    href={company.url}
                    className="ft-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {company.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div className="col-md-3 mb-4">
            <h5 className="ft-title">Contact us</h5>

            <p className="ft-text">
              Registered office: 122-A, B Near D-Mart, Sagar High Street,
              Ayodhya Bypass Road, Bhopal, 462041
            </p>

            <p className="ft-text">
              Regional office: 201, MS II B 2nd Floor, New Siyaganj, Near
              Chimney, Indore 452001 (M.P.)
            </p>

            <a href="mailto:info@suscomenergy.in" className="ft-link">
              <i className="bi bi-envelope"></i>
              info@suscomenergy.in
            </a>

            <a href="tel:+917697451009" className="ft-link">
              <i className="bi bi-telephone"></i>
              +91 769 745 1009
            </a>
          </div>
        </div>

        <hr className="ft-rule" />

        <p className="ft-bottom">
          &copy; {year} Suscom Energy Solutions. All rights reserved.
          <br />
          Site designed and developed by Suscom Information Technology (SIT)
        </p>
      </div>
    </footer>
  );
};

export default Footer;
