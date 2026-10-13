import React from "react";
import "./Contact.css";
import { Helmet } from "react-helmet-async";

const offices = [
  {
    title: "Admin Office",
    city: "Bhopal (M.P.)",
    address:
      "122-A B Near D-Mart, Sagar High Street, Ayodhya Bypass Road, Bhopal (M.P.)",
    map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3666.373290630282!2d77.4531201!3d23.2799728!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x397c69eca7076d17%3A0xce1efd475b0e50c!2sSagar%20High%20St%2C%20K-Sector%2C%20Ayodhya%20Nagar%2C%20Bhopal%2C%20Madhya%20Pradesh%20462041!5e0!3m2!1sen!2sin!4v1700000000000",
  },
  {
    title: "Regional Office",
    city: "Indore (M.P.)",
    address: "MSB-II201, Near Chimney, New Siyaganj, Indore (M.P.)",
    map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3680.70646468409!2d75.857!3d22.719!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3962fd3da22bf3b9%3A0x8b7fe6378c2b3e7a!2sNew%20Siyaganj%2C%20Indore!5e0!3m2!1sen!2sin!4v1700000000001",
  },
  {
    title: "Head Office",
    city: "Bhopal (M.P.)",
    address:
      "Plot No. 78, 79, 80 Khasra No. 26, Khejra Bhanpur, Mohali, Bhopal (M.P.)",
    map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3666.000000000!2d77.5000000!3d23.2900000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x397c687a00000000%3A0x000000000000000!2sKhejra%20Bhanpur%2C%20Bhopal!5e0!3m2!1sen!2sin!4v1700000000002",
  },
];

const contacts = [
  {
    label: "Primary contact",
    name: null,
    email: "info@suscomenergy.in",
    phone: "+91 7697451009",
    primary: true,
  },
  {
    label: "Founder & Managing Director",
    name: "Mr. Bhartendu Bhushan",
    phone: "+91 8087659549",
  },
  {
    label: "Director & CFO",
    name: "Mrs. Sushma Bhushan",
    phone: "+91 9271082118",
  },
  {
    label: "Marketing Team (AGM)",
    name: null,
    phone: "+91 8085966770",
  },
  {
    label: "Marketing Team (ASM)",
    name: null,
    phone: "+91 8085966771",
  },
  {
    label: "Dispatch & Accounts",
    name: null,
    phone: "+91 8085966772",
  },
];

const telHref = (phone) => `tel:${phone.replace(/\s+/g, "")}`;

