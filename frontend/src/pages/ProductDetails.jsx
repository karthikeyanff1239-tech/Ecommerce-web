import React from "react";
import { useParams } from "react-router-dom";

const ProductDetails = ({ products = [], cartItems, setCartItems }) => {
  const { id } = useParams();

  if (!products.length) {
    return <p className="text-center mt-4">Loading...</p>;
  }

  const product = products.find((p) => p.id === Number(id));

  if (!product) {
    return <p className="text-center mt-4">Product not found</p>;
  }

  const addToCart = () => {
    const existing = cartItems.find((item) => item.id === product.id);

    if (existing) {
      const updatedCart = cartItems.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
      setCartItems(updatedCart);
    } else {
      setCartItems([...cartItems, { ...product, quantity: 1 }]);
    }

    console.log("Added to cart");
  };

  return (
    <div className="container mt-4 text-center">
      <h2>{product.name}</h2>
      <img src={product.image} alt={product.name} style={{ width: "300px" }} />
      <p>Price: ₹{product.price}</p>

      <button onClick={addToCart} className="btn btn-success">
        Add to Cart
      </button>
    </div>
  );
};

export default ProductDetails;