import React from "react";
import "./Services.css";

const Services = () => {
    return(
       <section className="services">
  <div className="services-header">
    <span className="services-subtitle">Our Advantages</span>
    <h2>Why Choose Us</h2>
    <p>Premium phones, trusted service, and a seamless buying experience.</p>
  </div>

  <div className="service-grid">
    <div className="service-card">
      <div className="service-icon">🚚</div>
      <h3>Fast Delivery</h3>
      <p>Receive your device quickly with insured and trackable shipping.</p>
    </div>

    <div className="service-card">
      <div className="service-icon">🔒</div>
      <h3>Secure Payments</h3>
      <p>Industry-grade encryption protects every transaction.</p>
    </div>

    <div className="service-card">
      <div className="service-icon">💬</div>
      <h3>24/7 Support</h3>
      <p>Our experts are available anytime you need assistance.</p>
    </div>
  </div>
</section>

  );
};

export default Services;