// src/pages/Contact.jsx
import React, { useState } from 'react';
import './Contact.css';
import { db } from '../Firebase';
import { collection, addDoc, Timestamp } from 'firebase/firestore';

function Contact() {
  const [formData, setFormData] = useState({
    firstName: '', lastName: '', email: '', checkin: '', checkout: '', message: '',
  });
  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setStatus('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addDoc(collection(db, 'contacts'), {
        ...formData,
        timestamp: Timestamp.now(),
      });
      setStatus('✅ Your message has been sent successfully!');
      setFormData({
        firstName: '', lastName: '', email: '', checkin: '', checkout: '', message: '',
      });
    } catch (error) {
      console.error("❌ Error adding contact:", error);
      setStatus('❌ Something went wrong. Please try again.');
    }
  };

  return (
    <div className="contact-page">
      <h2>Contact Us</h2>
      <p className="contact-subtext">
        We'd love to help you! Please fill out the form below.
      </p>

      <div className="contact-content fade-in">
        <form className="contact-form glass-card" onSubmit={handleSubmit} noValidate>
          <div className="name-group">
            <div className="form-field">
              <input
                id="firstName"
                name="firstName"
                type="text"
                value={formData.firstName}
                onChange={handleChange}
                required
                placeholder="First Name"
              />
              <label htmlFor="firstName">First Name</label>
            </div>
            <div className="form-field">
              <input
                id="lastName"
                name="lastName"
                type="text"
                value={formData.lastName}
                onChange={handleChange}
                required
                placeholder="Last Name"
              />
              <label htmlFor="lastName">Last Name</label>
            </div>
          </div>

          <div className="form-field full-width">
            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="Email"
            />
            <label htmlFor="email">Email</label>
          </div>

          <div className="date-group">
            <div className="form-field date-field">
              <input
                id="checkin"
                name="checkin"
                type="date"
                value={formData.checkin}
                onChange={handleChange}
                required
                placeholder=" "
              />
              <label htmlFor="checkin"></label>
            </div>

            <div className="form-field date-field">
              <input
                id="checkout"
                name="checkout"
                type="date"
                value={formData.checkout}
                onChange={handleChange}
                required
                placeholder=" "
              />
              <label htmlFor="checkout"></label>
            </div>
          </div>

          <div className="form-field full-width">
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              placeholder="Message"
            ></textarea>
            <label htmlFor="message">Message</label>
          </div>

          {status && <p className="status-msg">{status}</p>}
          <button type="submit">Send Message</button>
        </form>

        <div className="map-container glass-card">
          <iframe
            title="Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.0191264654594!2d144.95744357619317!3d-37.81515777198486!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad65d43eac4e2db%3A0x776d3e7645b0219f!2sLuxury%20Hotel!5e0!3m2!1sen!2sin!4v1623860517489!5m2!1sen!2sin"
            allowFullScreen
            loading="lazy"
          ></iframe>
        </div>
      </div>
    </div>
  );
}

export default Contact;
