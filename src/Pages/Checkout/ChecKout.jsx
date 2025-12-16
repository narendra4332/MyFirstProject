import React, { useState } from "react";
import { doc, setDoc, getDoc, updateDoc } from "firebase/firestore";
import { db } from "../../Firebase";
import { useNavigate, Link } from "react-router-dom";
import "./Checkout.css";

function checkout({ cart, setCart }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    notes: "",
    agree: false,
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleChange = (field, value) => {
    setForm({ ...form, [field]: value });
  };

  // Validate Form
  const validateForm = () => {
    let newErrors = {};

    if (!form.name.trim()) newErrors.name = "Full name is required";
    if (!form.email.trim()) newErrors.email = "Email is required";
    if (!form.phone.trim()) newErrors.phone = "Phone number is required";
    if (!form.address.trim()) newErrors.address = "Address is required";

    if (!form.agree) newErrors.agree = "You must accept Terms & Conditions";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

const handleCheckout = async () => {
  if (!validateForm()) {
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }

  setLoading(true);

  try {
    const counterRef = doc(db, "Counters", "OrderCounter");
    const counterSnap = await getDoc(counterRef);
    let newOrderID;

    if (counterSnap.exists()) {
      const lastOrderID = counterSnap.data().lastOrderID || 100;
      newOrderID = lastOrderID + 1;
    } else {
      await setDoc(counterRef, { lastOrderID: 100 });
      newOrderID = 101;
    }

    const newOrder = {
      user: {
        name: form.name,
        email: form.email,
        phone: form.phone,
        address: form.address,
        notes: form.notes || "N/A",
      },
      orderDetails: {
        items: cart,
        createdAt: new Date(),
      },
    };

    // 1️⃣ SAVE ORDER IN FIRESTORE
    await setDoc(doc(db, "Orders", newOrderID.toString()), newOrder);
    await updateDoc(counterRef, { lastOrderID: newOrderID });

    // 2️⃣ SEND EMAIL USING Web3Forms
    const formData = new FormData();
    formData.append("access_key", "8a0d68fa-3adb-4763-aaf0-4bd88e082e04");

    formData.append("subject", "New Inquiry Received");
    formData.append(
      "message",
      `
New Inquiry Details:

Name: ${form.name}
Email: ${form.email}
Phone: ${form.phone}
Address: ${form.address}
Notes: ${form.notes}

Items Ordered:
${cart.map((item) => `• ${item.Name}`).join("\n")}
      `
    );

    await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });

    // 3️⃣ CLEAR CART + REDIRECT
    setCart([]);
    navigate("/thankyou", { state: { userName: form.name } });

  } catch (error) {
    console.error("Order Error:", error);
    alert("Error processing order. Please try again.");
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="checkout-page">
      <h1 className="checkout-header">Submit Your Inquiry</h1>

      <div className="checkout-box">
        <form className="form">

          {/* NAME */}
          <div className="field">
            <input
              type="text"
              placeholder="Full Name"
              value={form.name}
              onChange={(e) => handleChange("name", e.target.value)}
              className={errors.name ? "input-error" : ""}
            />
            {errors.name && <p className="error">{errors.name}</p>}
          </div>

          {/* EMAIL */}
          <div className="field">
            <input
              type="email"
              placeholder="Email Address"
              value={form.email}
              onChange={(e) => handleChange("email", e.target.value)}
              className={errors.email ? "input-error" : ""}
            />
            {errors.email && <p className="error">{errors.email}</p>}
          </div>

          {/* PHONE */}
          <div className="field">
            <input
              type="tel"
              placeholder="Phone Number"
              value={form.phone}
              onChange={(e) => handleChange("phone", e.target.value)}
              className={errors.phone ? "input-error" : ""}
              pattern="[0-9]{10}"
            />
            {errors.phone && <p className="error">{errors.phone}</p>}
          </div>

          {/* ADDRESS */}
          <div className="field">
            <input
              type="text"
              placeholder="Full Address"
              value={form.address}
              onChange={(e) => handleChange("address", e.target.value)}
              className={errors.address ? "input-error" : ""}
            />
            {errors.address && <p className="error">{errors.address}</p>}
          </div>

          {/* NOTES */}
          <div className="field">
            <textarea
              placeholder="Notes (Optional)"
              value={form.notes}
              onChange={(e) => handleChange("notes", e.target.value)}
            ></textarea>
          </div>

          {/* TERMS */}
          <div className="terms">
            <input
              type="checkbox"
              checked={form.agree}
              onChange={() => handleChange("agree", !form.agree)}
            />
            <label>
              I agree to the{" "}
              <Link to="/terms" className="terms-link">
                Terms & Conditions
              </Link>
            </label>
          </div>
          {errors.agree && <p className="error">{errors.agree}</p>}

          <button
            type="button"
            className="submit-btn"
            onClick={handleCheckout}
            disabled={loading}
          >
            {loading ? "Processing..." : "Submit Inquiry"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default checkout;
