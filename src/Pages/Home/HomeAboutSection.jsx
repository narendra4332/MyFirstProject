import React from "react";
import { FaArrowRight } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

import img2 from "./Images/Vision.png";
import Slide1 from "./Images/S1.png";
import Slide2 from "./Images/S2.png";
import Slide3 from "./Images/S3.png";
import Slide4 from "./Images/S4.png";
import Slide5 from "./Images/S5.png";
import Slide6 from "./Images/S6.png";

import "./Style/About.css";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const slides = [Slide1, Slide2, Slide3, Slide4, Slide5, Slide6];

const stats = [
  { num: "500+", label: "Products" },
  { num: "500+", label: "Clients" },
  { num: "10+", label: "Industries" },
  { num: "24/7", label: "Support" },
];

const reasons = [
  {
    title: "Premium manufacturing",
    text: "High-quality materials and strict quality control ensure long-lasting performance.",
  },
  {
    title: "Custom cable solutions",
    text: "Tailor-made cable assemblies designed according to machine requirements.",
  },
  {
    title: "Fast delivery",
    text: "Quick production and reliable delivery timelines across India.",
  },
  {
    title: "Technical expertise",
    text: "Experienced engineering team supporting selection and integration.",
  },
  {
    title: "Industry compatibility",
    text: "Compatible with Siemens, Mitsubishi, Delta, Fanuc, Omron and Schneider systems.",
  },
  {
    title: "After-sales support",
    text: "Dedicated support for installation, replacement and technical assistance.",
  },
];

