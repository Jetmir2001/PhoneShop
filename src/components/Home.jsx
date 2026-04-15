 import React from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

const Home = () => {
    const navigate = useNavigate();
  return (
   <section id="home" className="home-section">
  <div className="home-content">
    <span className="hero-badge">Premium Smartphones</span>
    <h1>
      Discover the <br />
      Best Smartphones
    </h1>
    <p>

        



      Latest models, exclusive deals, and unbeatable performance.
      Your next phone starts here.
    </p>
    <button className="shop-btn"
    onClick={() => navigate("/shop")}
    >Shop Now</button>
  </div>
</section>

  );
};

export default Home;
