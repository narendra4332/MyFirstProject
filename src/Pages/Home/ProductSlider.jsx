import React from "react";
import { FaArrowRight } from "react-icons/fa";
import { Link } from "react-router-dom";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./Style/ProductSlider.css";

function ProductSlider({ products }) {
  const settings = {
    dots: false,
    infinite: true,
    speed: 800,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2500,
    pauseOnHover: true,
    arrows: true,
    responsive: [
      { breakpoint: 1200, settings: { slidesToShow: 3, arrows: false } },
      { breakpoint: 992, settings: { slidesToShow: 2, arrows: false } },
      {
        breakpoint: 768,
        settings: { slidesToShow: 1, arrows: false, dots: false },
      },
    ],
  };

  const showProduct = products.slice(0, 8);

  if (showProduct.length === 0) return null;

  return (
    <section className="ps-section slider-section container py-4">
      <style>{`
        .ps-section {
          --pd-ink: #14283d;
          --pd-ink-soft: #4c5c6e;
          --pd-line: #dde3e9;
          --pd-surface: #f6f8fa;
          --pd-accent: #c9631a;
          --pd-accent-dark: #a54f13;
        }
        .ps-header {
          display: flex;
          align-items: baseline;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 12px;
          margin-bottom: 24px;
        }
        .ps-eyebrow {
          font-size: 0.9rem;
          color: var(--pd-ink-soft);
          margin-bottom: 2px;
        }
        .ps-heading {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--pd-ink);
          margin: 0;
        }
        .ps-view-all {
          font-size: 0.9rem;
          font-weight: 600;
          color: var(--pd-accent-dark);
          text-decoration: none;
        }
        .ps-view-all:hover {
          color: var(--pd-accent);
          text-decoration: underline;
        }

        .ps-card {
          background: #fff;
          border: 1px solid var(--pd-line);
          border-radius: 6px;
          overflow: hidden;
          margin: 0 10px;
        }
        .ps-card-img {
          background: var(--pd-surface);
          border-bottom: 1px solid var(--pd-line);
          height: 190px;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 16px;
        }
        .ps-card-img img {
          max-width: 100%;
          max-height: 100%;
          object-fit: contain;
        }
        .ps-card-body {
          padding: 16px;
          text-align: center;
        }
        .ps-card-name {
          font-size: 0.95rem;
          font-weight: 700;
          color: var(--pd-ink);
          margin-bottom: 12px;
          min-height: 2.4em;
        }
        .ps-card-link {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          border: 1px solid var(--pd-ink);
          color: var(--pd-ink);
          background: #fff;
          font-weight: 600;
          font-size: 0.85rem;
          padding: 0.45rem 1rem;
          border-radius: 4px;
          text-decoration: none;
        }
        .ps-card-link:hover {
          background: var(--pd-ink);
          color: #fff;
        }

        .product-slider .slick-prev:before,
        .product-slider .slick-next:before {
          color: var(--pd-ink);
        }
      `}</style>

      <div className="ps-header">
        <div>
          <p className="ps-eyebrow mb-0">Popular in the catalog</p>
          <h2 className="ps-heading">Our products</h2>
        </div>
        <Link to="/product" className="ps-view-all">
          View all products
        </Link>
      </div>

      <Slider {...settings} className="product-slider">
        {showProduct.map((product) => (
          <div key={product.id}>
            <article className="ps-card">
              <div className="ps-card-img">
                {product.ImageURL ? (
                  <img
                    src={product.ImageURL}
                    alt={`${product.Name} | Industrial Automation Cable`}
                    loading="lazy"
                  />
                ) : (
                  <span>No image</span>
                )}
              </div>

              <div className="ps-card-body">
                <p className="ps-card-name">{product.Name}</p>

                <Link
                  to={`/product/${product.Slug}`}
                  className="ps-card-link"
                >
                  View details <FaArrowRight />
                </Link>
              </div>
            </article>
          </div>
        ))}
      </Slider>
    </section>
  );
}

export default ProductSlider;
