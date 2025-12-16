import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaArrowRight, FaWhatsapp } from "react-icons/fa";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../Firebase";
import "./Style/Home.css";

// SEO Helmet
import { Helmet } from "react-helmet-async";

// Import Components
import Slideshow from "./Slideshow";
import About from "./About";
import ProductSlider from "./ProductSlider";
import OEMPartners from "../../Components/OEMPartners";

const aboutImages = import.meta.glob("./Images/*.{png,jpg,jpeg}", {
  eager: true,
});
const aboutImageList = Object.values(aboutImages).map((m) => m.default);

function Home({ HomePageCount }) {
  const navigate = useNavigate();
  const whatsappNumber = "7697451009";
  const [products, setProducts] = useState([]);

  // Firestore se products fetch karna
  useEffect(() => {
    const fetchProducts = async () => {
      const querySnapshot = await getDocs(collection(db, "Products"));
      const productsArray = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setProducts(productsArray);
    };
    fetchProducts();
  }, []);

  return (
    <>
      {/* ✅ SEO TAGS */}
      <Helmet>
        <title>Suscom Energy Solutions | Servo Ready Cables & Industrial Automation Cable Manufacturer</title>

        <meta
          name="description"
          content="Suscom Energy Solutions is a trusted manufacturer of Servo Ready Cables, Encoder Cables, Drag Chain Cables, CNC Machine Cables, and Industrial Automation Wiring Solutions. High-flex, durable, and designed for robotics & machinery. PAN India supply."
        />

        <meta
          name="keywords"
          content="Servo Ready Cables, industrial automation, cables, connectors, OEM cables, industrial connectors, Susom Energy Solutions"
        />

        <link rel="canonical" href="https://suscomenergy.com/" />

        {/* OG Tags */}
        <meta
          property="og:title"
          content="SUSCOM ENERGY SOLUTIONS | Industrial Automation & Cable Solutions"
        />

        <meta
          property="og:description"
          content="High-quality automation connectors, cables, assemblies, and customized engineering solutions."
        />

        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://suscomenergy.com/" />
        <meta property="og:image" content={aboutImageList[0] || ""} />

        {/* Twitter Cards */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Suscom Energy Solutions | Industrial Automation Products"
        />
        <meta
          name="twitter:description"
          content="Explore premium automation cables and connectors with global delivery."
        />
        <meta name="twitter:image" content={aboutImageList[0] || ""} />
      </Helmet>

      <div>
        {/* Slideshow Section */}
        <Slideshow HomePageCount={HomePageCount} />

        {/* About Section */}
        <About navigate={navigate} />

        {/* Product Slider */}
        <ProductSlider products={products} />

        {/* OEM Partners */}
        <OEMPartners
          className="Home-Border"
          images={aboutImageList}
          title=""
          speed={10}
        />

        {/* WhatsApp Button */}
        <div className="text-center mt-4">
          <a
            href={`https://wa.me/${whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-success btn-lg whatsapp-button"
          >
            Chat on WhatsApp <FaWhatsapp />
          </a>
        </div>
      </div>
    </>
  );
}

export default Home;
