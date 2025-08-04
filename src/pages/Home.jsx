// src/pages/Home.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from "react-router-dom";
import './Home.css';

// Swiper imports
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

import hero1 from '../assets/hero_1.webp';
import hero6 from '../assets/hero_6.webp';
import hero3 from '../assets/hero_3.webp';
import hero4 from '../assets/hero_4.webp';
import hero5 from '../assets/hero_5.webp';

const heroImages = [hero1, hero6, hero3, hero4, hero5];

function Home() {
  const [currentImage, setCurrentImage] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      {/* ===== Hero Section ===== */}
      <section
        className="hero"
        style={{ backgroundImage: `url(${heroImages[currentImage]})` }}
      >
        <div className="hero-overlay">
          <div className="hero-content">
            <h1>Welcome to <span>LuxuryStay</span></h1>
            <p>Experience luxury, comfort, and unforgettable memories.</p>
            <button
              className="hero-btn"
              onClick={() => {
                document.getElementById("rooms")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Book Now
            </button>
          </div>
        </div>
      </section>

      {/* ===== Rooms Section ===== */}
      <section id="rooms" className="rooms-section">
        <h2>Rooms & Tariffs</h2>
        <div className="room-cards">
          <div className="room-card">
            <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80" alt="Deluxe Room" />
            <h3>Deluxe Room</h3>
            <p>Spacious room with city view, king bed, and free Wi-Fi.</p>
            <p className="price">₹5,999 / night</p>
            <button
              onClick={() => navigate("/booking", { state: { roomType: "Deluxe Room" } })}
            >
              Book This Room
            </button>
          </div>
          <div className="room-card">
            <img src="https://images.unsplash.com/photo-1613977257363-707ba9348227" alt="Suite Room" />
            <h3>Suite Room</h3>
            <p>Luxury suite with living area, private balcony, and premium service.</p>
            <p className="price">₹9,999 / night</p>
            <button
              onClick={() => navigate("/booking", { state: { roomType: "Suite Room" } })}
            >
              Book This Room
            </button>
          </div>
          <div className="room-card">
            <img src="https://images.unsplash.com/photo-1562008088-fe677557802e" alt="Family Room" />
            <h3>Family Room</h3>
            <p>Perfect for families, two queen beds and extra amenities.</p>
            <p className="price">₹7,499 / night</p>
            <button
              onClick={() => navigate("/booking", { state: { roomType: "Family Room" } })}
            >
              Book This Room
            </button>
          </div>
        </div>
      </section>

      {/* ===== Services Section (Swiper Carousel) ===== */}
      <section className="services-section">
        <h2>Our Services</h2>
        <div className="services-carousel-wrapper">
          <Swiper
            modules={[Autoplay, Pagination, Navigation]}
            spaceBetween={20}
            slidesPerView={3}
            navigation={{
              nextEl: '.service-next',
              prevEl: '.service-prev',
            }}
            autoplay={{ delay: 3000, disableOnInteraction: false }}
            loop={true}
            pagination={{ clickable: true }}
            breakpoints={{
              0: { slidesPerView: 1 },
              600: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="services-swiper"
          >
            {[
              {
                img: "https://cdn-icons-png.flaticon.com/128/5731/5731912.png",
                title: "Spa & Wellness",
                desc: "Relax in our luxury spa with expert treatments and serene ambience."
              },
              {
                img: "https://cdn-icons-png.flaticon.com/128/10726/10726948.png",
                title: "24/7 Room Service",
                desc: "Enjoy delicious meals and beverages at your convenience anytime."
              },
              {
                img: "https://cdn-icons-png.flaticon.com/128/3287/3287922.png",
                title: "Free High-Speed Wi-Fi",
                desc: "Stay connected with seamless internet access throughout your stay."
              },
              {
                img: "https://cdn-icons-png.flaticon.com/128/17251/17251691.png",
                title: "Daily Housekeeping",
                desc: "Spotless rooms with daily cleaning and hygiene maintenance."
              },
              {
                img: "https://cdn-icons-png.flaticon.com/128/1909/1909602.png",
                title: "Concierge Service",
                desc: "Personalized guidance and assistance during your stay."
              },
              {
                img: "https://cdn-icons-png.flaticon.com/128/308/308556.png",
                title: "Luxury Dining",
                desc: "Indulge in gourmet cuisines crafted by top chefs."
              },
            ].map((service, index) => (
              <SwiperSlide key={index}>
                <div className="service-card">
                  <img src={service.img} alt={service.title} />
                  <h3>{service.title}</h3>
                  <p>{service.desc}</p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
          <button className="scroll-btn service-prev">‹</button>
          <button className="scroll-btn service-next">›</button>
        </div>
      </section>

      {/* ===== Gallery Section ===== */}
      <section className="gallery-section">
        <h2>Our Gallery</h2>
        <div className="gallery-marquee">
          <div className="gallery-track">
            {[
              "https://images.unsplash.com/photo-1613618912478-8e320bec495a",
              "https://images.unsplash.com/photo-1699086062891-d489d4509330",
              "https://images.unsplash.com/photo-1684248529600-4f0400e1eb22",
              "https://plus.unsplash.com/premium_photo-1670984940360-434bd0d239e8",
              "https://images.unsplash.com/photo-1594063834707-57413e4221f4",
              "https://plus.unsplash.com/premium_photo-1673586942397-ade0533bf729",
              "https://images.unsplash.com/photo-1534438327276-14e5300c3a48"
            ].map((src, index) => (
              <img key={index} src={src} alt={`Hotel ${index}`} />
            ))}
          </div>
        </div>
      </section>

      {/* ===== Reviews Section (Swiper Slider) ===== */}
      <section className="reviews-section">
        <h2>What Our Guests Say</h2>
        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={30}
          slidesPerView={1}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          breakpoints={{
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="reviews-swiper"
        >
          <SwiperSlide>
            <div className="review-card">
              <p>
                "An unforgettable stay! The staff was incredibly warm and helpful. The room was spotless and luxurious!"
              </p>
              <h4>— Priya Sharma</h4>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="review-card">
              <p>
                "The food, the spa, the pool... everything was top-notch. Felt pampered throughout our weekend."
              </p>
              <h4>— Rohit Verma</h4>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="review-card">
              <p>
                "Best vacation ever! Booking was easy, the service was exceptional. Highly recommended."
              </p>
              <h4>— Ayesha Khan</h4>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="review-card">
              <p>
                "LuxuryStay is a perfect getaway – world-class service and an amazing vibe!"
              </p>
              <h4>— Karan Mehta</h4>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="review-card">
              <p>
                "Every detail was perfect. Will definitely come back next year!"
              </p>
              <h4>— Sneha Iyer</h4>
            </div>
          </SwiperSlide>
        </Swiper>
      </section>

      {/* ===== Booking Highlights Section ===== */}
      <section className="booking-highlights">
        <h2>Why Book With Us?</h2>
        <div className="highlight-cards">
          <div className="highlight-card">
            <img src="https://cdn-icons-png.flaticon.com/128/8552/8552434.png" alt="Best Price Guarantee" />
            <h4>Best Price Guarantee</h4>
          </div>
          <div className="highlight-card">
            <img src="https://cdn-icons-png.flaticon.com/128/12571/12571953.png" alt="Flexible Cancellation" />
            <h4>Flexible Cancellation</h4>
          </div>
          <div className="highlight-card">
            <img src="https://cdn-icons-png.flaticon.com/128/4230/4230869.png" alt="24/7 Customer Support" />
            <h4>24/7 Customer Support</h4>
          </div>
          <div className="highlight-card">
            <img src="https://cdn-icons-png.flaticon.com/128/6568/6568487.png" alt="Early Check-in" />
            <h4>Early Check-in</h4>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
