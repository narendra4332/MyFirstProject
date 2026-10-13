import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { getProducts } from "../../Services/productService";

function humanize(slug) {
  if (!slug) return "";
  return slug
    .replace(/-/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

function CategoryPage() {
  const { categorySlug, brandSlug } = useParams();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const loadProducts = async () => {
      setLoading(true);
      setError(false);

      try {
        const allProducts = await getProducts();

        const filtered = allProducts.filter((product) => {
          const productCategory = product?.Category
            ?.toLowerCase()
            ?.replace(/\s+/g, "-");

          const productBrand = product?.CompatibleBrand
            ?.toLowerCase()
            ?.replace(/\s+/g, "-");

          return productCategory === categorySlug && productBrand === brandSlug;
        });

        if (isMounted) setProducts(filtered);
      } catch (err) {
        console.error("Error loading products:", err);
        if (isMounted) setError(true);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    loadProducts();

    return () => {
      isMounted = false;
    };
  }, [categorySlug, brandSlug]);

  const brandName = humanize(brandSlug);
  const categoryName = humanize(categorySlug);
  const pageTitle = `${brandName} ${categoryName} | Suscom Energy Solutions`;

  return (
    <div className="cat-page">
      <Helmet>
        <title>{pageTitle}</title>
        <meta
          name="description"
          content={`Browse ${brandName} compatible ${categoryName} from Suscom Energy Solutions — reliable industrial automation cables and connectors.`}
        />
        <meta name="robots" content="index, follow" />
      </Helmet>

      <style>{`
        .cat-page {
          --cp-ink: #16293c;
          --cp-ink-soft: #5b6b7a;
          --cp-line: #e3e8ed;
          --cp-surface: #f7f9fb;
          --cp-accent: #c8671e;
          --cp-accent-dark: #a8541a;
          padding: 40px 0 64px;
        }

        .cp-breadcrumb {
          font-size: 13px;
          color: var(--cp-ink-soft);
          margin-bottom: 28px;
          padding-top:30px;
        }
        .cp-breadcrumb a {
          color: var(--cp-ink-soft);
          text-decoration: none;
        }
        .cp-breadcrumb a:hover {
          color: var(--cp-accent);
        }
        .cp-breadcrumb .sep {
          margin: 0 6px;
          color: var(--cp-line);
        }
        .cp-breadcrumb .current {
          color: var(--cp-ink);
          font-weight: 600;
        }

        .cp-header {
          text-align: center;
          max-width: 620px;
          margin: 0 auto 44px;
        }
        .cp-header h1 {
          font-size: 30px;
          font-weight: 700;
          color: var(--cp-ink);
          margin: 0 0 8px;
          text-transform: capitalize;
        }
        .cp-header p {
          font-size: 15px;
          color: var(--cp-ink-soft);
          margin: 0 0 6px;
        }
        .cp-count {
          font-size: 13px;
          font-weight: 600;
          color: var(--cp-accent-dark);
          background: #fdf1e7;
          display: inline-block;
          padding: 5px 14px;
          border-radius: 999px;
          margin-top: 10px;
        }

        .cp-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
          gap: 24px;
        }

        .cp-card {
          background: #fff;
          border: 1px solid var(--cp-line);
          border-radius: 12px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          transition: transform 0.25s ease, box-shadow 0.25s ease,
            border-color 0.25s ease;
        }
        .cp-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 14px 28px rgba(22, 41, 60, 0.1);
          border-color: var(--cp-accent);
        }

        .cp-card-img {
          background: var(--cp-surface);
          padding: 18px;
        }
        .cp-card-img img {
          width: 100%;
          height: 190px;
          object-fit: contain;
        }

        .cp-card-body {
          padding: 16px 18px 18px;
          display: flex;
          flex-direction: column;
          flex: 1;
        }
        .cp-card-body h6 {
          font-size: 14.5px;
          font-weight: 700;
          color: var(--cp-ink);
          margin: 0 0 6px;
          line-height: 1.4;
        }
        .cp-card-body .part-no {
          font-size: 12px;
          color: var(--cp-ink-soft);
          margin: 0 0 16px;
        }

        .cp-card-btn {
          margin-top: auto;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          background: var(--cp-accent);
          color: #fff;
          font-size: 13px;
          font-weight: 600;
          padding: 9px 14px;
          border-radius: 6px;
          text-decoration: none;
          transition: background 0.2s ease;
        }
        .cp-card-btn:hover {
          background: var(--cp-accent-dark);
          color: #fff;
        }

        /* Loading skeleton */
        .cp-skeleton-card {
          background: #fff;
          border: 1px solid var(--cp-line);
          border-radius: 12px;
          overflow: hidden;
        }
        .cp-skeleton-img,
        .cp-skeleton-line {
          background: linear-gradient(90deg, #eef1f4 25%, #f7f9fb 37%, #eef1f4 63%);
          background-size: 400% 100%;
          animation: cp-shimmer 1.4s ease infinite;
        }
        .cp-skeleton-img {
          height: 190px;
          margin: 18px;
          border-radius: 8px;
        }
        .cp-skeleton-line {
          height: 12px;
          border-radius: 4px;
          margin: 0 18px 10px;
        }
        .cp-skeleton-line.short {
          width: 60%;
        }
        @keyframes cp-shimmer {
          0% { background-position: 100% 50%; }
          100% { background-position: 0 50%; }
        }

        /* Empty state */
        .cp-empty {
          text-align: center;
          padding: 64px 20px;
          background: var(--cp-surface);
          border: 1px dashed var(--cp-line);
          border-radius: 14px;
        }
        .cp-empty h4 {
          font-size: 18px;
          font-weight: 700;
          color: var(--cp-ink);
          margin-bottom: 8px;
        }
        .cp-empty p {
          font-size: 14px;
          color: var(--cp-ink-soft);
          margin-bottom: 20px;
        }
        .cp-empty a {
          display: inline-block;
          background: var(--cp-accent);
          color: #fff;
          font-size: 13px;
          font-weight: 600;
          padding: 9px 20px;
          border-radius: 6px;
          text-decoration: none;
        }
        .cp-empty a:hover {
          background: var(--cp-accent-dark);
        }
      `}</style>

      <div className="container">
        <nav className="cp-breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span className="sep">/</span>
          <span>{categoryName}</span>
          <span className="sep">/</span>
          <span className="current">{brandName}</span>
        </nav>

        <div className="cp-header">
          <h1>{brandName}</h1>
          <p>{categoryName}</p>
          {!loading && !error && (
            <span className="cp-count">
              {products.length} {products.length === 1 ? "Product" : "Products"}
            </span>
          )}
        </div>

        {loading && (
          <div className="cp-grid">
            {Array.from({ length: 8 }).map((_, i) => (
              <div className="cp-skeleton-card" key={i}>
                <div className="cp-skeleton-img" />
                <div className="cp-skeleton-line" />
                <div className="cp-skeleton-line short" />
              </div>
            ))}
          </div>
        )}

        {!loading && error && (
          <div className="cp-empty">
            <h4>Something Went Wrong</h4>
            <p>We couldn't load products right now. Please try again shortly.</p>
            <Link to="/">Back to Home</Link>
          </div>
        )}

        {!loading && !error && (
          <>
            {products.length > 0 ? (
              <div className="cp-grid">
                {products.map((product) => (
                  <div className="cp-card" key={product.id}>
                    <div className="cp-card-img">
                      <img src={product.ImageURL} alt={product.Name} loading="lazy" />
                    </div>

                    <div className="cp-card-body">
                      <h6>{product.Name}</h6>
                      <p className="part-no">{product.PartNumber}</p>

                      <Link
                        to={`/product/${product.Slug}`}
                        className="cp-card-btn"
                      >
                        View Details
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="cp-empty">
                <h4>No Products Found</h4>
                <p>
                  Products are not currently available in this category. Explore
                  other categories or get in touch with our team.
                </p>
                <Link to="/">Back to Home</Link>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default CategoryPage;
