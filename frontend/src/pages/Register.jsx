import React from "react";

const Register = () => (
  <div className="main-container">
    <h2>Register</h2>
    <form onSubmit={(e) => e.preventDefault()}>
      <input type="text" placeholder="Name" className="form-control mb-2" />
      <input type="email" placeholder="Email" className="form-control mb-2" />
      <input type="password" placeholder="Password" className="form-control mb-2" />
      <button type="submit" className="btn btn-success">
        Register
      </button>
    </form>
  </div>
);

export default Register;