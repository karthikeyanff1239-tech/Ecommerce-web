import React from "react";
import { Link } from "react-router-dom";

const Home = ({ products, cartItems, setCartItems }) => {

  const addToCart = (product) => {
    const exist = cartItems.find(item => item.id === product.id);

    if (exist) {
      const updated = cartItems.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
      setCartItems(updated);
    } else {
      setCartItems([...cartItems, { ...product, quantity: 1 }]);
    }
  };

  return (
    <div className="main-container">
      <h1 className="text-center mb-4">T-Shirt Store</h1>

      <div className="row">
        {products.map((product) => (
          <div key={product.id} className="col-md-3">
            <div className="card">
              <img src={product.image} alt={product.name} className="card-img-top" />

              <div className="card-body">
                <h5>{product.name}</h5>
                <p>₹{product.price}</p>

                <div style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
                  <Link to={`/product/${product.id}`} className="btn btn-primary">
                    View
                  </Link>

                  <button
                    onClick={() => addToCart(product)}
                    className="btn btn-success"
                  >
                    Add
                  </button>
                </div>

              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;