export default function Contact() {
  return (
    <>
      <Helmet>
        <title>
          Contact Suscom Energy Solutions | Industrial Automation Cable
          Supplier India
        </title>

        <meta
          name="description"
          content="Contact Suscom Energy Solutions for Servo Ready Cables, Industrial Automation Cables, Connectors and OEM Wiring Solutions."
        />
        <meta
          name="keywords"
          content="Servo Cable, Contact Suscom, Industrial Automation, Contact India"
        />
        <meta name="robots" content="index,follow" />
        <link rel="canonical" href="https://suscomenergy.com/contact" />
      </Helmet>

      <div className="ct-page">
        <style>{`
          .ct-page {
            --pd-ink: #14283d;
            --pd-ink-soft: #4c5c6e;
            --pd-line: #dde3e9;
            --pd-surface: #f6f8fa;
            --pd-accent: #c9631a;
            --pd-accent-dark: #a54f13;
          }

          .ct-hero {
            background: var(--pd-surface);
            border-bottom: 1px solid var(--pd-line);
            padding: 100px 0 48px;
            text-align: center;
          }
          .ct-eyebrow {
            font-size: 0.9rem;
            color: var(--pd-ink-soft);
            margin-bottom: 6px;
          }
          .ct-hero h1 {
            font-size: 2rem;
            font-weight: 700;
            color: var(--pd-ink);
            margin-bottom: 10px;
          }
          .ct-hero p {
            color: var(--pd-ink-soft);
            max-width: 60ch;
            margin: 0 auto;
          }

          .ct-section {
            padding: 48px 0;
          }

          .ct-grid {
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 20px;
          }
          @media (max-width: 991.98px) {
            .ct-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          }
          @media (max-width: 575.98px) {
            .ct-grid { grid-template-columns: 1fr; }
          }

          .ct-card {
            background: #fff;
            border: 1px solid var(--pd-line);
            border-radius: 6px;
            padding: 22px;
          }
          .ct-card.ct-primary {
            border-color: var(--pd-accent);
          }
          .ct-card-label {
            font-size: 0.78rem;
            font-weight: 600;
            color: var(--pd-ink-soft);
            margin-bottom: 6px;
          }
          .ct-card-name {
            font-size: 1rem;
            font-weight: 700;
            color: var(--pd-ink);
            margin-bottom: 10px;
          }
          .ct-card-link {
            display: block;
            font-size: 0.92rem;
            color: var(--pd-ink);
            text-decoration: none;
            margin-bottom: 4px;
          }
          .ct-card-link:hover {
            color: var(--pd-accent-dark);
            text-decoration: underline;
          }

          .ct-offices-title {
            font-size: 1.35rem;
            font-weight: 700;
            color: var(--pd-ink);
            text-align: center;
            margin-bottom: 4px;
          }
          .ct-offices-sub {
            text-align: center;
            color: var(--pd-ink-soft);
            margin-bottom: 32px;
          }

          .ct-office {
            display: grid;
            grid-template-columns: 1.1fr 1fr;
            gap: 0;
            border: 1px solid var(--pd-line);
            border-radius: 6px;
            overflow: hidden;
            margin-bottom: 24px;
            background: #fff;
          }
          @media (max-width: 767.98px) {
            .ct-office { grid-template-columns: 1fr; }
          }
          .ct-office-map iframe {
            display: block;
            width: 100%;
            height: 100%;
            min-height: 240px;
          }
          .ct-office-info {
            padding: 24px;
            display: flex;
            flex-direction: column;
            justify-content: center;
          }
          .ct-office-type {
            display: inline-block;
            font-size: 0.75rem;
            font-weight: 600;
            color: var(--pd-accent-dark);
            background: var(--pd-surface);
            border: 1px solid var(--pd-line);
            border-radius: 3px;
            padding: 3px 10px;
            margin-bottom: 10px;
            width: fit-content;
          }
          .ct-office-city {
            font-size: 1.15rem;
            font-weight: 700;
            color: var(--pd-ink);
            margin-bottom: 8px;
          }
          .ct-office-address {
            color: var(--pd-ink-soft);
            font-size: 0.92rem;
            margin: 0;
          }
        `}</style>

        <div className="ct-hero">
          <div className="container">
            <p className="ct-eyebrow">Get in touch</p>
            <h1>Contact Suscom Energy Solutions</h1>
            <p>
              Reach out to the right department directly, or call our primary
              line for general enquiries and quotes.
            </p>
          </div>
        </div>

        <div className="container">
          <div className="ct-section">
            <div className="ct-grid">
              {contacts.map((contact) => (
                <div
                  key={contact.label}
                  className={`ct-card${contact.primary ? " ct-primary" : ""}`}
                >
                  <div className="ct-card-label">{contact.label}</div>
                  {contact.name && (
                    <div className="ct-card-name">{contact.name}</div>
                  )}

                  {contact.email && (
                    <a
                      href={`mailto:${contact.email}`}
                      className="ct-card-link"
                    >
                      {contact.email}
                    </a>
                  )}

                  <a
                    href={telHref(contact.phone)}
                    className="ct-card-link"
                  >
                    {contact.phone}
                  </a>
                </div>
              ))}
            </div>
          </div>

          <div className="ct-section" style={{ paddingTop: 8 }}>
            <h2 className="ct-offices-title">Our offices</h2>
            <p className="ct-offices-sub">India</p>

            {offices.map((office) => (
              <div key={office.title} className="ct-office">
                <div className="ct-office-map">
                  <iframe
                    src={office.map}
                    loading="lazy"
                    style={{ border: 0 }}
                    allowFullScreen
                    referrerPolicy="no-referrer-when-downgrade"
                    title={`${office.title} - ${office.city}`}
                  ></iframe>
                </div>

                <div className="ct-office-info">
                  <span className="ct-office-type">{office.title}</span>
                  <h3 className="ct-office-city">{office.city}</h3>
                  <p className="ct-office-address">{office.address}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
