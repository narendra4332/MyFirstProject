import React from "react";
import { FaArrowRight, FaPhone } from "react-icons/fa";
import {Link, useNavigate } from "react-router-dom";

import img2 from "./Images1/Vision.png";
import Slide1 from "./Images1/S1.png";
import Slide2 from "./Images1/S2.png";
import Slide3 from "./Images1/S3.png";
import Slide4 from "./Images1/S4.png";
import Slide5 from "./Images1/S5.png";
import Slide6 from "./Images1/S6.png";

import "./Style/About.css";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

function About() {
  const navigate = useNavigate();

  const slides = [Slide1, Slide2, Slide3, Slide4, Slide5, Slide6];

  return (
    <div className="container py-5 about-page">
      {/* Heading Section */}
      <div className="text-center mb-5">
        <h1 className="main-heading">
          About{" "}
          <span>
            Us <Link to="/About" className="text-decoration-none ms-1">
  <FaArrowRight className="ms-1 text-primary fw-bold" />
</Link>

          </span>
          
        </h1>
        <p className="sub-text mx-auto">
          We provide premium industrial automation cables, connectors, and
          wiring solutions engineered for reliable and long-lasting performance.
        </p>
      </div>

      {/* About Row */}
      <div className="row align-items-center g-5 about-section">
        <div className="col-md-5 text-center">
          <Swiper
            modules={[Pagination, Autoplay]}
            pagination={{ clickable: true }}
            autoplay={{ delay: 2500 }}
            loop={true}
            className="about-slider shadow-lg"
          >
            {slides.map((src, index) => (
              <SwiperSlide key={index}>
                <img src={src} className="about-img" alt={`slide-${index}`} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        <div className="col-md-7">
          <h3 className="section-title">Reliable & Advanced Solutions</h3>
          <p className="section-text">
            From industrial automation to advanced connectivity solutions, we
            deliver premium components with global express delivery. Engineered
            with precision and tested for durability, our solutions offer
            consistent performance and long-term reliability—making us a trusted
            partner for industries worldwide.
          </p>
        </div>
      </div>

      {/* Vision Row */}
      <div className="row align-items-center g-5 mt-3 flex-column-reverse flex-md-row vision-section">
        <div className="col-md-7">
          <h3 className="section-title">Our Vision</h3>
          <p className="section-text">
            We are a rapidly growing Industry and currently a leading
            manufacturer of standardized and custom cables supported by
            industrial engineering excellence. We stay alert to market trends
            and deliver advanced products, technology, and services.
          </p>
        </div>

        <div className="col-md-5 text-center">
          <img src={img2} alt="Vision" className="about-img shadow-lg" />
        </div>
      </div>

      {/* Contact Button */}
      <div className="text-center mt-5">
        <button onClick={() => navigate("/Contact")} className="contact-btn">
          Contact Us <FaPhone className="ms-2" />
        </button>
      </div>

      {/* Why Different Section */}
      <div className="why-box text-center mt-5 p-5">
        <h2 className="why-title">Why Are We Different?</h2>
        <p className="why-subtext">
          We ensure the best quality at competitive prices with fast delivery.
        </p>

        <div className="row mt-4 g-4">
          <div className="col-md-4">
            <div className="why-card">
              <h4>
                <i className="bi bi-check-circle-fill me-2"></i> Certified
                Excellence
              </h4>
              <p>ISO 9001-2015 and CE certified quality systems.</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="why-card">
              <h4>
                <i className="bi bi-tools me-2"></i> Tailored Solutions
              </h4>
              <p>
                We design solutions fully customized to client requirements.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="why-card">
              <h4>
                <i className="bi bi-headset me-2"></i> Exceptional Support
              </h4>
              <p>Premium support & guaranteed high-quality products.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
