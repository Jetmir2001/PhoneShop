 import React from "react";
import "./Services.css";

const services = [
  {
    title: "Device Protection",
    desc: "Extended warranty and accidental damage coverage.",
    price: "$149",
  },
  {
    title: "Express Delivery",
    desc: "Get your device delivered in 24 hours.",
    price: "$19",
  },
  {
    title: "Phone Setup",
    desc: "We transfer your data and set everything up.",
    price: "$29",
  },
  {
    title: "24/7 Support",
    desc: "Priority access to our technical support team.",
    price: "Free",
  },
];

const Services = () => {
  return (
    <section className="services-section">
      <h2>Services & Support</h2>
      <p className="services-subtitle">
        Enhance your experience with professional services.
      </p>

      <div className="services-grid">
        {services.map((service, index) => (
          <div className="service-card" key={index}>
            <h3>{service.title}</h3>
            <p>{service.desc}</p>
            <span className="service-price">{service.price}</span>
            <button>Add Service</button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
