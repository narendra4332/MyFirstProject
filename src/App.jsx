import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth, db } from "./Firebase";
import { doc, getDoc } from "firebase/firestore";
import Header from "./Components/Header/Header";
import About from "./Pages/About/About";
import Footer from "./Components/Footer/Footer";
import Contact from "./Pages/Contact/Contact";
import Auth from "./Pages/Authantication/Auth";
import ScrollToTop from "./Components/ScrollToTop";
import TermsAndConditions from "./Pages/Terms/TermsAndConditions";
import Home from "./Pages/Home/Home";
import Product from "./Pages/Products/Product";
import ProductDetails from "./Pages/Products/ProductDetails";
import CategoryPage from "./Pages/Products/CategoryPage";
import "./App.css";
import BrandPage from "./Pages/Products/BrandPage";

function App() {
  const [admin, setAdmin] = useState(null);
  const [adminRole, setAdminRole] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(
      auth,
      async (currentUser) => {
        if (!currentUser) {
          setAdmin(null);
          setAdminRole(null);
          return;
        }

        try {
          const ref = doc(db, "users", currentUser.uid);
          const snap = await getDoc(ref);

          if (snap.exists() && snap.data().role === "admin") {
            setAdmin(currentUser);
            setAdminRole("admin");
          } else {
            await signOut(auth);
            setAdmin(null);
            setAdminRole(null);
          }
        } catch (error) {
          console.error("Auth error:", error);
          setAdmin(null);
          setAdminRole(null);
        }
      }
    );

    return () => unsubscribe();
  }, []);

  const addToCart = (product) => {
    setCart((prevCart) => [...prevCart, product]);
  };

  const handleLogout = async () => {
    await signOut(auth);
    setAdmin(null);
    setAdminRole(null);
  };

  return (
    <Router>
      <ScrollToTop />

      <Header
        userRole={adminRole}
        handleLogout={handleLogout}
      />

      <Routes>

        {/* HOME */}
        <Route path="/" element={<Home />} />

        {/* ABOUT */}
        <Route path="/about" element={<About />} />

        {/* PRODUCTS */}
        <Route
          path="/product"
          element={<Product addToCart={addToCart} />}
        />

        {/* PRODUCT DETAILS */}
        <Route
          path="/product/:slug"
          element={<ProductDetails />}
        />

        {/* OTHER PAGES */}
        <Route path="/contact" element={<Contact />} />


        <Route
          path="/admin"
          element={<Auth />}
        />

        <Route
          path="/terms"
          element={<TermsAndConditions />}
        />


        <Route
          path="/category/:categorySlug"
          element={<BrandPage />}
        />

        <Route
          path="/category/:categorySlug/:brandSlug"
          element={<CategoryPage />}
        />

      </Routes>

      <Footer />
    </Router>
  );
}

export default App;