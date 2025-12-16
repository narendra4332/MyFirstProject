import "./Pioneers.css";
import chairmanImg from "./Images1/Director.jpg";
import mdImg from "./Images1/cmdsir.png";
import { FaUserTie } from "react-icons/fa";

function Pioneers() {
  return (
    <section className="pioneers" id="pioneers">
      <div className="container">
        <h2 className="pioneers-title">Pioneers of Suscom Group</h2>
        <p className="pioneers-desc">
          Behind every success at Suscom Group stands a team of visionary Hon. Our Group Chairman & Managing Director also caretakers of Groups of Compaines, through their futuristic and Goal-oriented, dedicated to the work and , are committed to team building to foster better collaboration. Moreover, their unwavering expertise, strong values, and collaborative spirit consistently guide us toward creating a lasting impact across various industries. As a result, Suscom Group continues to grow as a trusted name in innovation and excellence.
        </p>

        <div className="pioneers-grid">
          {/* Chairman */}
          <article className="pioneer-card">
            <figure className="pioneer-image">
              <img 
                src={mdImg} 
                alt="Mr. Bhartendu Bhushan, Chairman and Managing Director of Suscom Group"
                loading="lazy" 
              />
            </figure>
            <div className="pioneer-name">
              <h3>
                <FaUserTie style={{ marginRight: "8px" }} />
                Mr. Bhartendu Bhushan
              </h3>
              <p className="role">Chairman & Managing Director</p>
            </div>
          </article>

          {/* Director */}
          <article className="pioneer-card">
            <figure className="pioneer-image">
              <img 
                src={chairmanImg} 
                alt="Mrs. Sushma Bhushan, Director at Suscom Group"
                loading="lazy"
              />
            </figure>

            <div className="pioneer-name">
              <h3>
                <FaUserTie style={{ marginRight: "8px" }} />
                Mrs. Sushma Bhushan
              </h3>
              <p className="role">Director</p>
            </div>
          </article>
        </div>

        {/* Schema Markup for SEO */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "Suscom Group",
            leaders: [
              {
                "@type": "Person",
                name: "Mr. Bhartendu Bhushan",
                jobTitle: "Chairman & Managing Director",
              },
              {
                "@type": "Person",
                name: "Mrs. Sushma Bhushan",
                jobTitle: "Director",
              }
            ]
          })}
        </script>

      </div>
    </section>
  );
}

export default Pioneers;
