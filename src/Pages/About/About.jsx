import React, { useEffect, useState } from "react";

import c1 from "./Images/cert1.jpg";
import c2 from "./Images/cert2.jpg";
import c3 from "./Images/cert3.jpg";

import OEMPartners from "../../Components/OEMPartners/OEMPartners";
import Pioneers from "./Pioneers";
import { Helmet } from "react-helmet-async";
import { FaArrowUpRightFromSquare, FaXmark } from "react-icons/fa6";

// About page's own images (hero / OG image fallback) — NOT partner logos
const aboutImages = import.meta.glob("./Images/*.{png,jpg,jpeg}", {
  eager: true,
});
const aboutImageList = Object.values(aboutImages).map((m) => m.default);

// ⭐ OEM Partner logos — shared folder used by BOTH Home and About pages
// (upload logos only once here: src/assets/partners/)
const partnerLogos = import.meta.glob("../../assets/partners/*.{png,jpg,jpeg}", {
  eager: true,
});
const partnerLogoList = Object.values(partnerLogos).map((m) => m.default);

const certificates = [
  { img: c1, label: "Certificate 01" },
  { img: c2, label: "Certificate 02" },
  { img: c3, label: "Certificate 03" },
];

const groupCompanies = [
  { title: "Suscom Group", link: "https://suscomgroup.in/" },
  { title: "Suscom Electromechanical", link: "https://suscom.in/home" },
  { title: "Suscom Agro Foods", link: "https://suscomagro.in" },
  {
    title: "Suscom Information Technology",
    link: "https://suscominfotech.in",
  },
];

