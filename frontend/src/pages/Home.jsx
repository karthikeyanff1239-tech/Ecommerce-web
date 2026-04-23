import React from "react";
import { Link } from "react-router-dom";

const Home = ({ products }) => (
  <div className="container mt-4">
    <h1 className="text-center mb-4">T-Shirt Store</h1>

    <div className="row">
      {products.map((product) => (
        <div key={product.id} className="col-md-3 mb-4">
          <div className="card">
            <img src={product.image} alt={product.name} className="card-img-top" />
            <div className="card-body text-center">
              <h5>{product.name}</h5>
              <p>₹{product.price}</p>
              <Link to={`/product/${product.id}`} className="btn btn-primary">
                View
              </Link>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default Home;