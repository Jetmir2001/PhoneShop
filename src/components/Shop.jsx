 import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import Accessories from "./Accessories";



import Finance from "./Finance";
import CartModal from "./CartModal";

import "./Shop.css";

const phones = [
  {
    id: "iphone15",
    name: "iPhone 15 Pro",
    desc: "Titanium. So strong. So light. So Pro.",
    price: 999,
    img: "ip16.jpg",
  },
  {
    id: "s24",
    name: "Samsung S24 Ultra",
    desc: "Galaxy AI is here.",
    price: 1099,
    img: "25ultra.jpg",
  },
  {
    id: "pixel8",
    name: "Google Pixel 8",
    desc: "The smartest Pixel yet.",
    price: 799,
    img: "ip17.jpg",
  },
];

const Shop = () => {
  const navigate = useNavigate();

  /* ✅ modal state MUST be inside component */
  const [showModal, setShowModal] = useState(false);

  /* ---------- ADD TO CART ---------- */
  const addToCart = (phone) => {
    const newItem = {
      id: Date.now(),
      phoneName: phone.name,
      price: phone.price,
      model: "Base",
      modelPrice: 0,
      accessories: [],
      tradeIn: 0,
      quantity: 1,
    };

    const existing = JSON.parse(localStorage.getItem("cart")) || [];

    localStorage.setItem("cart", JSON.stringify([...existing, newItem]));

    /* open modal */
    setShowModal(true);
  };

  return (
    <div className="shop-page">
      <section className="shop">
        <h1>Shop Our Collection</h1>
        <p className="shop-subtitle">
          Explore the latest smartphones with advanced features and design.
        </p>

        <div className="shop-carousel-container">

          {/* LEFT */}
          <button
            className="carousel-btn left"
            onClick={() =>
              document
                .querySelector(".shop-carousel")
                .scrollBy({ left: -320, behavior: "smooth" })
            }
          >
            &#10094;
          </button>

          {/* CARDS */}
          <div className="shop-carousel">
            {phones.map((phone) => (
              <div className="shop-card" key={phone.id}>
                <div className="shop-image">
                  <img src={phone.img} alt={phone.name} />
                </div>

                <div className="shop-info">
                  <h2>{phone.name}</h2>
                  <p className="desc">{phone.desc}</p>
                  <p className="price">From ${phone.price}</p>

                  <div className="shop-actions">
                    {/* Learn More */}
                    <button
                      className="learn"
                      onClick={() => navigate(`/shop/${phone.id}`)}
                    >
                      Learn More
                    </button>

                    {/* Add to Cart */}
                    <button
                      className="buy"
                      onClick={() => addToCart(phone)}
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* RIGHT */}
          <button
            className="carousel-btn right"
            onClick={() =>
              document
                .querySelector(".shop-carousel")
                .scrollBy({ left: 320, behavior: "smooth" })
            }
          >
            &#10095;
          </button>
        </div>
      </section>

      <Accessories />
      
     
      
      <Finance />

      {/* ✅ MODAL RENDER */}
      <CartModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
      />
    </div>
  );
};

export default Shop;
