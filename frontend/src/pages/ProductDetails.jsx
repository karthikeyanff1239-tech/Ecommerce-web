import React from "react";
import { useParams } from "react-router-dom";

const ProductDetails = ({ products, cartItems, setCartItems }) => {
  const { id } = useParams();
  const product = products.find((p) => p.id === Number(id));

  if (!product) return <p>Product not found</p>;

  const addToCart = () => {
    const exist = cartItems.find((x) => x.id === product.id);

    if (exist) {
      setCartItems(
        cartItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCartItems([...cartItems, { ...product, quantity: 1 }]);
    }
  };

  return (
    <div className="main-container">
      <img
        src={product.image}
        alt={product.name}
        style={{ width: "300px" }}
      />

      <h2>{product.name}</h2>
      <p>₹{product.price}</p>

      <button onClick={addToCart} className="btn btn-success">
        Add to Cart
      </button>
    </div>
  );
};

export default ProductDetails;