import React from "react";
import "./TermsAndConditions.css";   // Make sure this file exists

function TermsAndConditions() {
  return (
    <div className="terms-container">
      <h1>Terms & Conditions</h1>

      <p>
        Welcome to our website. By submitting an enquiry, you agree to the following
        Terms & Conditions.
      </p>

      <h2>1. Purpose of Data Collection</h2>
      <p>
        Your submitted information is only used to contact you regarding your selected
        products or services.
      </p>

      <h2>2. No Payments Required</h2>
      <p>
        This website only collects enquiries—no online payments are taken.
      </p>

      <h2>3. Data Privacy</h2>
      <p>
        We do not sell, share, or misuse your personal data.
      </p>

      <h2>4. User Responsibility</h2>
      <p>
        You must submit correct information so we can contact you properly.
      </p>

      <h2>5. Contact Us</h2>
      <p>
        If you have any questions, feel free to contact our support team.
      </p>
    </div>
  );
}

export default TermsAndConditions;
