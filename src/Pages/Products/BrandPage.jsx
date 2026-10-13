import React from "react";
import { Link, useParams } from "react-router-dom";

const brands = [
  { name: "Siemens", logo: "/images/brands/siemens.png" },
  { name: "Mitsubishi", logo: "/images/brands/mitsubishi.png" },
  { name: "Yaskawa", logo: "/images/brands/yaskawa.png" },
  { name: "Delta", logo: "/images/brands/delta.png" },
  { name: "Fanuc", logo: "/images/brands/fanuc.png" },
  { name: "Schneider", logo: "/images/brands/schneider.png" },
  { name: "Panasonic", logo: "/images/brands/panasonic.png" },
  { name: "Omron", logo: "/images/brands/omron.png" },
];

function BrandPage() {
  const { categorySlug } = useParams();
  const categoryLabel = categorySlug ? categorySlug.replace(/-/g, " ") : "";

  return (
    <section className="bp-section container py-5">
      <style>{`
        .bp-section {
          --pd-ink: #14283d;
          --pd-ink-soft: #4c5c6e;
          --pd-line: #dde3e9;
          --pd-surface: #f6f8fa;
          --pd-accent: #c9631a;
          --pd-accent-dark: #a54f13;
        }

        .bp-breadcrumb {
          font-size: 0.9rem;
          padding:40px
        }
        .bp-breadcrumb a {
          color: var(--pd-ink-soft);
          text-decoration: none;
          
        }
        .bp-breadcrumb a:hover { color: var(--pd-accent); }

        .bp-heading {
          font-size: 1.8rem;
          font-weight: 700;
          color: var(--pd-ink);
        }
        .bp-subhead {
          color: var(--pd-ink-soft);
          margin-bottom: 0;
        }
        .bp-heading-rule {
          width: 48px;
          height: 3px;
          background: var(--pd-accent);
          margin: 14px auto 0;
        }

        .bp-card {
          height: 100%;
          background: #fff;
          border: 1px solid var(--pd-line);
          border-radius: 6px;
          overflow: hidden;
          transition: border-color 0.15s ease, transform 0.15s ease;
        }
        .bp-card:hover {
          border-color: var(--pd-accent);
          transform: translateY(-2px);
        }
        @media (prefers-reduced-motion: reduce) {
          .bp-card { transition: none; }
          .bp-card:hover { transform: none; }
        }

        .bp-logo-box {
          background: var(--pd-surface);
          border-bottom: 1px solid var(--pd-line);
          // height: 120px;
          display: flex;
          align-items: center;
          justify-content: center;
          // padding: 20px;
        }
        .bp-logo {
          max-width: 100%;
          max-height: 100%;
          object-fit: contain;
        }

        .bp-name {
          font-size: 0.98rem;
          font-weight: 700;
          color: var(--pd-ink);
          margin-bottom: 6px;
        }
        .bp-link {
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--pd-accent-dark);
        }
        .bp-card:hover .bp-link {
          color: var(--pd-accent);
          text-decoration: underline;
        }
      `}</style>

      <nav aria-label="breadcrumb" className="bp-breadcrumb mb-4">
        <ol className="breadcrumb mb-0">
          <li className="breadcrumb-item">
            <Link to="/">Home</Link>
          </li>
          <li className="breadcrumb-item">
            <Link to="/product">Products</Link>
          </li>
          <li className="breadcrumb-item active text-capitalize" aria-current="page">
            {categoryLabel}
          </li>
        </ol>
      </nav>

      <div className="text-center mb-5">
        <h1 className="bp-heading text-capitalize mb-2">{categoryLabel}</h1>
        <p className="bp-subhead">Select a compatible brand to view matching products</p>
        <div className="bp-heading-rule" />
      </div>

      <div className="row g-4">
        {brands.map((brand) => (
          <div key={brand.name} className="col-lg-3 col-md-4 col-sm-6">
            <Link
              to={`/category/${categorySlug}/${brand.name.toLowerCase()}`}
              className="text-decoration-none d-block h-100"
            >
              <div className="bp-card">
                <div className="bp-logo-box">
                  <img
                    src={brand.logo}
                    alt={brand.name}
                    className="bp-logo"
                    loading="lazy"
                  />
                </div>

                <div className="p-3 text-center">
                  <h2 className="bp-name">{brand.name}</h2>
                  <span className="bp-link">View products</span>
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}

export default BrandPage;
