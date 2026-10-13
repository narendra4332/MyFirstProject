import "./Pioneers.css";
import chairmanImg from "./Images/Director.jpg";
import mdImg from "./Images/cmdsir.png";
import { FaUserTie } from "react-icons/fa";

function Pioneers() {
  return (
    <section className="pioneers" aria-labelledby="pioneers-heading">
      <div className="container">

        <div className="pioneers-header">
          <span className="pioneers-tag">Leadership</span>
          <h2 id="pioneers-heading" className="pioneers-title">
            Pioneers of Suscom Group
          </h2>
        </div>

        <p className="pioneers-desc">
          The success of <strong>Suscom Energy Solutions</strong> is driven by
          the vision and dedication of the pioneers behind the Suscom Group.
          Their commitment to innovation, quality manufacturing, and customer
          satisfaction has helped establish the company as a trusted manufacturer
          of <strong>Servo Cables, Industrial Automation Cables, Cable Assemblies,
          Connectors, CNC Machine Cables, and Encoder Cables</strong> across India.
        </p>

        <div className="pioneers-grid">

          <article className="pioneer-card">
            <div className="pioneer-image">
              <img
                src={mdImg}
                alt="Mr. Bhartendu Bhushan - Chairman and Managing Director of Suscom Group"
                loading="lazy"
                decoding="async"
              />
              <span className="badge">
                <FaUserTie />
              </span>
            </div>

            <div className="pioneer-info">
              <h3>Mr. Bhartendu Bhushan</h3>
              <p className="role">Chairman &amp; Managing Director</p>
            </div>
          </article>

          <article className="pioneer-card">
            <div className="pioneer-image">
              <img
                src={chairmanImg}
                alt="Mrs. Sushma Bhushan - Director of Suscom Group"
                loading="lazy"
                decoding="async"
              />
              <span className="badge">
                <FaUserTie />
              </span>
            </div>

            <div className="pioneer-info">
              <h3>Mrs. Sushma Bhushan</h3>
              <p className="role">Director</p>
            </div>
          </article>

        </div>
      </div>
    </section>
  );
}

export default Pioneers;