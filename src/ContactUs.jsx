// Contact.jsx
import React from "react";
import "./ContactUs.css";

function ContactUs() {
  return (
    <div className="contact-wrapper">
      <div className="contact-card">
        <header className="contact-header">
          <h1 style={{
          textAlign: "center",
          marginTop: "20px",
          marginBottom: "20px",
          fontWeight: "600"}}>👋 Hello there!</h1>
          <p>Got a question or feedback? We’d love to hear from you! Reach out and we’ll get back to you ASAP.</p>
        </header>

        <div className="contact-info-grid">
          <div className="contact-section">
            <span className="contact-icon">📞</span>
            <div>
              <h3>Call Us</h3>
              <p>+91 98765 43210</p>
            </div>
          </div>

          <div className="contact-section">
            <span className="contact-icon">📧</span>
            <div>
              <h3>Email</h3>
              <p>support@foodstore.com</p>
            </div>
          </div>

          <div className="contact-section">
            <span className="contact-icon">📍</span>
            <div>
              <h3>Visit Us</h3>
              <p>Food Store, Main Road, Hyderabad, Telangana</p>
            </div>
          </div>

          <div className="contact-section">
            <span className="contact-icon">⏰</span>
            <div>
              <h3>Working Hours</h3>
              <p>Mon – Sat: 9 AM – 9 PM<br />Sun: 10 AM – 6 PM</p>
            </div>
          </div>
        </div>
{/* 
        <form className="contact-form">
          <h2>Send us a message</h2>
          <p>We promise to read every message and respond with care 💌</p>

          <div className="form-group">
            <input type="text" placeholder="Your Name" required />
          </div>

          <div className="form-group">
            <input type="email" placeholder="Your Email" required />
          </div>

          <div className="form-group">
            <textarea placeholder="Your Message" rows="5" required></textarea>
          </div>

          <button type="submit" className="submit-btn">
            🚀 Send Message
          </button>
        </form> */}
      </div>
    </div>
  );
}

export default ContactUs;
