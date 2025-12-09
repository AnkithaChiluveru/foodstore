// About.jsx
import React from "react";
import "./About.css";

function About() {
  return (
    <div className="about-wrapper">
      <div className="about-card">
        <h1 className="about-title">About Our Store</h1>
        <p className="about-text">
          Welcome to our Food Store — your trusted destination for Veg, Non-Veg,
          Milk Products, Snacks, and Soft Drinks. We take pride in providing
          delicious food items with top-notch quality.
        </p>

        <h2 className="section-title">Our Mission</h2>
        <p className="about-text">
          Our mission is to deliver hygienic, affordable, and high-quality food
          products. We ensure freshness and taste in every bite.
        </p>

        <h2 className="section-title">What We Offer</h2>
        <ul className="about-list">
          <li>Fresh veg dishes</li>
          <li>Authentic non-veg meals</li>
          <li>Milk-based products like curd, ghee, paneer & sweets</li>
          <li>Snacks & packaged food items</li>
          <li>Soft drinks & refreshing beverages</li>
        </ul>

        <h2 className="section-title">Why Choose Us?</h2>
        <ul className="about-list">
          <li>Best quality ingredients</li>
          <li>Affordable pricing</li>
          <li>Fast & friendly customer service</li>
          <li>100% customer satisfaction</li>
        </ul>

        <h2 className="section-title">Contact Us</h2>
        <p className="about-text">📧 Email: support@foodstore.com</p>
        <p className="about-text">📞 Phone: +91 98765 43210</p>
      </div>
    </div>
  );
}

export default About;
