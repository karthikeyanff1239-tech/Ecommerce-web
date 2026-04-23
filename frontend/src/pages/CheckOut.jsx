import React from "react";

const Checkout = ({ cartItems, setCartItems }) => {
  if (cartItems.length === 0) {
    return <h3 className="text-center mt-4">Cart is empty</h3>;
  }

  const total = cartItems.reduce(
    (sum, item) => sum + (item.price || 0) * (item.quantity || 0),
    0
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Order placed successfully!");
    setCartItems([]);
  };

  return (
    <div className="container mt-4">
      <h2>Checkout</h2>
      <p>Total Amount: ₹{total}</p>

      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Full Name" className="form-control mb-2" required />
        <input type="text" placeholder="Address" className="form-control mb-2" required />
        <input type="text" placeholder="City" className="form-control mb-2" required />
        <input type="text" placeholder="Postal Code" className="form-control mb-2" required />
        <input type="text" placeholder="Card Number" className="form-control mb-2" required />

        <button type="submit" className="btn btn-primary">
          Place Order
        </button>
      </form>
    </div>
  );
};

export default Checkout;