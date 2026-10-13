import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaWhatsapp } from "react-icons/fa";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../Firebase";
import "./Style/Home.css";

// SEO
import { Helmet } from "react-helmet-async";

// Sections (Home page sections)
import Slideshow from "./Slideshow";
import HomeAboutSection from "./HomeAboutSection"
import ProductSlider from "./ProductSlider";
import OEMPartners from "../../Components/OEMPartners/OEMPartners";

// Home page's own images (used only for OG/Twitter share image) — NOT partner logos
const aboutImages = import.meta.glob("./Images/*.{png,jpg,jpeg}", {
  eager: true,
});
const aboutImageList = Object.values(aboutImages).map((m) => m.default);

// ⭐ OEM Partner logos — SHARED folder, same one used by About.jsx
// (upload logos only once, here: src/assets/partners/)
const partnerLogos = import.meta.glob("../../assets/partners/*.{png,jpg,jpeg}", {
  eager: true,
});
const partnerLogoList = Object.values(partnerLogos).map((m) => m.default);

// Include the country code (91) so the wa.me deep link resolves correctly
const whatsappNumber = "917697451009";

function Home() {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);

  // Fetch products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "Products"));
        setProducts(
          querySnapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
          }))
        );
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };

    fetchProducts();
  }, []);

  return (
    <>
      {/* ================= SEO (HOME PAGE ONLY) ================= */}
      <Helmet>
        <title>
          Servo Cables, Industrial Automation Cables, Connectors & Cable
          Assemblies Manufacturer in India | Suscom Energy
        </title>

        <meta
          name="description"
          content="Suscom Energy is a leading manufacturer and supplier of Servo Cables, Industrial Automation Cables, Connectors and Cable Assemblies in India. We deliver high-quality automation connectivity solutions for industrial applications."
        />

        <meta name="author" content="Suscom Energy Solutions" />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://suscomenergy.com/" />

        <meta property="og:type" content="website" />
        <meta
          property="og:title"
          content="Servo Cables, Industrial Automation Cables & Connectors Manufacturer | Suscom Energy"
        />
        <meta
          property="og:description"
          content="Premium Servo Cables, Industrial Automation Cables, Connectors and Cable Assemblies engineered for CNC machines, robotics and industrial automation applications."
        />
        <meta property="og:url" content="https://suscomenergy.com/" />
        <meta property="og:image" content={aboutImageList[0] || ""} />

        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Servo Cables, Industrial Automation Cables | Suscom Energy"
        />
        <meta
          name="twitter:description"
          content="Leading Indian manufacturer of Servo Cables, Industrial Automation Cables, Connectors and Cable Assemblies."
        />
        <meta name="twitter:image" content={aboutImageList[0] || ""} />

        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "Suscom Energy Solutions",
            url: "https://suscomenergy.com",
            logo: "https://suscomenergy.com/logo.png",
            description:
              "Manufacturer of Servo Cables, Industrial Automation Cables, Connectors and Cable Assemblies in India.",
            areaServed: "India",
          })}
        </script>
      </Helmet>

      {/* ================= ONLY ONE H1 ================= */}
      <h1 className="visually-hidden">
        Servo Cables, Industrial Automation Cables, Connectors & Cable
        Assemblies Manufacturer in India
      </h1>

      {/* ================= HOME PAGE SECTIONS ================= */}
      <Slideshow />

      <HomeAboutSection navigate={navigate} />

      <ProductSlider products={products} />

      {/* ⭐ Now pulls from the shared assets/partners folder — same logos
          as the About page, no duplicate upload needed */}
      <OEMPartners
        className="Home-Border"
        images={partnerLogoList}
        speed={1}
      />

      {/* Floating WhatsApp CTA — stays reachable while scrolling */}
      <a
        href={`https://wa.me/${whatsappNumber}`}
        target="_blank"
        rel="noopener noreferrer"
        className="home-whatsapp-float"
        aria-label="Chat on WhatsApp"
        style={{
          position: "fixed",
          bottom: "24px",
          right: "24px",
          width: "56px",
          height: "56px",
          borderRadius: "50%",
          background: "#25d366",
          color: "#fff",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "1.6rem",
          boxShadow: "0 6px 18px rgba(0, 0, 0, 0.2)",
          zIndex: 1040,
        }}
      >
        <FaWhatsapp />
      </a>
    </>
  );
}

export default Home;
