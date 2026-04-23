import React from "react";
import { Link } from "react-router-dom";
const Cart = ({ cartItems, setCartItems }) => {
  return (
    <div className="container mt-4">
      <h2>Your Cart</h2>

      {cartItems.length === 0 ? (
        <p>No items in cart yet.</p>
      ) : (
        <>
          <ul className="list-group">
            {cartItems.map((item) => (
              <li key={item.id} className="list-group-item d-flex justify-content-between">
                <span>{item.name} (x{item.quantity})</span>
                <span>₹{item.price * item.quantity}</span>
              </li>
            ))}
          </ul>

          <button
            className="btn btn-danger mt-3"
            onClick={() => setCartItems([])}
          >
            Clear Cart
          </button>
          

<Link to="/checkout" className="btn btn-success mt-3">
  Go to Checkout
</Link>
        </>
      )}
    </div>
  );
};

export default Cart;