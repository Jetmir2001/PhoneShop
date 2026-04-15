 import React from "react";
import "./Accessories.css";

// Array of accessories (data)
const accessoriesData = [
  {
    name: "AirPods Pro",
    price: "$249",
    img: "airpod.jpg",
  },
  {
    name: "iPhone Case",
    price: "$49",
    img: "case.jpg",
  },
  {
    name: "Charger",
    price: "$29",
    img: "charger.jpg",
  },
  {
    name: "Wireless Mouse",
    price: "$39",
    img: "mouse.jpg",
  },
];

const Accessories = () => {
  return (
    <section className="accessories">
      <h2>Accessories</h2>
      <div className="accessories-grid">
        {accessoriesData.map((item, index) => (
          <div className="accessory-card" key={index}>
            <img src={item.img} alt={item.name} />
            <h3>{item.name}</h3>
            <p>{item.price}</p>
           <button>Add to Cart</button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Accessories;
