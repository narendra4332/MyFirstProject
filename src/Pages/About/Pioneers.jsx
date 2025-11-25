import "./Pioneers.css";
import chairmanImg from "./Images1/Director.jpg";
import mdImg from "./Images1/cmdsir.png";
import { FaUserTie } from "react-icons/fa";

function Pioneers() {``
  return (
    <section className="pioneers" id="pioneers">
      <div className="container">
        <h2 className="pioneers-title">Pioneers of Organisation</h2>
        <p className="pioneers-desc">
         At Suscom Group, our Chairman and Director embody vision, dedication, and strong values. Their leadership inspires collaboration, innovation, and excellence—driving our growth as a trusted name across industries.
        </p>

        <div className="pioneers-grid">
          {/* Chairman */}
          <div className="pioneer-card">
            <div className="pioneer-image">
              <img src={mdImg} alt="Chairman" />
            </div>
            <div className="pioneer-name">
              <h3>
                <FaUserTie style={{ marginRight: "8px" }} />
                Mr. Bhartendu Bhushan
              </h3>
              <p className="role">Chairman & Managing Director</p>
            </div>
          </div>

          {/* MD */}
          <div className="pioneer-card">
            <div className="pioneer-image">
              <img src={chairmanImg} alt="Managing Director" />
            </div>
            <div className="pioneer-name">
              <h3>
                <FaUserTie style={{ marginRight: "8px" }} />
                Mrs. Sushma Bhushan
              </h3>
              <p className="role">Director</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Pioneers;
