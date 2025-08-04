import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { db } from "../Firebase";
import { collection, addDoc } from "firebase/firestore";
import "./Booking.css";

import img1 from "../assets/book_1.webp.jpg";
import img2 from "../assets/book_2.webp.jpg";
import img3 from "../assets/book_3.webp.jpg";
import img4 from "../assets/book_4.webp.jpg";
import img5 from "../assets/book_5.webp.jpg";

const galleryImages = [img1, img2, img3, img4, img5];

function Booking() {
  const location = useLocation();
  const navigate = useNavigate();
  const roomType = location.state?.roomType || "";

  const [currentImage, setCurrentImage] = useState(0);
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    pincode: "",
    checkIn: "",
    checkOut: "",
    guests: 1,
    message: "",
  });

  // Auto-scroll images every 3s
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % galleryImages.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const nextStep = () => setStep((s) => Math.min(s + 1, 3));
  const prevStep = () => setStep((s) => Math.max(s - 1, 1));

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addDoc(collection(db, "bookings"), { ...formData, roomType });
      alert("Booking submitted successfully!");
      navigate("/home");
    } catch (err) {
      alert("Failed to submit booking: " + err.message);
    }
  };

  const renderProgress = () => (
    <div className="progress-bar">
      {["Details", "Stay", "Confirm"].map((label, index) => {
        const stepNum = index + 1;
        return (
          <div className="progress-step" key={stepNum}>
            <div className={`circle ${step >= stepNum ? "active" : ""}`}>{stepNum}</div>
            <span>{label}</span>
          </div>
        );
      })}
      <div className="progress-fill" style={{ width: `${((step - 1) / 2) * 100}%` }} />
    </div>
  );

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <>
            <h2>Book Your Stay</h2>
            <p className="selected-room">Room Type: {roomType}</p>
            <div className="form-row">
              <div className="form-group">
                <label>First Name</label>
                <input name="firstName" value={formData.firstName} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>Last Name</label>
                <input name="lastName" value={formData.lastName} onChange={handleChange} required />
              </div>
            </div>
            <div className="form-group">
              <label>Email</label>
              <input type="email" name="email" value={formData.email} onChange={handleChange} required />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Phone</label>
                <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>Pincode</label>
                <input name="pincode" value={formData.pincode} onChange={handleChange} required />
              </div>
            </div>
            <div className="button-row">
              <button type="button" className="submit-btn" onClick={nextStep}>Next</button>
            </div>
          </>
        );
      case 2:
        return (
          <>
            <h2>Book Your Stay</h2>
            <p className="selected-room">Room Type: {roomType}</p>
            <div className="form-row three">
              <div className="form-group">
                <label>Check-in</label>
                <input type="date" name="checkIn" value={formData.checkIn} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>Check-out</label>
                <input type="date" name="checkOut" value={formData.checkOut} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>No. of Guests</label>
                <input type="number" min="1" name="guests" value={formData.guests} onChange={handleChange} required />
              </div>
            </div>
            <div className="form-group">
              <label>Message (Optional)</label>
              <textarea
                name="message"
                placeholder="Any special requests or notes"
                value={formData.message}
                onChange={handleChange}
              />
            </div>
            <div className="button-row">
              <button type="button" className="submit-btn" onClick={prevStep}>Back</button>
              <button type="button" className="submit-btn" onClick={nextStep}>Next</button>
            </div>
          </>
        );
      case 3:
        return (
          <>
            <h2>Book Your Stay</h2>
            <p className="selected-room">Room Type: {roomType}</p>
            <div className="confirm-details">
              <h3>Confirm Your Details</h3>
              <ul>
                <li><strong>Name:</strong> {formData.firstName} {formData.lastName}</li>
                <li><strong>Email:</strong> {formData.email}</li>
                <li><strong>Phone:</strong> {formData.phone}</li>
                <li><strong>Room:</strong> {roomType}</li>
                <li><strong>Dates:</strong> {formData.checkIn} to {formData.checkOut}</li>
                <li><strong>Guests:</strong> {formData.guests}</li>
              </ul>
            </div>
            <div className="button-row">
              <button type="button" className="submit-btn" onClick={prevStep}>Back</button>
              <button type="submit" className="submit-btn">Confirm Booking</button>
            </div>
          </>
        );
      default:
        return null;
    }
  };

  return (
    <div className="booking-section">
      <div className="booking-card">
        {renderProgress()}
        <div className="booking-content">
          <div className="booking-form-wrapper">
            <form className="booking-form" onSubmit={handleSubmit}>
              {renderStep()}
            </form>
          </div>
          <div className="booking-visual">
            <img src={galleryImages[currentImage]} alt={`Slide ${currentImage + 1}`} />
            <div className="visual-overlay">
              <p>Free WiFi • Pool • Breakfast Included • 24/7 Support</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Booking;
