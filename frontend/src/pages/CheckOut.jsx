import React from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Checkout = ({ cartItems, setCartItems }) => {
  const navigate = useNavigate();

  const handlePlaceOrder = async () => {
    if (!cartItems.length) {
      alert("Cart is empty ❌");
      return;
    }

    try {
      const res = await axios.post("http://localhost:5000/api/orders", {
        items: cartItems,
      });

      console.log(res.data);

      alert("✅ Order placed successfully!");

      // 🔥 CLEAR CART AFTER ORDER
      setCartItems([]);

      // 🔥 REDIRECT
      navigate("/");

    } catch (err) {
      console.error(err);
      alert("❌ Order failed");
    }
  };

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="main-container">
      <h2>Checkout</h2>

      <h3>Total: ₹{total}</h3>

      <button className="btn btn-success mt-3" onClick={handlePlaceOrder}>
        Place Order
      </button>
    </div>
  );
};

export default Checkout;