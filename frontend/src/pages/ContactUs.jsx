// src/pages/ContactUs.jsx
import React from "react";

const ContactUs = () => (
  <div className="container mt-4">
    <h2>Contact Us</h2>
    <form>
      <input type="text" placeholder="Your Name" className="form-control mb-2" />
      <input type="email" placeholder="Your Email" className="form-control mb-2" />
      <textarea placeholder="Your Message" rows="5" className="form-control mb-2"></textarea>
      <button type="submit" className="btn btn-primary">Send Message</button>
    </form>
  </div>
);

export default ContactUs;
