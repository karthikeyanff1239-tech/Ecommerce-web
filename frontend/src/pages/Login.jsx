import React from "react";

const Login = () => {
  return (
    <div className="main-container">
      <h2>Login</h2>
      <form onSubmit={(e) => e.preventDefault()}>
        <input type="email" placeholder="Email" className="form-control mb-2" />
        <input type="password" placeholder="Password" className="form-control mb-2" />
        <button type="submit" className="btn btn-primary">
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;