import { useState, useEffect, useMemo, useRef } from "react";
import { collection, getDocs, serverTimestamp } from "firebase/firestore";
import {
  getProducts,
  addProduct,
  updateProduct,
  deleteProduct,
} from "../../Services/productService";
import { auth, db } from "../../Firebase";
import ProductForm from "./ProductForm";
import "./Style/Product.css";
// import "./Style/common.css";
import { Helmet } from "react-helmet-async";
import initialProduct from "./Data/initialProduct";
import CategoryCards from "./CategoryCards";
import { Link } from "react-router-dom";

const PRODUCTS_PER_PAGE = 8;

function Product() {
  const [products, setProducts] = useState([]);
  const [user, setUser] = useState(null);
  const [role, setRole] = useState("user");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [newProduct, setNewProduct] = useState(initialProduct);

  const [editingProduct, setEditingProduct] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");

  const catalogRef = useRef(null);

  const scrollToCatalog = () => {
    catalogRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  // fetch signed-in user's role
  useEffect(() => {
    const fetchUserRole = async () => {
      if (!auth.currentUser) return;

      setUser(auth.currentUser);

      const userQuery = collection(db, "users");
      const userDocs = await getDocs(userQuery);
      const userData = userDocs.docs.find(
        (docSnap) => docSnap.id === auth.currentUser.uid
      );

      if (userData) setRole(userData.data().role);
    };

    fetchUserRole();
  }, []);

  // fetch products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const productsData = await getProducts();
        setProducts(productsData);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };

    fetchProducts();
  }, []);

  const categories = useMemo(() => {
    const unique = new Set(products.map((p) => p.Category).filter(Boolean));
    return Array.from(unique).sort();
  }, [products]);

  const filteredProducts = useMemo(() => {
    let temp = [...products];

    if (selectedCategory) {
      temp = temp.filter((p) => p.Category === selectedCategory);
    }

    if (searchTerm.trim()) {
      const term = searchTerm.trim().toLowerCase();
      temp = temp.filter(
        (p) =>
          p.Name?.toLowerCase().includes(term) ||
          p.PartNumber?.toLowerCase().includes(term) ||
          p.Category?.toLowerCase().includes(term) ||
          p.CompatibleBrand?.toLowerCase().includes(term)
      );
    }

    temp.sort((a, b) => {
      const nameA = a.Name || "";
      const nameB = b.Name || "";
      return sortOrder === "asc"
        ? nameA.localeCompare(nameB)
        : nameB.localeCompare(nameA);
    });

    return temp;
  }, [products, selectedCategory, searchTerm, sortOrder]);

  // reset to page 1 whenever the result set changes
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, searchTerm, sortOrder]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE)
  );
  const indexOfLast = currentPage * PRODUCTS_PER_PAGE;
  const indexOfFirst = indexOfLast - PRODUCTS_PER_PAGE;
  const currentProducts = filteredProducts.slice(indexOfFirst, indexOfLast);

  const goToPage = (page) => {
    setCurrentPage(page);
    scrollToCatalog();
  };

  const toggleSortOrder = () => {
    setSortOrder((prev) => (prev === "asc" ? "desc" : "asc"));
  };

  const handleAddProduct = async () => {
    if (role !== "admin") {
      alert("Only admin can add products.");
      return;
    }

    if (!newProduct.Name?.trim()) {
      alert("Product Name is required");
      return;
    }

    if (!newProduct.PartNumber?.trim()) {
      alert("Part Number is required");
      return;
    }

    if (!newProduct.Category) {
      alert("Please select a category");
      return;
    }

    if (!newProduct.ImageURL) {
      alert("Please upload a product image");
      return;
    }

    try {
      const productData = {
        ...newProduct,
        ImageFile: null, // never persist a File object in Firestore
        CreatedAt: serverTimestamp(),
        UpdatedAt: serverTimestamp(),
      };

      const docRef = await addProduct(productData);

      setProducts((prev) => [...prev, { id: docRef.id, ...productData }]);
      setNewProduct({ ...initialProduct });

      alert("Product added successfully");
    } catch (error) {
      console.error("Firestore error:", error);
      alert(error.message);
    }
  };

  const handleEditProduct = async () => {
    if (!editingProduct || role !== "admin") return;

    await updateProduct(editingProduct.id, editingProduct);

    setProducts((prev) =>
      prev.map((p) => (p.id === editingProduct.id ? { ...editingProduct } : p))
    );

    setEditingProduct(null);
  };

  const handleDeleteProduct = async (id) => {
    if (role !== "admin") return;

    await deleteProduct(id);
    setProducts((prev) => prev.filter((product) => product.id !== id));
  };

  return (
    <>
      <Helmet>
        <title>
          Industrial Automation Cables | Servo Ready, Drag Chain & CNC Cables
          India
        </title>

        <meta
          name="description"
          content="Browse our complete range of industrial automation cables including Servo Ready Cables, Drag Chain Cables, Encoder Cables and CNC Machine Cables. High-flex, durable and engineered for robotics & machinery. PAN India supply."
        />

        <meta
          name="keywords"
          content="Industrial Automation Cables, Servo Ready Cables, Drag Chain Cables, CNC Machine Cables, Encoder Cables, Automation Wiring Solutions"
        />

        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://suscomenergy.com/product" />

        <meta
          property="og:title"
          content="Industrial Automation Cables | Servo Ready & CNC Cables"
        />
        <meta
          property="og:description"
          content="Explore premium industrial automation cables including servo, encoder, drag chain and CNC cables designed for high-performance applications."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://suscomenergy.com/product" />
        <meta
          property="og:image"
          content="https://suscomenergy.com/og-products.jpg"
        />

        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Industrial Automation Cables | Suscom Energy Solutions"
        />
        <meta
          name="twitter:description"
          content="High-flex servo ready cables, drag chain cables and CNC automation wiring solutions."
        />
        <meta
          name="twitter:image"
          content="https://suscomenergy.com/og-products.jpg"
        />

        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "Industrial Automation Cables",
            url: "https://suscomenergy.com/product",
            description:
              "Product listing page for industrial automation cables including servo ready cables, drag chain cables, encoder cables and CNC machine cables.",
            isPartOf: {
              "@type": "WebSite",
              name: "Suscom Energy Solutions",
              url: "https://suscomenergy.com",
            },
          })}
        </script>
      </Helmet>

      <div className="pp-page">
        <style>{`
          .pp-page {
            --pd-ink: #14283d;
            --pd-ink-soft: #4c5c6e;
            --pd-line: #dde3e9;
            --pd-surface: #f6f8fa;
            --pd-accent: #c9631a;
            --pd-accent-dark: #a54f13;
          }

          .pp-hero {
            background: var(--pd-surface);
            border-bottom: 1px solid var(--pd-line);
            padding: 100px 0px 50px 0px;
            text-align: center;
          }
          .pp-hero h1 {
            font-size: 2rem;
            font-weight: 700;
            color: var(--pd-ink);
            margin-bottom: 10px;
          }
          .pp-hero p {
            color: var(--pd-ink-soft);
            max-width: 62ch;
            margin: 0 auto;
          }

          .pp-catalog {
            padding: 56px 0;
          }
          .pp-catalog h2 {
            font-size: 1.4rem;
            font-weight: 700;
            color: var(--pd-ink);
            margin-bottom: 4px;
          }
          .pp-catalog .pp-catalog-sub {
            color: var(--pd-ink-soft);
            font-size: 0.92rem;
          }

          .pp-toolbar {
            display: flex;
            gap: 12px;
            flex-wrap: wrap;
            align-items: center;
            margin: 24px 0 28px;
            padding: 16px;
            background: #fff;
            border: 1px solid var(--pd-line);
            border-radius: 6px;
          }
          .pp-search {
            flex: 1 1 260px;
            border: 1px solid var(--pd-line);
            border-radius: 4px;
            padding: 0.55rem 0.9rem;
            font-size: 0.92rem;
          }
          .pp-search:focus {
            outline: none;
            border-color: var(--pd-accent);
            box-shadow: 0 0 0 3px rgba(201, 99, 26, 0.12);
          }
          .pp-select {
            border: 1px solid var(--pd-line);
            border-radius: 4px;
            padding: 0.55rem 0.9rem;
            font-size: 0.92rem;
            color: var(--pd-ink);
            background: #fff;
          }
          .pp-sort-btn {
            border: 1px solid var(--pd-ink);
            background: #fff;
            color: var(--pd-ink);
            font-weight: 600;
            font-size: 0.88rem;
            padding: 0.55rem 1rem;
            border-radius: 4px;
            white-space: nowrap;
          }
          .pp-sort-btn:hover {
            background: var(--pd-ink);
            color: #fff;
          }
          .pp-result-count {
            font-size: 0.85rem;
            color: var(--pd-ink-soft);
            margin-bottom: 18px;
          }

          .pp-card {
            height: 100%;
            background: #fff;
            border: 1px solid var(--pd-line);
            border-radius: 6px;
            overflow: hidden;
            display: flex;
            flex-direction: column;
          }
          .pp-card-img {
            background: var(--pd-surface);
            border-bottom: 1px solid var(--pd-line);
            height: 190px;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 16px;
          }
          .pp-card-img img {
            max-width: 100%;
            max-height: 100%;
            object-fit: contain;
          }
          .pp-card-body {
            padding: 16px;
            display: flex;
            flex-direction: column;
            flex: 1;
          }
          .pp-card-cat {
            font-size: 0.75rem;
            color: var(--pd-accent-dark);
            font-weight: 600;
            margin-bottom: 4px;
          }
          .pp-card-name {
            font-size: 0.98rem;
            font-weight: 700;
            color: var(--pd-ink);
            margin-bottom: 4px;
          }
          .pp-card-part {
            font-size: 0.82rem;
            color: var(--pd-ink-soft);
            margin-bottom: 14px;
          }
          .pp-card-actions {
            margin-top: auto;
            display: flex;
            gap: 8px;
            flex-wrap: wrap;
          }
          .pp-btn-outline {
            border: 1px solid var(--pd-ink);
            color: var(--pd-ink);
            background: #fff;
            font-weight: 600;
            font-size: 0.85rem;
            padding: 0.4rem 0.9rem;
          }
          .pp-btn-outline:hover {
            background: var(--pd-ink);
            color: #fff;
          }
          .pp-btn-whatsapp {
            border: 1px solid #2f8f4e;
            color: #2f8f4e;
            background: #fff;
            font-weight: 600;
            font-size: 0.85rem;
            padding: 0.4rem 0.9rem;
          }
          .pp-btn-whatsapp:hover {
            background: #2f8f4e;
            color: #fff;
          }
          .pp-btn-admin {
            border: 1px solid var(--pd-line);
            color: var(--pd-ink-soft);
            background: #fff;
            font-size: 0.8rem;
            padding: 0.35rem 0.7rem;
          }
          .pp-btn-admin:hover {
            border-color: #c0392b;
            color: #c0392b;
          }

          .pp-empty {
            text-align: center;
            padding: 60px 20px;
            color: var(--pd-ink-soft);
            border: 1px dashed var(--pd-line);
            border-radius: 6px;
            background: #fff;
          }

          .pp-pagination {
            display: flex;
            justify-content: center;
            gap: 6px;
            margin-top: 36px;
            flex-wrap: wrap;
          }
          .pp-page-btn {
            min-width: 38px;
            border: 1px solid var(--pd-line);
            background: #fff;
            color: var(--pd-ink);
            font-weight: 600;
            font-size: 0.88rem;
            padding: 0.4rem 0.6rem;
            border-radius: 4px;
          }
          .pp-page-btn.active {
            background: var(--pd-ink);
            border-color: var(--pd-ink);
            color: #fff;
          }
          .pp-page-btn:disabled {
            opacity: 0.4;
          }

          .pp-admin-card {
            border: 1px solid var(--pd-line);
            border-radius: 6px;
            background: #fff;
            padding: 24px;
            margin-bottom: 40px;
          }
          .pp-admin-card h2 {
            font-size: 1.05rem;
            font-weight: 700;
            color: var(--pd-ink);
            margin-bottom: 16px;
          }
        `}</style>

        <div className="pp-hero">
          <div className="container">
            <h1>Industrial automation cable catalog</h1>
            <p>
              Servo, encoder, drag chain and CNC-ready cables built for
              continuous-duty automation. Browse by product family or search
              the full catalog below.
            </p>
          </div>
        </div>

        <div className="container">
          <div className="pp-catalog" style={{ paddingTop: 40, paddingBottom: 0 }}>
            <CategoryCards />
          </div>

          {role === "admin" && (
            <div className="pp-admin-card">
              <h2>Add a new product</h2>
              <ProductForm
                newProduct={newProduct}
                setNewProduct={setNewProduct}
                handleAddProduct={handleAddProduct}
              />
            </div>
          )}

          <div className="pp-catalog" ref={catalogRef}>
            <h2>All products</h2>
            <p className="pp-catalog-sub">
              Search by name, part number, category or compatible brand.
            </p>

            <div className="pp-toolbar">
              <input
                type="text"
                className="pp-search"
                placeholder="Search by name, part number or brand"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />

              <select
                className="pp-select"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                <option value="">All categories</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>

              <button className="pp-sort-btn" onClick={toggleSortOrder}>
                Name {sortOrder === "asc" ? "A–Z" : "Z–A"}
              </button>
            </div>

            <p className="pp-result-count">
              {filteredProducts.length} product
              {filteredProducts.length === 1 ? "" : "s"} found
            </p>

            {currentProducts.length === 0 ? (
              <div className="pp-empty">
                No products match your search. Try a different term or clear
                the category filter.
              </div>
            ) : (
              <div className="row g-4">
                {currentProducts.map((product) => (
                  <div className="col-lg-3 col-md-6" key={product.id}>
                    <div className="pp-card">
                      <div className="pp-card-img">
                        {product.ImageURL ? (
                          <img src={product.ImageURL} alt={product.Name} />
                        ) : (
                          <span>No image</span>
                        )}
                      </div>

                      <div className="pp-card-body">
                        {product.Category && (
                          <div className="pp-card-cat">{product.Category}</div>
                        )}
                        <div className="pp-card-name">{product.Name}</div>
                        {product.PartNumber && (
                          <div className="pp-card-part">
                            Part: {product.PartNumber}
                          </div>
                        )}

                        <div className="pp-card-actions">
                          <Link
                            to={`/product/${product.Slug}`}
                            className="btn pp-btn-outline"
                          >
                            View details
                          </Link>

                          <a
                            href={`https://wa.me/917697451009?text=Hello, I need quotation for ${product.Name} (${product.PartNumber || ""})`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn pp-btn-whatsapp"
                          >
                            Get quote
                          </a>

                          {role === "admin" && (
                            <>
                              <button
                                className="btn pp-btn-admin"
                                onClick={() => setEditingProduct(product)}
                              >
                                Edit
                              </button>
                              <button
                                className="btn pp-btn-admin"
                                onClick={() => handleDeleteProduct(product.id)}
                              >
                                Delete
                              </button>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {totalPages > 1 && (
              <div className="pp-pagination">
                <button
                  className="pp-page-btn"
                  onClick={() => goToPage(currentPage - 1)}
                  disabled={currentPage === 1}
                >
                  Prev
                </button>

                {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                  (page) => (
                    <button
                      key={page}
                      className={`pp-page-btn${
                        page === currentPage ? " active" : ""
                      }`}
                      onClick={() => goToPage(page)}
                    >
                      {page}
                    </button>
                  )
                )}

                <button
                  className="pp-page-btn"
                  onClick={() => goToPage(currentPage + 1)}
                  disabled={currentPage === totalPages}
                >
                  Next
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default Product;
