 import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./PhoneDetails.css";

const phonesData = {
  iphone15: {
    name: "iPhone 15 Pro",
    price: 999, // store as number for calculation
    img: "/ip16.jpg",
    desc: "Titanium. So strong. So light. So Pro.",
    specs: ["A17 Pro chip", "48MP Camera", "Titanium Body", "All-day battery life"],
  },
  s24: {
    name: "Samsung S24 Ultra",
    price: 1099,
    img: "/25ultra.jpg",
    desc: "Galaxy AI is here.",
    specs: ["200MP Camera", "Snapdragon 8 Gen 3", "S-Pen Included", "5000mAh Battery"],
  },
  pixel8: {
    name: "Google Pixel 8",
    price: 799,
    img: "/ip17.jpg",
    desc: "The smartest Pixel yet.",
    specs: ["Google Tensor G3", "AI Camera Tools", "Pure Android", "All-day battery"],
  },
};

const PhoneDetails = () => {
  const { phoneId } = useParams();
  const navigate = useNavigate();
  const phone = phonesData[phoneId] || phonesData["iphone15"];

  // Track selected model
  const [selectedModel, setSelectedModel] = useState("128GB");

  if (!phone) return <p>Phone not found.</p>;

  const handleBuy = () => {
    // Pass phone info and selected model to checkout via state
    navigate("/checkout", { state: { phoneName: phone.name, price: phone.price, model: selectedModel } });
  };

  return (
    <div className="phone-page">
      {/* HERO */}
      <section className="phone-hero">
        <h1>{phone.name}</h1>
        <p className="tagline">{phone.desc}</p>
        <span className="price">From ${phone.price}</span>
        <img src={phone.img} alt={phone.name} className="hero-image" />
      </section>

      {/* FEATURES */}
      <section className="features">
        {phone.specs.map((spec, index) => (
          <div className="feature" key={index}>
            <h2>{spec}</h2>
            <p>
              {spec === "A17 Pro chip"
                ? "The most powerful chip ever in a smartphone."
                : spec === "Titanium Body" || spec === "Titanium design"
                ? "Incredibly strong. Incredibly light."
                : spec.includes("Camera")
                ? "Next-level photography experience."
                : ""}
            </p>
          </div>
        ))}
      </section>

   

      {/* MODEL SELECTION */}
      <section className="model-select">
        <h2>Choose your model</h2>
        <div className="options">
          {["128GB", "256GB", "512GB", "1TB"].map((model) => (
            <button
              key={model}
              className={selectedModel === model ? "active" : ""}
              onClick={() => setSelectedModel(model)}
            >
              {model}
            </button>
          ))}
        </div>
      </section>

  

      {/* BUY */}
      <section className="buy-section">
        <h2>Ready when you are.</h2>
        <button className="buy-btn" onClick={handleBuy}>
          Buy
        </button>
      </section>
    </div>
  );
};

export default PhoneDetails;
