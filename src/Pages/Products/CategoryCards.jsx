import React from "react";
import { Link } from "react-router-dom";

const categoryData = [
  {
    name: "Servo Power Cable",
    image: "/images/categories/servo-power.png",
    description: "High performance power cables for servo motors",
  },
  {
    name: "Servo Encoder Cable",
    image: "/images/categories/servo-encoder.png",
    description: "Reliable encoder and feedback cables",
  },
  {
    name: "Servo Brake Cable",
    image: "/images/categories/servo-brake.png",
    description: "Brake connection cables for servo systems",
  },
  {
    name: "Hybrid Servo Cable",
    image: "/images/categories/hybrid-servo.png",
    description: "Power and encoder combined cable solution",
  },
 {
  name: "Programming Cable",
  image: "/images/categories/programing.png",
  description: "Industrial programming cables for PLC, HMI, Servo Drives and CNC systems",
},
  {
    name: "Communication Cable",
    image: "/images/categories/communication.png",
    description: "Industrial data and communication cables",
  },
  {
    name: "Drag Chain Cable",
    image: "/images/categories/drag-chain.png",
    description: "Continuous flex cable for moving machinery",
  },
  {
    name: "Industrial Ethernet Cable",
    image: "/images/categories/ethernet.png",
    description: "Industrial networking and automation cables",
  },
];

function CategoryCards() {
  return (
    <section className="cc-section container py-5">
      <style>{`
        .cc-section {
          --pd-ink: #14283d;
          --pd-ink-soft: #4c5c6e;
          --pd-line: #dde3e9;
          --pd-surface: #f6f8fa;
          --pd-accent: #c9631a;
          --pd-accent-dark: #a54f13;
        }
        .cc-eyebrow {
          font-size: 0.95rem;
          color: var(--pd-ink-soft);
          margin-bottom: 4px;
        }
        .cc-heading {
          font-size: 1.8rem;
          font-weight: 700;
          color: var(--pd-ink);
        }
        .cc-heading-rule {
          width: 48px;
          height: 3px;
          background: var(--pd-accent);
          margin: 14px auto 0;
        }

        .cc-card {
          height: 100%;
          background: #fff;
          border: 1px solid var(--pd-line);
          border-radius: 6px;
          overflow: hidden;
          transition: border-color 0.15s ease, transform 0.15s ease;
        }
        .cc-card:hover {
          border-color: var(--pd-accent);
          transform: translateY(-2px);
        }
        @media (prefers-reduced-motion: reduce) {
          .cc-card { transition: none; }
          .cc-card:hover { transform: none; }
        }

        .cc-image-wrap {
          background: var(--pd-surface);
          border-bottom: 1px solid var(--pd-line);
          height: 160px;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }
        .cc-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .cc-body {
          padding: 20px;
        }
        .cc-name {
          font-size: 1rem;
          font-weight: 700;
          color: var(--pd-ink);
          margin-bottom: 6px;
        }
        .cc-desc {
          font-size: 0.88rem;
          color: var(--pd-ink-soft);
          margin-bottom: 16px;
          min-height: 2.6em;
        }
        .cc-explore {
          font-size: 0.88rem;
          font-weight: 600;
          color: var(--pd-accent-dark);
        }
        .cc-card:hover .cc-explore {
          color: var(--pd-accent);
          text-decoration: underline;
        }
      `}</style>

      <div className="text-center mb-5">
        <p className="cc-eyebrow mb-0">Product Families</p>
        <h2 className="cc-heading mb-0">Browse by cable type</h2>
        <div className="cc-heading-rule" />
      </div>

      <div className="row g-4">
        {categoryData.map((category) => {
          const slug = category.name.toLowerCase().replace(/\s+/g, "-");

          return (
            <div key={slug} className="col-lg-3 col-md-4 col-sm-6">
              <Link
                to={`/category/${slug}`}
                className="text-decoration-none d-block h-100"
              >
                <div className="cc-card">
                  <div className="cc-image-wrap">
                    <img
                      src={category.image}
                      alt={category.name}
                      className="cc-image"
                      loading="lazy"
                    />
                  </div>

                  <div className="cc-body">
                    <h3 className="cc-name">{category.name}</h3>
                    <p className="cc-desc">{category.description}</p>
                    <span className="cc-explore">View products</span>
                  </div>
                </div>
              </Link>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default CategoryCards;
