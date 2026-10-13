// src/components/OEMPartners/OEMPartners.jsx
import React from "react";
import "./OEMPartners.css";

export default function OEMPartners({
  images = [],
  title = "OUR PARTNERS",
  speed = 3, // seconds PER LOGO — total duration scales with count automatically
}) {
  if (!images.length) return null;

  // images array ko duplicate karte hain infinite loop ke liye
  const looped = images.concat(images);

  // Duration total logo count ke hisaab se scale hoti hai, isliye
  // 3 images ho ya 20, scroll speed (px/sec) hamesha consistent rehti hai.
  const duration = images.length * speed;

  return (
    <div className="train-slider-container">
      <div className="train-heading-wrap">
        <span className="train-eyebrow">Trusted By</span>
        <h2 className="train-title">{title}</h2>
      </div>

      <div className="train-track-wrap">
        <div
          className="train-track"
          style={{ "--train-speed": `${duration}s` }}
        >
          {looped.map((src, idx) => (
            <div key={idx} className="train-box">
              <img
                src={src}
                alt={`OEM Partner ${(idx % images.length) + 1}`}
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}