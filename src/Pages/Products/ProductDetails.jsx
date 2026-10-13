import { getProducts } from "../../Services/productService";
import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getProductBySlug } from "../../Services/productService";
import { Helmet } from "react-helmet-async";

function ProductDetail() {
  const { slug } = useParams();
  const whatsappNumber = "917697451009";
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [isImageOpen, setIsImageOpen] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError("");

        const foundProduct = await getProductBySlug(slug);

        if (!foundProduct) {
          setError("Product not found");
          setProduct(null);
          return;
        }

        const allProducts = await getProducts();

        const related = allProducts
          .filter(
            (item) =>
              item.Category === foundProduct.Category &&
              item.id !== foundProduct.id
          )
          .slice(0, 4);

        setRelatedProducts(related);
        setProduct(foundProduct);
      } catch (err) {
        console.error("Error fetching product:", err);
        setError("Unable to load product");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
    window.scrollTo(0, 0);
  }, [slug]);

  // close the image lightbox on Escape
  useEffect(() => {
    if (!isImageOpen) return;

    const onKeyDown = (e) => {
      if (e.key === "Escape") setIsImageOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isImageOpen]);

  if (loading) {
    return (
      <div className="pd-status container py-5 text-center">
        <div className="pd-spinner" aria-hidden="true" />
        <p className="mt-3 mb-0">Loading product details…</p>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="pd-status container py-5 text-center">
        <h3 className="mb-2">{error || "Product not found"}</h3>
        <p className="text-muted mb-4">
          The product you're looking for may have been moved or is no
          longer listed.
        </p>
        <Link to="/product" className="btn pd-btn-primary">
          Browse all products
        </Link>
      </div>
    );
  }

  // Key facts shown as a compact spec strip near the top of the page
  const keyFacts = [
    { label: "Part number", value: product.PartNumber },
    { label: "Manufacturer", value: product.Manufacturer },
    { label: "Compatible brand", value: product.CompatibleBrand },
    { label: "Compatible series", value: product.CompatibleSeries },
    { label: "Cable type", value: product.CableType },
    { label: "Cable length", value: product.CableLength },
  ].filter((fact) => fact.value);

  return (
    <>
      <Helmet>
        <title>{product.MetaTitle || product.Name || "Product Details"}</title>

        <meta
          name="description"
          content={
            product.MetaDescription ||
            product.ShortDescription ||
            `${product.Name} - ${product.PartNumber || ""}`
          }
        />

        <meta name="robots" content="index, follow" />

        <link
          rel="canonical"
          href={`https://suscomenergy.com/product/${product.Slug}`}
        />
        <meta property="og:title" content={product.MetaTitle || product.Name} />
        <meta
          property="og:description"
          content={product.MetaDescription || product.ShortDescription}
        />
        <meta property="og:image" content={product.ImageURL} />
        <meta property="og:type" content="product" />
        <meta
          property="og:url"
          content={`https://suscomenergy.com/product/${product.Slug}`}
        />
        <meta
          name="keywords"
          content={`${product.Name}, ${product.PartNumber}, ${product.Category}, Servo Cable, Encoder Cable`}
        />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            name: product.Name,
            image: product.ImageURL,
            description: product.MetaDescription,
            sku: product.PartNumber,
            brand: {
              "@type": "Brand",
              name: product.CompatibleBrand || "Suscom Energy",
            },
          })}
        </script>
      </Helmet>

      {/* Scoped design tokens and styles for this page */}
      <style>{`
        .pd-page {
          --pd-ink: #14283d;
          --pd-ink-soft: #4c5c6e;
          --pd-line: #dde3e9;
          --pd-surface: #f6f8fa;
          --pd-accent: #c9631a;
          --pd-accent-dark: #a54f13;
          color: var(--pd-ink);
        }
        .pd-status { color: var(--pd-ink, #14283d); }
        .pd-spinner {
          width: 34px;
          height: 34px;
          margin: 0 auto;
          border: 3px solid #dde3e9;
          border-top-color: #c9631a;
          border-radius: 50%;
          animation: pd-spin 0.8s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .pd-spinner { animation: none; }
        }
        @keyframes pd-spin { to { transform: rotate(360deg); } }

        .pd-breadcrumb {
          font-size: 0.9rem;
        }
        .pd-breadcrumb a {
          color: var(--pd-ink-soft);
          text-decoration: none;
        }
        .pd-breadcrumb a:hover { color: var(--pd-accent); }

        .pd-media {
          position: relative;
          border: 1px solid var(--pd-line);
          border-radius: 6px;
          background: #fff;
          padding: 28px;
          cursor: zoom-in;
        }
        .pd-media img {
          width: 100%;
          max-height: 440px;
          object-fit: contain;
          display: block;
        }
        .pd-zoom-hint {
          position: absolute;
          right: 14px;
          bottom: 14px;
          display: flex;
          align-items: center;
          gap: 6px;
          background: rgba(20, 40, 61, 0.85);
          color: #fff;
          font-size: 0.78rem;
          font-weight: 600;
          padding: 6px 12px;
          border-radius: 30px;
          pointer-events: none;
        }
        .pd-media-empty {
          border: 1px dashed var(--pd-line);
          border-radius: 6px;
          padding: 80px 20px;
          text-align: center;
          color: var(--pd-ink-soft);
          background: #fff;
        }

        /* ---- image lightbox ---- */
        .pd-lightbox {
          position: fixed;
          inset: 0;
          background: rgba(15, 27, 41, 0.9);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px;
          z-index: 1050;
        }
        .pd-lightbox img {
          max-width: 90vw;
          max-height: 85vh;
          border-radius: 6px;
          cursor: default;
        }
        .pd-lightbox-close {
          position: absolute;
          top: 20px;
          right: 24px;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          border: none;
          background: rgba(255, 255, 255, 0.92);
          color: var(--pd-ink);
          font-size: 1.4rem;
          line-height: 1;
        }
        .pd-lightbox-close:hover {
          background: #fff;
        }

        .pd-category-link {
          color: var(--pd-accent-dark);
          font-weight: 600;
          text-decoration: none;
        }
        .pd-category-link:hover { text-decoration: underline; }

        .pd-title {
          font-size: 1.9rem;
          font-weight: 700;
          line-height: 1.25;
          color: var(--pd-ink);
        }

        .pd-facts {
          border: 1px solid var(--pd-line);
          border-radius: 6px;
          background: #fff;
          margin-top: 20px;
        }
        .pd-facts dl {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          margin: 0;
        }
        .pd-facts .pd-fact {
          padding: 12px 18px;
          border-bottom: 1px solid var(--pd-line);
        }
        .pd-facts .pd-fact:nth-child(odd) {
          border-right: 1px solid var(--pd-line);
        }
        .pd-facts dt {
          font-size: 0.78rem;
          color: var(--pd-ink-soft);
          margin-bottom: 2px;
        }
        .pd-facts dd {
          margin: 0;
          font-weight: 600;
          color: var(--pd-ink);
        }
        @media (max-width: 575.98px) {
          .pd-facts dl { grid-template-columns: 1fr; }
          .pd-facts .pd-fact:nth-child(odd) { border-right: none; }
        }

        .pd-actions {
          margin-top: 24px;
        }
        .pd-btn-primary {
          background: var(--pd-accent);
          border: 1px solid var(--pd-accent);
          color: #fff;
          font-weight: 600;
          padding: 0.65rem 1.4rem;
        }
        .pd-btn-primary:hover {
          background: var(--pd-accent-dark);
          border-color: var(--pd-accent-dark);
          color: #fff;
        }
        .pd-btn-outline {
          background: #fff;
          border: 1px solid var(--pd-ink);
          color: var(--pd-ink);
          font-weight: 600;
          padding: 0.65rem 1.4rem;
        }
        .pd-btn-outline:hover {
          background: var(--pd-ink);
          color: #fff;
        }
        .pd-btn-whatsapp {
          background: #fff;
          border: 1px solid #2f8f4e;
          color: #2f8f4e;
          font-weight: 600;
          padding: 0.65rem 1.4rem;
        }
        .pd-btn-whatsapp:hover {
          background: #2f8f4e;
          color: #fff;
        }

        .pd-help-card {
          border: 1px solid var(--pd-line);
          border-radius: 6px;
          background: var(--pd-surface);
          padding: 24px;
        }
        .pd-help-card h2 {
          font-size: 1.1rem;
          font-weight: 700;
          margin-bottom: 6px;
        }
        .pd-help-card p {
          color: var(--pd-ink-soft);
          margin-bottom: 16px;
        }

        .pd-section {
          margin-top: 48px;
          padding-top: 32px;
          border-top: 1px solid var(--pd-line);
        }
        .pd-section h2 {
          font-size: 1.3rem;
          font-weight: 700;
          margin-bottom: 16px;
          color: var(--pd-ink);
        }
        .pd-section p {
          color: var(--pd-ink-soft);
          max-width: 74ch;
        }

        .pd-spec-table {
          border: 1px solid var(--pd-line);
        }
        .pd-spec-table th {
          background: var(--pd-surface);
          font-size: 0.85rem;
          color: var(--pd-ink-soft);
          font-weight: 600;
          border-bottom: 1px solid var(--pd-line);
        }
        .pd-spec-table td {
          color: var(--pd-ink);
        }

        .pd-list-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 10px 24px;
          list-style: none;
          padding: 0;
          margin: 0;
        }
        @media (max-width: 575.98px) {
          .pd-list-grid { grid-template-columns: 1fr; }
        }
        .pd-list-grid li {
          position: relative;
          padding-left: 20px;
          color: var(--pd-ink-soft);
        }
        .pd-list-grid li::before {
          content: "";
          position: absolute;
          left: 0;
          top: 0.55em;
          width: 8px;
          height: 8px;
          border-radius: 2px;
          background: var(--pd-accent);
        }

        .pd-related-card {
          border: 1px solid var(--pd-line);
          border-radius: 6px;
          overflow: hidden;
        }
        .pd-related-card img {
          background: #fff;
          height: 190px;
          object-fit: contain;
          padding: 16px;
        }
        .pd-related-card h3 {
          font-size: 0.95rem;
          font-weight: 600;
          color: var(--pd-ink);
        }
        .pd-related-card .btn {
          border: 1px solid var(--pd-ink);
          color: var(--pd-ink);
          background: #fff;
          font-weight: 600;
        }
        .pd-related-card .btn:hover {
          background: var(--pd-ink);
          color: #fff;
        }
        .breadcrumb-item{
        padding-top:20px;
        }
      `}</style>

      <div className="pd-page container py-5">
        <nav aria-label="breadcrumb" className="pd-breadcrumb mb-4">
          <ol className="breadcrumb mb-0">
            <li className="breadcrumb-item">
              <Link to="/">Home</Link>
            </li>
            <li className="breadcrumb-item">
              <Link to="/product">Products</Link>
            </li>
            <li className="breadcrumb-item active" aria-current="page">
              {product.Name}
            </li>
          </ol>
        </nav>

        <div className="row g-5">
          {/* Product image */}
          <div className="col-lg-5">
            {product.ImageURL ? (
              <div
                className="pd-media"
                onClick={() => setIsImageOpen(true)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === "Enter" && setIsImageOpen(true)}
                aria-label="View full size image"
              >
                <img src={product.ImageURL} alt={product.Name} />
                <span className="pd-zoom-hint">🔍 Click to zoom</span>
              </div>
            ) : (
              <div className="pd-media-empty">No product image available</div>
            )}
          </div>

          {/* Product information */}
          <div className="col-lg-7">
            {product.Category && (
              <Link
                to={`/category/${product.Category
                  ?.toLowerCase()
                  .replace(/\s+/g, "-")}`}
                className="pd-category-link"
              >
                {product.Category}
              </Link>
            )}

            <h1 className="pd-title mt-2 mb-0">{product.Name}</h1>

            {keyFacts.length > 0 && (
              <div className="pd-facts">
                <dl>
                  {keyFacts.map((fact) => (
                    <div className="pd-fact" key={fact.label}>
                      <dt>{fact.label}</dt>
                      <dd>{fact.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            <div className="pd-actions d-flex gap-3 flex-wrap">
              <Link to="/contact" className="btn pd-btn-primary">
                Request a quote
              </Link>

              <a
                href={`https://wa.me/${whatsappNumber}?text=Hello, I need quotation for ${product.Name} (${product.PartNumber || ""})`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn pd-btn-whatsapp"
              >
                WhatsApp inquiry
              </a>

              {product.ProductPDF && (
                <a
                  href={product.ProductPDF}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn pd-btn-outline"
                >
                  Download datasheet
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Full-size image lightbox */}
        {isImageOpen && product.ImageURL && (
          <div
            className="pd-lightbox"
            onClick={() => setIsImageOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Product image preview"
          >
            <button
              className="pd-lightbox-close"
              onClick={() => setIsImageOpen(false)}
              aria-label="Close preview"
            >
              &times;
            </button>
            <img
              src={product.ImageURL}
              alt={product.Name}
              onClick={(e) => e.stopPropagation()}
            />
          </div>
        )}

        <div className="pd-help-card mt-5">
          <h2>Need help choosing the right cable?</h2>
          <p>
            Our technical team can help with product selection, custom
            lengths, and volume pricing.
          </p>
          <div className="d-flex gap-3 flex-wrap">
            <a href="tel:+917697451009" className="btn pd-btn-outline">
              Call +91 76974 51009
            </a>
            <a
              href={`https://wa.me/${whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn pd-btn-whatsapp"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>

        {product.ShortDescription && (
          <div className="pd-section">
            <h2>Product description</h2>
            <p>{product.ShortDescription}</p>
          </div>
        )}

        {product.FullDescription && (
          <div className="pd-section">
            <h2>Overview</h2>
            <p>{product.FullDescription}</p>
          </div>
        )}

        {Array.isArray(product.TechnicalSpecifications) &&
          product.TechnicalSpecifications.length > 0 && (
            <div className="pd-section">
              <h2>Technical specifications</h2>
              <div className="table-responsive">
                <table className="table pd-spec-table mb-0">
                  <thead>
                    <tr>
                      <th style={{ width: "40%" }}>Specification</th>
                      <th>Value</th>
                    </tr>
                  </thead>
                  <tbody>
                    {product.TechnicalSpecifications.map((item, index) => (
                      <tr key={index}>
                        <td>{item.specification}</td>
                        <td>{item.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

        {Array.isArray(product.Applications) &&
          product.Applications.length > 0 && (
            <div className="pd-section">
              <h2>Applications</h2>
              <ul className="pd-list-grid">
                {product.Applications.map((application, index) => (
                  <li key={index}>{application}</li>
                ))}
              </ul>
            </div>
          )}

        {Array.isArray(product.Features) && product.Features.length > 0 && (
          <div className="pd-section">
            <h2>Features</h2>
            <ul className="pd-list-grid">
              {product.Features.map((feature, index) => (
                <li key={index}>{feature}</li>
              ))}
            </ul>
          </div>
        )}

        {relatedProducts.length > 0 && (
          <div className="pd-section">
            <h2>Related products</h2>
            <div className="row g-4">
              {relatedProducts.map((item) => (
                <div className="col-6 col-md-3" key={item.id}>
                  <div className="pd-related-card h-100 d-flex flex-column">
                    <img src={item.ImageURL} alt={item.Name} />
                    <div className="p-3 d-flex flex-column flex-grow-1">
                      <h3 className="mb-3">{item.Name}</h3>
                      <Link
                        to={`/product/${item.Slug}`}
                        className="btn btn-sm mt-auto"
                      >
                        View details
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default ProductDetail;
