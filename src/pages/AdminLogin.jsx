// src/pages/AdminLogin.jsx
import React, { useState } from "react";
import "./AdminLogin.css";
import { useNavigate } from "react-router-dom";
import bgGif from "../assets/gif_1.webp"; // Your hotel gif/webp background

function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    const adminEmail = "admin@gmail.com";
    const adminPassword = "admin123";

    if (email === adminEmail && password === adminPassword) {
      localStorage.setItem("isAdmin", "true");
      navigate("/admin");
    } else {
      alert("❌ Invalid credentials!");
    }
  };

  return (
    <div
      className="admin-login-page"
      style={{
        backgroundImage: `url(${bgGif})`,
      }}
    >
      <div className="admin-login-wrapper glass-card">
        <h2>Admin Login</h2>
        <form onSubmit={handleLogin} className="admin-login-form">
          <input
            type="email"
            placeholder="Admin Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Admin Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit">Login</button>
        </form>
      </div>
    </div>
  );
}

export default AdminLogin;
