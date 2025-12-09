import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <div className="home-container">

      {/* HERO SECTION */}
      <div className="home-hero">
        <h1>Welcome to  Beagle's Store 🍽️</h1>
        <p>Serving you fresh, delicious, and wholesome food every day. From farm to fork, we bring taste, quality, and happiness to your table</p>

        <Link to="/veg">
          <button className="home-btn">Explore Menu</button>
        </Link>
      </div>

      {/* CATEGORY CARDS */}
      <div className="home-sections">

        <Link to="/veg" className="home-card">
          <img src="/veg-items.jpg" alt="Veg Food" />
          <h2>Veg Items</h2>
        </Link>

        <Link to="/nonveg" className="home-card">
          <img src="/nonveg-items.webp" alt="Non Veg" />
          <h2>Non-Veg Items</h2>
        </Link>

        <Link to="/milkproducts" className="home-card">
          <img src="/milkproducts.jpg" alt="Milk" />
          <h2>Milk Products</h2>
        </Link>

        <Link to="/snacks" className="home-card">
          <img src="/snacks.jpg" alt="Snacks" />
          <h2>Snacks</h2>
        </Link>

        <Link to="/drinks" className="home-card">
          <img src="/soft-drinks.webp" alt="Drinks" />
          <h2>Soft Drinks</h2>
        </Link>

      </div>
    </div>
  );
}

export default Home;