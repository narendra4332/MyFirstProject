import React from "react";
import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
import B1 from "./Images1/B1.png";
import B2 from "./Images1/B2.png";
import B3 from "./Images1/B3.png";
import B4 from "./Images1/B4.png";
import B5 from "./Images1/B5.png";




import "./Style/Slideshow.css";

const bgImages = [B1,B2,B3,B4,B5]; // Just images change

function Slideshow({ HomePageCount }) {
  return (
    <div
      className="slideshow-container"
      style={{ backgroundImage: `url(${bgImages[HomePageCount]})` }}
    >
      <div className="overlay"></div>

      {/* 🔥 FIXED TEXT AREA — SAME EVERY TIME */}
      <div className="text-style fade-in">
        <h1>Industrial Automation Products</h1>
        <p>
          High-quality cables, connectors, and automation components designed for
          reliable industrial performance.
        </p>

        <Link to="/Product">
          <button className="slide-button">
            Explore Products <FaArrowRight />
          </button>
        </Link>
      </div>
    </div>
  );
}

export default Slideshow;
