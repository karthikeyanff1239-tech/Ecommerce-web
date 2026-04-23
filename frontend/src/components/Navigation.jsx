import React from "react";
import { Link } from "react-router-dom";

function Navigation({ cartItems }) {
  return (
    <nav className="navbar">
      <Link to="/">Home</Link>
      <Link to="/login">Login</Link>
      <Link to="/register">Register</Link>

      <Link to="/cart">
        Cart 🛒 ({cartItems.length})
      </Link>

      <Link to="/about">About</Link>
      <Link to="/contact">Contact</Link>
    </nav>
  );
}

export default Navigation;