import React from "react";
import { useNavigate } from "react-router-dom";

const Cart = ({ cartItems }) => {
  const navigate = useNavigate();

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="main-container">
      <h2>Cart</h2>

      {cartItems.length === 0 ? (
        <p>Empty</p>
      ) : (
        <>
          {cartItems.map((item) => (
            <div key={item.id}>
              {item.name} x {item.quantity}
            </div>
          ))}

          <h3>Total: ₹{total}</h3>

          {/* 🔥 ADD THIS */}
          <button
            className="btn btn-primary mt-3"
            onClick={() => navigate("/checkout")}
          >
            Go to Checkout
          </button>
        </>
      )}
    </div>
  );
};

export default Cart;