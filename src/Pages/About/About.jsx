import React, { useState } from "react";
import "./About.css";

import c1 from "./Images/cert1.jpg";
import c2 from "./Images/cert2.jpg";
import c3 from "./Images/cert3.jpg";

import OEMPartners from "../../Components/OEMPartners";
import Pioneers from "./Pioneers";
import { Helmet } from "react-helmet-async";
const aboutImages = import.meta.glob("./Images/*.{png,jpg,jpeg}", {
  eager: true,
});
const aboutImageList = Object.values(aboutImages).map((m) => m.default);

export default function About() {
  const [selectedImage, setSelectedImage] = useState(null);

  const extraCompanies = [
    { title: "SUSCOM GROUP", color: "btn-danger", link: "https://suscomgroup.in/" },
    { title: "SUSCOM ELECTROMECHNICAL", color: "btn-primary", link: "https://suscom.in/home" },
    { title: "SUSCOM AGRO FOODS", color: "btn-success", link: "https://suscomagro.in" },
    { title: "SUSCOM INFORMATION TECHNOLOGY", color: "btn-info", link: "https:/suscominfotech.in" },
    { title: "SUSCOM INFRA", color: "btn-warning", link: "https://suscomgroup.in/suscom-infrastructure/" },
    { title: "SUSCOM ACADEMY", color: "btn-secondary", link: "https://suscomgroup.in/suscom-academy/" },
    { title: "SUSMECH ENTERPRISES", color: "btn-dark", link: "https://suscomgroup.in/susmech-interprises/" },
    { title: "SIDESH INFO-TECH SYSTEM", color: "btn-light border", link: "https://suscomgroup.in/sidesh-info-tech-system/" },
    { title: "SUSCOM FOUNDATION", color: "btn-outline-primary", link: "https://suscomgroup.in/suscom-foundation/" },
  ];

  return (
    <>
    <Helmet>
  <title>About Us | Suscom Energy Solutions | Industrial Automation & Cable Assemblies</title>

  <meta
    name="description"
    content="Suscom Energy Solutions is a leading manufacturer and distributor of industrial connectors, customized cable assemblies, encoder cables, CNC cables, power cables, and automation solutions with global delivery."
  />

  <meta
    name="keywords"
    content="About Suscom, Suscom Energy Solutions, industrial automation, cable assemblies, encoder cables, CNC cables, cable manufacturer India"
  />

  <link rel="canonical" href="https://suscomenergy.com/about" />

  {/* OG Tags */}
  <meta property="og:title" content="About Suscom Energy Solutions | Industrial Automation & Cable Products" />
  <meta
    property="og:description"
    content="Learn about Suscom Energy Solutions — trusted global provider of automation cables, connectors, encoder cables, CNC cable assemblies and customized solutions."
  />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="https://suscomenergy.com/about" />
  <meta property="og:image" content={c1} />

  {/* Twitter Tags */}
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="About Suscom Energy Solutions | Automation Cable Manufacturer" />
  <meta
    name="twitter:description"
    content="Suscom Energy Solutions provides premium automation cables, connectors, and custom cable assemblies worldwide."
  />
  <meta name="twitter:image" content={c1} />
</Helmet>

      <div
        className="about-container container py-5"
        style={{ marginTop: "60px" }}
      >
        <div className="section-container mb-4 rounded-3 shadow-lg bg-light text-dark">
        <Pioneers/>
        </div>
        {/* SUSCOM GROUP Section */}
        <div className="section-container mb-4 rounded-3 shadow-lg bg-light text-dark text-center">
          <h2 className="fw-bold my-Color1">
            <i className="bi bi-gear-fill me-2"></i> SUSCOM ENERGY SOLUTIONS
          </h2>
          <p className="text-muted">
            SUSCOM ENERGY SOLUTIONS is top leading manufacturer, distributor and
            importers for all type of connectors , cable assemblies in India and
            data-signal converters and many more. It’s known for reliable source
            of industrial automation, power electronics solutions, Data
            solutions, cable assembly i.e., power cable, encoder cable,
            Interface cable, CNC cables and tailor made solutions related to
            connectivity with best price assurance and fastest delivery across
            the world.
          </p>
        {/* ALL COMPANIES */}
           <div className="d-flex flex-wrap justify-content-center gap-3">
            {extraCompanies.map((item, index) => (
              <button
                key={index}
                className={`btn fw-bold px-4 py-2 shadow-sm ${item.color}`}
                onClick={() => window.open(item.link, "_blank")}
              >
                {item.title}
                <i className="bi bi-box-arrow-up-right ms-2"></i>
              </button>
            ))}
          </div>
          
        </div>
        
        {/* Certificates Section */}
                <div className="section-container mb-4 rounded-3 shadow-lg bg-light text-dark text-center">

          <h2 className="fw-bold text-dark p-4">
            <i className="bi bi-award-fill"></i> OUR CERTIFICATES
          </h2>

          <div className="certificates-container d-flex justify-content-center gap-4 flex-wrap">
            {[c1, c2, c3].map((image, index) => (
              <div
                className="certificate-item p-1 bg-dark rounded-3 shadow-sm"
                key={index}
                onClick={() => setSelectedImage(image)}
                style={{ width: "200px", cursor: "pointer" }}
              >
                <img
                  src={image}
                  alt={`Certificate ${index + 1}`}
                  className="img-fluid rounded"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Full Image Modal */}
        {selectedImage && (
          <div
            className="image-modal d-flex align-items-center justify-content-center mt-5"
            onClick={() => setSelectedImage(null)}
          >
            <img
              src={selectedImage}
              alt="Full Size"
              className="modal-image rounded-3 shadow-lg"
            />
          </div>
        )}
      </div>
      <OEMPartners
        images={aboutImageList}
        title="OUR OEM PARTNERS"
        speed={10}
      />
    </>
  );
}
