import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./style.css";
import { Routes, Route } from "react-router-dom";

import localProducts from "./data/Products";

import Home from "./pages/Home";
import ProductDetails from "./pages/ProductDetails";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AboutUs from "./pages/AboutUs";
import ContactUs from "./pages/ContactUs";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";

import Navigation from "./components/Navigation";
import Footer from "./components/Footer";

const App = () => {
  const [cartItems, setCartItems] = useState([]);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    setProducts(localProducts);
  }, []);

  return (
    <>
      <Navigation cartItems={cartItems} />

      <Routes>
        <Route
          path="/"
          element={
            <Home
              products={products}
              cartItems={cartItems}
              setCartItems={setCartItems}
            />
          }
        />

        <Route
          path="/product/:id"
          element={
            <ProductDetails
              products={products}
              cartItems={cartItems}
              setCartItems={setCartItems}
            />
          }
        />

        <Route path="/cart" element={<Cart cartItems={cartItems} />} />

       <Route
  path="/checkout"
  element={
    <Checkout
      cartItems={cartItems}
      setCartItems={setCartItems}
    />
  }
/>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/contact" element={<ContactUs />} />
      </Routes>

      <Footer />
    </>
  );
};

export default App;