function About() {
  const navigate = useNavigate();

  return (
    <section className="hab-section container">
      <style>{`
        .hab-section {
          --ink: #14283d;
          --ink-soft: #4c5c6e;
          --line: #dde3e9;
          --accent: #c9631a;
          --accent-dark: #a54f13;
          --surface: #f6f8fa;
          padding: clamp(32px, 6vw, 56px) 0;
        }

        /* ---- intro ---- */
        .hab-badge {
          display: inline-block;
          background: rgba(201, 99, 26, 0.1);
          color: var(--accent-dark);
          font-weight: 600;
          font-size: 0.85rem;
          padding: 8px 20px;
          border-radius: 30px;
          margin-bottom: 20px;
        }
        .hab-intro {
          text-align: center;
          max-width: 780px;
          margin: 0 auto clamp(32px, 6vw, 56px);
        }
        .hab-intro h2 {
          font-size: clamp(1.8rem, 4vw, 2.6rem);
          font-weight: 700;
          color: var(--ink);
          margin-bottom: 16px;
          line-height: 1.2;
        }
        .hab-intro p {
          color: var(--ink-soft);
          font-size: clamp(0.98rem, 1.8vw, 1.1rem);
          line-height: 1.65;
          margin: 0;
        }

        /* ---- image + text rows ---- */
        .hab-row {
          display: flex;
          align-items: center;
          gap: clamp(28px, 5vw, 56px);
          margin-bottom: clamp(32px, 6vw, 56px);
        }
        .hab-row.reverse {
          flex-direction: row-reverse;
        }
        .hab-media-col {
          flex: 1 1 42%;
          min-width: 0;
        }
        .hab-copy-col {
          flex: 1 1 58%;
          min-width: 0;
        }
        .hab-media-col img {
          width: 100%;
          border-radius: 8px;
          display: block;
          box-shadow: 0 12px 30px rgba(20, 40, 61, 0.12);
        }
        .hab-copy-col h3 {
          font-size: clamp(1.25rem, 2.6vw, 1.6rem);
          font-weight: 700;
          color: var(--ink);
          margin-bottom: 14px;
        }
        .hab-copy-col p {
          color: var(--ink-soft);
          font-size: clamp(0.95rem, 1.6vw, 1.02rem);
          line-height: 1.65;
          margin: 0;
        }
        .hab-vision-lead {
          font-size: clamp(1.1rem, 2.2vw, 1.3rem) !important;
          color: var(--ink) !important;
          font-weight: 500;
          line-height: 1.5 !important;
          margin-bottom: 20px !important;
        }
        .hab-pillars {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin-top: 4px;
        }
        .hab-pillar {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          border: 1px solid var(--line);
          border-radius: 30px;
          padding: 7px 16px;
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--ink);
        }
        .hab-pillar span {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--accent);
        }

        /* ---- stats strip ---- */
        .hab-stats {
          display: flex;
          flex-wrap: wrap;
          justify-content: space-around;
          text-align: center;
          padding: clamp(24px, 4vw, 36px) 0;
          margin-bottom: clamp(32px, 6vw, 56px);
          border-top: 1px solid var(--line);
          border-bottom: 1px solid var(--line);
        }
        .hab-stat {
          padding: 8px 20px;
        }
        .hab-stat .hab-stat-num {
          font-size: clamp(1.9rem, 4vw, 2.5rem);
          font-weight: 800;
          color: var(--ink);
          line-height: 1.1;
        }
        .hab-stat .hab-stat-label {
          font-size: 0.9rem;
          color: var(--ink-soft);
          margin-top: 4px;
        }

        /* ---- CTA ---- */
        .hab-cta-row {
          text-align: center;
          margin-bottom: clamp(40px, 7vw, 64px);
        }
        .hab-cta {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          background: var(--accent);
          color: #fff;
          font-weight: 700;
          font-size: 1rem;
          padding: 0.85rem 2.2rem;
          border-radius: 8px;
          border: none;
        }
        .hab-cta:hover {
          background: var(--accent-dark);
        }

        /* ---- why work with us ---- */
        .hab-why-heading {
          text-align: center;
          font-size: clamp(1.5rem, 3.2vw, 2rem);
          font-weight: 700;
          color: var(--ink);
          margin-bottom: 36px;
        }
        .hab-why-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 20px;
        }
        .hab-why-card {
          background: var(--surface);
          border: 1px solid var(--line);
          border-radius: 8px;
          padding: 26px;
          transition: border-color 0.15s ease, transform 0.15s ease;
        }
        .hab-why-card:hover {
          border-color: var(--accent);
          transform: translateY(-2px);
        }
        @media (prefers-reduced-motion: reduce) {
          .hab-why-card { transition: none; }
          .hab-why-card:hover { transform: none; }
        }
        .hab-why-card h4 {
          font-size: 1.05rem;
          font-weight: 700;
          color: var(--ink);
          margin-bottom: 8px;
        }
        .hab-why-card p {
          color: var(--ink-soft);
          font-size: 0.92rem;
          line-height: 1.55;
          margin: 0;
        }

        @media (max-width: 991.98px) {
          .hab-why-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 767.98px) {
          .hab-row,
          .hab-row.reverse {
            flex-direction: column;
            gap: 24px;
          }
          .hab-media-col,
          .hab-copy-col {
            flex: 1 1 100%;
            width: 100%;
          }
          .hab-stat {
            padding: 8px 14px;
          }
        }

        @media (max-width: 575.98px) {
          .hab-why-grid {
            grid-template-columns: 1fr;
          }
          .hab-stats {
            justify-content: space-between;
          }
        }
      `}</style>

      {/* ---- intro ---- */}
      <div className="hab-intro">
        <span className="hab-badge">Industrial Automation Experts</span>
        <h2>Engineering reliable automation connectivity</h2>
        <p>
          Suscom Energy Solutions is a leading manufacturer of servo power
          cables, encoder cables, feedback cables, hybrid cables, cable
          assemblies and industrial connectivity solutions.
        </p>
      </div>

      {/* ---- solutions row ---- */}
      <div className="hab-row">
        <div className="hab-media-col">
          <Swiper
            modules={[Pagination, Autoplay]}
            pagination={{ clickable: true }}
            autoplay={{ delay: 2500 }}
            loop={true}
            observer={true}
            observeParents={true}
          >
            {slides.map((src, index) => (
              <SwiperSlide key={index}>
                <img
                  src={src}
                  alt={`Industrial automation cable application ${index + 1}`}
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        <div className="hab-copy-col">
          <h3>Trusted industrial cable manufacturer</h3>
          <p>
            We specialize in manufacturing high-performance servo power
            cables, encoder cables, feedback cables and customized cable
            assemblies compatible with Siemens, Mitsubishi, Delta, Yaskawa,
            Fanuc, Panasonic, Omron and Schneider automation systems.
          </p>
        </div>
      </div>

      {/* ---- stats strip ---- */}
      <div className="hab-stats">
        {stats.map((stat) => (
          <div className="hab-stat" key={stat.label}>
            <div className="hab-stat-num">{stat.num}</div>
            <div className="hab-stat-label">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* ---- vision row ---- */}
      <div className="hab-row reverse">
        <div className="hab-media-col">
          <img src={img2} alt="Vision of Suscom Energy Solutions" />
        </div>

        <div className="hab-copy-col">
          <h3>Our vision</h3>
          <p className="hab-vision-lead">
            To become India's most trusted industrial automation cable
            manufacturer.
          </p>
          <p>
            We deliver innovative connectivity solutions, hold ourselves to
            superior quality standards, and back every order with exceptional
            customer service.
          </p>
          <div className="hab-pillars">
            <span className="hab-pillar"><span />Innovation</span>
            <span className="hab-pillar"><span />Quality</span>
            <span className="hab-pillar"><span />Customer service</span>
          </div>
        </div>
      </div>

      <div className="hab-cta-row">
        <button onClick={() => navigate("/contact")} className="hab-cta">
          Request a quote <FaArrowRight size={14} />
        </button>
      </div>

      {/* ---- why work with us ---- */}
      <div>
        <h3 className="hab-why-heading">Why work with us</h3>

        <div className="hab-why-grid">
          {reasons.map((reason) => (
            <div className="hab-why-card" key={reason.title}>
              <h4>{reason.title}</h4>
              <p>{reason.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default About;
