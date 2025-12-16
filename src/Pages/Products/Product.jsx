import { useState, useEffect, useRef } from "react";
import {
  collection,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
} from "firebase/firestore";
import { auth, db } from "../../Firebase";
import Pagination from "./Pagination";
import ProductList from "./ProductList";
import ProductForm from "./ProductForm";
import Sidebar from "./Sidebar";
import "./Style/Product.css";
import "./Style/common.css";
import { Helmet } from "react-helmet-async";

function Product({ addToCart }) {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [user, setUser] = useState(null);
  const [role, setRole] = useState("user");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [newProduct, setNewProduct] = useState({
    Name: "",
    Category: "",
    ImageFile: null,
    ImageURL: "",
  });

  // ⭐ store added to cart products
  const [addedProducts, setAddedProducts] = useState([]);

  const [editingProduct, setEditingProduct] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");

  const productsPerPage = 6;

  const productRef = useRef(null);

  const scrollToProducts = () => {
    if (productRef.current) {
      productRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleCategoryChange = (cat) => {
    setSelectedCategory(cat);
    setCurrentPage(1);
    scrollToProducts();
  };

  const paginate = (pageNumber) => {
    setCurrentPage(pageNumber);
    scrollToProducts();
  };

  // ⭐ fetch user role
  useEffect(() => {
    const fetchUserRole = async () => {
      if (auth.currentUser) {
        setUser(auth.currentUser);
        const userQuery = collection(db, "users");
        const userDocs = await getDocs(userQuery);
        const userData = userDocs.docs.find(
          (doc) => doc.id === auth.currentUser.uid
        );
        if (userData) setRole(userData.data().role);
      }
    };
    fetchUserRole();
  }, []);

  // ⭐ fetch products
  useEffect(() => {
    const fetchProducts = async () => {
      const productRef = collection(db, "Products");
      const querySnapshot = await getDocs(productRef);
      const productsData = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setProducts(productsData);
      setFilteredProducts(productsData);
    };
    fetchProducts();
  }, []);

  // ⭐ filter by category
  useEffect(() => {
    if (selectedCategory) {
      setFilteredProducts(
        products.filter((product) => product.Category === selectedCategory)
      );
    } else {
      setFilteredProducts(products);
    }
  }, [selectedCategory, products]);

  const handleAddProduct = async () => {
    if (role !== "admin" || !newProduct.Name || !newProduct.ImageURL) return;
    try {
      const docRef = await addDoc(collection(db, "Products"), {
        Name: newProduct.Name,
        Category: newProduct.Category,
        ImageURL: newProduct.ImageURL,
      });

      setProducts([...products, { id: docRef.id, ...newProduct }]);

      setNewProduct({ Name: "", Category: "", ImageFile: null, ImageURL: "" });
    } catch (error) {
      console.error("Error adding product:", error);
    }
  };

  const handleEditProduct = async () => {
    if (!editingProduct || role !== "admin") return;

    const productRef = doc(db, "Products", editingProduct.id);
    await updateDoc(productRef, editingProduct);

    setProducts(
      products.map((p) =>
        p.id === editingProduct.id ? { ...editingProduct } : p
      )
    );

    setEditingProduct(null);
  };

  const handleDeleteProduct = async (id) => {
    if (role !== "admin") return;

    await deleteDoc(doc(db, "Products", id));

    setProducts(products.filter((product) => product.id !== id));
  };

  // ⭐ search + sort
  useEffect(() => {
    let temp = [...products];

    if (selectedCategory) {
      temp = temp.filter((p) => p.Category === selectedCategory);
    }

    if (searchTerm) {
      temp = temp.filter((p) =>
        p.Name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    temp.sort((a, b) =>
      sortOrder === "asc"
        ? a.Name.localeCompare(b.Name)
        : b.Name.localeCompare(a.Name)
    );

    setFilteredProducts(temp);
  }, [selectedCategory, searchTerm, sortOrder, products]);

  const toggleSortOrder = () => {
    setSortOrder(sortOrder === "asc" ? "desc" : "asc");
  };

  // ⭐ pagination logic
  const indexOfLast = currentPage * productsPerPage;
  const indexOfFirst = indexOfLast - productsPerPage;
  const currentProducts = filteredProducts.slice(indexOfFirst, indexOfLast);

  return (
    <>
      <Helmet>
        <title>High-Flex Servo Ready Cables | Drag Chain, Encoder & CNC Automation</title>
      </Helmet>

      <div className="my-5 container1">
        <div className="product-container">
          
          <Sidebar setSelectedCategory={handleCategoryChange} />

          <div className="product-list" ref={productRef}>
            <h1 className="text-center fw-bold">
              <i className="bi bi-cart-check me-2"></i>Products
              <i className="bi bi-check-circle ms-2"></i>
            </h1>

            <div className="search-sort-container">
              <input
                type="text"
                className="form-control search-bar"
                placeholder="🔍 Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />

              <button className="sort-btn" onClick={toggleSortOrder}>
                {sortOrder === "asc" ? "Sort A-Z ⬆️" : "Sort Z-A ⬇️"}
              </button>
            </div>

            {role === "admin" && (
              <ProductForm
                newProduct={newProduct}
                setNewProduct={setNewProduct}
                handleAddProduct={handleAddProduct}
              />
            )}

            {/* ⭐ FIXED — NO 'key' USED HERE */}
            <ProductList
              products={currentProducts}
              role={role}
              addToCart={addToCart}
              handleDeleteProduct={handleDeleteProduct}
              setEditingProduct={setEditingProduct}
              editingProduct={editingProduct}
              handleEditProduct={handleEditProduct}
              addedProducts={addedProducts}
              setAddedProducts={setAddedProducts}
            />

            <Pagination
              productsPerPage={productsPerPage}
              totalProducts={filteredProducts.length}
              paginate={paginate}
              currentPage={currentPage}
            />
          </div>
        </div>
      </div>
    </>
  );
}

export default Product;
