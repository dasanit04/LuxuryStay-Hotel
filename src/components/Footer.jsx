// src/components/Footer.jsx
import React from 'react';
import './Footer.css';
import emailjs from '@emailjs/browser';
import { useRef, useState } from 'react';

function Footer() {
  const form = useRef();
  const [status, setStatus] = useState("");

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs.sendForm(
      "service_tycwoqo",       // ✅ Replace with your service ID
      "template_qnqkpkh",      // ✅ Replace with your template ID
      form.current,
      '77RQkpM9xRcu0mT42'        // ✅ Replace with your public API key
    )
    .then(() => {
      setStatus("✅ Successfully subscribed!");
      form.current.reset();
    }, (error) => {
      console.error(error.text);
      setStatus("❌ Failed to subscribe. Try again.");
    });
  };

  return (
    <footer className="footer">
      {/* Newsletter Section */}
      <div className="newsletter">
        <h3>Subscribe to Our Newsletter</h3>
        <p>Get the latest updates and offers directly in your inbox.</p>
        <form ref={form} onSubmit={sendEmail} className="newsletter-form">
          <input
            type="email"
            name="user_email"
            placeholder="Enter your email"
            required
          />
          <button type="submit">Subscribe</button>
        </form>
        {status && <p className="newsletter-status">{status}</p>}
      </div>

      {/* Footer Links */}
      <div className="footer-top">
        <div className="footer-column">
          <div className="footer-logo">LuxuryStay</div>
          <p>
            Experience ultimate luxury and comfort at LuxuryStay.
            We provide world-class hospitality to make your stay unforgettable.
          </p>
        </div>

        <div className="footer-column">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/about">About</a></li>
            <li><a href="/rooms">Rooms</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>Contact Us</h4>
          <p>Email: rohananit2004@gmail.com</p>
          <p>Phone: +91 90023 33264</p>
          <p>Address: Khagra Road, Berhampore, India</p>
        </div>

        <div className="footer-column">
          <h4>Follow Us</h4>
          <div className="footer-socials">
            <a href="#"><img src="https://cdn-icons-png.flaticon.com/512/733/733547.png" alt="Facebook" /></a>
            <a href="#"><img src="https://cdn-icons-png.flaticon.com/512/733/733558.png" alt="Instagram" /></a>
            <a href="#"><img src="https://cdn-icons-png.flaticon.com/512/733/733579.png" alt="Twitter" /></a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} LuxuryStay. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
