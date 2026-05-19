import React from "react";
import "./Home.css";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="hero-section">
      <div className="hero-content">
        <h1 className="hero-title">Explore! Shop! Enjoy!</h1>
        <p className="hero-subtitle">
          Discover exclusive products and amazing deals at your fingertips.
          Your one-stop Shopify store for everything you love!
        </p>

        <button
          className="explore-btn"
          // onClick={() => navigate("/")}
        >
          🛍️ Explore Products
        </button>
      </div>
    </div>
  );
};

export default Home;
