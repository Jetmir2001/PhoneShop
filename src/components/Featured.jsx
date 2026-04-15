import React from "react";
import "./Featured.css";

const phones = [
  {
    name: "iPhone 15 Pro",
    price: "$999",
    img: "ii.jpg",
  },
  {
    name: "Samsung S24 Ultra",
    price: "$1099",
    img: "ss.jpg",
  },
  {
    name: "Google Pixel 8",
    price: "$799",
    img: "px.jpg",
  },
];

const Featured = () => {
    return (
        <section id="featured" className="featured">
  <div className="featured-header">
    <span className="featured-subtitle">Top Picks</span>
    <h2>Featured Phones</h2>
    <p>Discover our most popular and premium smartphones.</p>
  </div>

  <div className="phone-grid">
    {phones.map((phone, index) => (
      <div className="phone-card" key={index}>
        <img src={phone.img} alt={phone.name} />
        <h3>{phone.name}</h3>
        <p className="price">{phone.price}</p>
        
      </div>
    ))}
  </div>
</section>

    );
};

export default Featured;