export default function About() {
  const [selectedImage, setSelectedImage] = useState(null);

  // close the certificate viewer on Escape
  useEffect(() => {
    if (!selectedImage) return;

    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedImage(null);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedImage]);

  return (
    <>
      <Helmet>
        {/* ================= PRIMARY SEO ================= */}
        <title>
          About Suscom Energy Solutions | Servo Cables, Industrial Automation
          & Cable Assemblies Manufacturer
        </title>

        <meta
          name="description"
          content="Learn about Suscom Energy Solutions, a trusted Indian manufacturer of servo cables, industrial automation cables, cable assemblies, connectors, CNC cables and custom wiring solutions."
        />
        <meta name="author" content="Suscom Energy Solutions" />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://suscomenergy.com/about" />

        {/* ================= OPEN GRAPH ================= */}
        <meta property="og:type" content="website" />
        <meta
          property="og:title"
          content="About Suscom Energy Solutions | Industrial Automation Cable Manufacturer"
        />
        <meta
          property="og:description"
          content="Learn about Suscom Energy Solutions — trusted manufacturer of servo cables, industrial automation cables, connectors and custom cable assemblies."
        />
        <meta property="og:url" content="https://suscomenergy.com/about" />
        <meta property="og:image" content={aboutImageList[0] || c1} />

        {/* ================= TWITTER ================= */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="About Suscom Energy Solutions" />
        <meta
          name="twitter:description"
          content="Premium Servo Cables, Industrial Automation Cables, CNC Cables and Cable Assemblies Manufacturer."
        />
        <meta name="twitter:image" content={aboutImageList[0] || c1} />

        {/* ================= SCHEMA ================= */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "Suscom Energy Solutions",
            url: "https://suscomenergy.com",
            logo: "https://suscomenergy.com/logo.png",
            description:
              "Manufacturer of Servo Cables, Industrial Automation Cables, Cable Assemblies and Connectors in India.",
            areaServed: "India",
            knowsAbout: [
              "Servo Cables",
              "Industrial Automation",
              "Cable Assemblies",
              "Industrial Connectors",
              "CNC Machine Cables",
              "Encoder Cables",
              "Drag Chain Cables",
            ],
          })}
        </script>
      </Helmet>

      <div className="ab-page">
        <style>{`
          .ab-page {
            --pd-ink: #16293c;
            --pd-ink-soft: #5b6b7a;
            --pd-line: #e3e8ed;
            --pd-surface: #f7f9fb;
            --pd-accent: #c8671e;
            --pd-accent-dark: #a8541a;
            padding-top: 60px;
            color: var(--pd-ink);
          }

          /* ---------- Hero ---------- */
          .ab-hero {
            background: var(--pd-surface);
            border-bottom: 1px solid var(--pd-line);
            padding: 64px 0 52px;
            text-align: center;
          }
          .ab-eyebrow {
            display: inline-block;
            font-size: 0.8rem;
            font-weight: 700;
            letter-spacing: 2px;
            text-transform: uppercase;
            color: var(--pd-accent);
            margin-bottom: 10px;
          }
          .ab-hero h1 {
            font-size: 2.1rem;
            font-weight: 700;
            color: var(--pd-ink);
            margin-bottom: 20px;
            letter-spacing: -0.02em;
          }
          .ab-hero-rule {
            width: 48px;
            height: 3px;
            background: var(--pd-accent);
            margin: 0 auto 28px;
            border-radius: 2px;
          }
          .ab-hero-text {
            max-width: 74ch;
            margin: 0 auto;
            text-align: left;
          }
          .ab-hero-text p {
            color: var(--pd-ink-soft);
            font-size: 1rem;
            line-height: 1.75;
            margin: 0 0 16px;
          }
          .ab-hero-text p:last-child {
            margin-bottom: 0;
          }

          /* ---------- Section shell ---------- */
          .ab-section {
            padding: 56px 0;
            border-bottom: 1px solid var(--pd-line);
          }
          .ab-section-head {
            text-align: center;
            max-width: 640px;
            margin: 0 auto 32px;
          }
          .ab-section-head h2 {
            font-size: 1.4rem;
            font-weight: 700;
            color: var(--pd-ink);
            margin-bottom: 8px;
          }
          .ab-section-head p {
            font-size: 0.95rem;
            color: var(--pd-ink-soft);
            margin: 0;
          }

          /* ---------- Group companies ---------- */
          .ab-companies {
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
            gap: 14px;
          }
          .ab-company-btn {
            display: inline-flex;
            align-items: center;
            gap: 10px;
            border: 1px solid var(--pd-line);
            background: #fff;
            color: var(--pd-ink);
            font-weight: 600;
            font-size: 0.92rem;
            padding: 0.75rem 1.35rem;
            border-radius: 6px;
            text-decoration: none;
            transition: border-color 0.2s ease, color 0.2s ease,
              box-shadow 0.2s ease, transform 0.2s ease;
          }
          .ab-company-btn svg {
            font-size: 0.75rem;
            color: var(--pd-ink-soft);
            transition: color 0.2s ease;
          }
          .ab-company-btn:hover {
            border-color: var(--pd-accent);
            color: var(--pd-accent-dark);
            box-shadow: 0 6px 16px rgba(200, 103, 30, 0.1);
            transform: translateY(-2px);
          }
          .ab-company-btn:hover svg {
            color: var(--pd-accent);
          }

          /* ---------- Certificates ---------- */
          .ab-cert-grid {
            display: flex;
            justify-content: center;
            gap: 28px;
            flex-wrap: wrap;
          }
          .ab-cert-item {
            width: 210px;
            border: 1px solid var(--pd-line);
            border-radius: 10px;
            background: #fff;
            padding: 12px;
            cursor: pointer;
            transition: border-color 0.2s ease, box-shadow 0.2s ease,
              transform 0.2s ease;
          }
          .ab-cert-item:hover {
            border-color: var(--pd-accent);
            box-shadow: 0 10px 24px rgba(22, 41, 60, 0.1);
            transform: translateY(-4px);
          }
          .ab-cert-item img {
            width: 100%;
            display: block;
            border-radius: 6px;
          }
          .ab-cert-label {
            text-align: center;
            font-size: 0.78rem;
            font-weight: 600;
            color: var(--pd-ink-soft);
            letter-spacing: 0.4px;
            text-transform: uppercase;
            margin-top: 10px;
          }
          .ab-cert-hint {
            text-align: center;
            font-size: 0.85rem;
            color: var(--pd-ink-soft);
            margin: 20px 0 0;
          }

          /* ---------- Modal ---------- */
          .ab-modal {
            position: fixed;
            inset: 0;
            background: rgba(22, 41, 60, 0.88);
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 24px;
            z-index: 1050;
          }
          .ab-modal img {
            max-width: 90vw;
            max-height: 85vh;
            border-radius: 8px;
            box-shadow: 0 20px 48px rgba(0, 0, 0, 0.35);
          }
          .ab-modal-close {
            position: absolute;
            top: 22px;
            right: 26px;
            display: flex;
            align-items: center;
            justify-content: center;
            background: rgba(255, 255, 255, 0.92);
            border: none;
            width: 38px;
            height: 38px;
            border-radius: 50%;
            font-size: 1rem;
            color: var(--pd-ink);
            cursor: pointer;
            transition: background 0.2s ease;
          }
          .ab-modal-close:hover {
            background: #fff;
          }

          @media (max-width: 576px) {
            .ab-hero {
              padding: 48px 0 36px;
            }
            .ab-hero h1 {
              font-size: 1.6rem;
            }
            .ab-section {
              padding: 40px 0;
            }
          }
        `}</style>

        <div className="ab-hero">
          <div className="container">
            <p className="ab-eyebrow">Who we are</p>
            <h1>Suscom Energy Solutions</h1>
            <div className="ab-hero-rule" />
            <div className="ab-hero-text">
              <p>
                Suscom Energy Solutions is an Indian manufacturer, supplier,
                distributor and importer of servo cables, industrial
                automation cables, cable assemblies, connectors, encoder
                cables, CNC machine cables, hybrid cables, power cables and
                industrial connectivity solutions.
              </p>
              <p>
                We build reliable, cost-effective solutions for industrial
                automation, robotics, CNC machinery, motion control systems,
                PLC applications and factory automation, engineered for
                consistent performance and long service life under demanding
                operating conditions.
              </p>
              <p>
                With a focus on quality, innovation and fast nationwide
                delivery, Suscom Energy Solutions works alongside
                manufacturers, automation integrators, OEMs and industrial
                businesses across India.
              </p>
            </div>
          </div>
        </div>

        <div className="container">
          <div className="ab-section">
            <div className="ab-section-head">
              <h2>Part of the Suscom Group</h2>
              <p>
                A diversified group with a shared commitment to quality,
                reliability and long-term partnerships.
              </p>
            </div>
            <div className="ab-companies">
              {groupCompanies.map((item) => (
                <a
                  key={item.title}
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ab-company-btn"
                >
                  {item.title}
                  <FaArrowUpRightFromSquare aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <div className="ab-section">
            <Pioneers />
          </div>

          <div className="ab-section" style={{ borderBottom: "none" }}>
            <div className="ab-section-head">
              <h2>Our Certificates</h2>
              <p>Quality and compliance credentials that back our products.</p>
            </div>
            <div className="ab-cert-grid">
              {certificates.map((cert, index) => (
                <div key={index}>
                  <div
                    className="ab-cert-item"
                    onClick={() => setSelectedImage(cert.img)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) =>
                      e.key === "Enter" && setSelectedImage(cert.img)
                    }
                    aria-label={`View ${cert.label} full size`}
                  >
                    <img src={cert.img} alt={cert.label} />
                  </div>
                  <p className="ab-cert-label">{cert.label}</p>
                </div>
              ))}
            </div>
            <p className="ab-cert-hint">Click a certificate to view it full size</p>
          </div>
        </div>

        {selectedImage && (
          <div
            className="ab-modal"
            onClick={() => setSelectedImage(null)}
            role="dialog"
            aria-modal="true"
            aria-label="Certificate preview"
          >
            <button
              className="ab-modal-close"
              onClick={() => setSelectedImage(null)}
              aria-label="Close preview"
            >
              <FaXmark />
            </button>
            <img
              src={selectedImage}
              alt="Certificate full size"
              onClick={(e) => e.stopPropagation()}
            />
          </div>
        )}
      </div>

      {/* ⭐ OEM Partners slider now uses the dedicated Components/image folder,
          not the About page's own certificate/hero images */}
      <OEMPartners images={partnerLogoList} title="OUR OEM PARTNERS" speed={1} />
    </>
  );
}
