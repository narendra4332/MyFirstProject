import React from "react";
import { FaArrowRight, FaWhatsapp } from "react-icons/fa";
import { Link } from "react-router-dom";

// Static hero image. To swap which photo is used, just point this at a
// different file — B2.png, B3.png, etc. — from ./Images1/.
import HeroImage from "./Images/B1.png";

import "./Style/Slideshow.css";

const whatsappNumber = "917697451009";

function Slideshow() {
  return (
    <section className="hs-hero slideshow-container">
      <style>{`
        .hs-hero {
          --pd-accent: #c9631a;
          --pd-accent-dark: #a54f13;
          position: relative;
        }
        .hs-hero .overlay {
          background: linear-gradient(
            90deg,
            rgba(15, 27, 41, 0.82) 0%,
            rgba(15, 27, 41, 0.55) 55%,
            rgba(15, 27, 41, 0.35) 100%
          );
        }
        .hs-hero::after {
          content: "";
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          height: 90px;
          background: linear-gradient(to bottom, rgba(255,255,255,0) 0%, #fff 100%);
          pointer-events: none;
          z-index: 1;
        }
        .hs-eyebrow {
          display: inline-block;
          font-size: 0.85rem;
          font-weight: 600;
          color: #fff;
          background: rgba(255, 255, 255, 0.12);
          border: 1px solid rgba(255, 255, 255, 0.3);
          border-radius: 30px;
          padding: 7px 18px;
          margin-bottom: 20px;
        }
        .hs-hero .text-style h2 {
          // max-width: 17ch;
          font-weight: 700;
        }
        .hs-hero .text-style p {
          max-width: 80ch;
        }
        .hs-cta-row {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 14px;
          margin-top: 8px;
        }
        .hs-btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          background: var(--pd-accent);
          color: #fff;
          font-weight: 700;
          padding: 0.85rem 2rem;
          border-radius: 8px;
          text-decoration: none;
          border: none;
        }
        .hs-btn-primary:hover {
          background: var(--pd-accent-dark);
          color: #fff;
        }
        .hs-btn-secondary {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          background: transparent;
          color: #fff;
          font-weight: 700;
          padding: 0.85rem 2rem;
          border-radius: 8px;
          text-decoration: none;
          border: 1px solid rgba(255, 255, 255, 0.6);
        }
        .hs-btn-secondary:hover {
          background: rgba(255, 255, 255, 0.12);
          color: #fff;
        }
      `}</style>

      <div
        className="hs-bg-layer is-active"
        style={{ backgroundImage: `url(${HeroImage})` }}
      />

      <div className="overlay"></div>

      {/* HERO CONTENT */}
      <div className="text-style fade-in">
        <span className="hs-eyebrow">PAN-India Manufacturer & Supplier</span>

        <h2>High-Performance Industrial & Automation Cables</h2>

        <p>
          Premium servo ready cables, CNC machine cables, drag-chain cables
          and robotics wiring solutions engineered for durability,
          flexibility and continuous-motion reliability. PAN-India supply and
          custom cable assemblies.
        </p>

        <div className="hs-cta-row">
          <Link to="/product" className="hs-btn-primary">
            Explore Products <FaArrowRight />
          </Link>

          <a
            href={`https://wa.me/${whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hs-btn-secondary"
          >
            <FaWhatsapp /> Get a Quote
          </a>
        </div>
      </div>
    </section>
  );
}

export default Slideshow;
