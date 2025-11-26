import React from "react";
import { useNavigate } from "react-router-dom";
import "./Cart.css"; // Importing CSS file
import { Helmet } from "react-helmet-async";

function Cart({ cart, setCart }) {
  const navigate = useNavigate();

  // Function to Delete an Item
  const handleDelete = (index) => {
    const updatedCart = cart.filter((_, i) => i !== index);
    setCart(updatedCart);
  };

  return (
    <div className="cart-main-container">
      <Helmet>
        <title>Enquiry Cart | Suscom Energy Solutions</title>

        <meta
          name="description"
          content="View all products added to your enquiry cart at Suscom Energy Solutions. Proceed to submit an enquiry for industrial cables, connectors and OEM solutions."
        />

        <meta
          name="keywords"
          content="Suscom cart, enquiry cart, industrial cables enquiry, connectors enquiry, Suscom Energy Solutions"
        />

        <link rel="canonical" href="https://suscomenergy.com/cart" />

        {/* Open Graph */}
        <meta property="og:title" content="Enquiry Cart - Suscom Energy Solutions" />
        <meta
          property="og:description"
          content="Review the products added to your enquiry cart before proceeding to the enquiry form."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://suscomenergy.com/cart" />
        <meta property="og:image" content="/logo192.png" />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Suscom Energy - Enquiry Cart" />
        <meta
          name="twitter:description"
          content="Check your enquiry cart items and continue to the enquiry form."
        />
        <meta name="twitter:image" content="/logo192.png" />
      </Helmet>
      <h1 className="cart-title">Enquiry Cart</h1>
      <div className="cart-container">
        {cart.length === 0 ? (
          <p className="empty-cart">Your cart is empty.</p>
        ) : (
          <div className="cart-items">
            {cart.map((item, index) => (
              <div key={index} className="cart-item">
                <img
                  src={item.ImageURL}
                  alt={item.Name}
                  className="cart-image"
                />
                <div className="cart-details">
                  <p className="cart-name">{item.Name}</p>
                </div>
                <div>
                  <button
                    className="btn btn-danger"
                    onClick={() => handleDelete(index)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
        {cart.length > 0 && (
          <button
            className="checkout-button"
            onClick={() => navigate("/checkout")}
          >
            Continue to Enquiry Form
          </button>
        )}
      </div>
    </div>
  );
}

export default Cart;
