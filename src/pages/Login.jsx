// src/pages/Login.jsx
import React, { useState } from "react";
import "./Login.css";
import { useNavigate, Link } from "react-router-dom";
import { signInWithEmailAndPassword, signInWithPopup } from "firebase/auth";
import { auth, provider } from "../Firebase";
import { FaEye, FaEyeSlash } from "react-icons/fa"; // <-- Added icons
import loginBg from "../assets/login_bg-1.webp";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [shake, setShake] = useState(false);

  const handleEmailLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );
      console.log("✅ Logged in:", userCredential.user);
      navigate("/home");
    } catch (error) {
      console.error("Login error:", error);
      setShake(true);
      setTimeout(() => setShake(false), 600);

      if (error.code === "auth/user-not-found") {
        setError("User not found. Please sign up first.");
      } else if (error.code === "auth/wrong-password") {
        setError("Incorrect password.");
      } else {
        setError("Login failed. " + error.message);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setLoading(true);
    setError("");
    try {
      await signInWithPopup(auth, provider);
      navigate("/home");
    } catch (error) {
      setError("Google Login Failed: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-left">
        <img src={loginBg} alt="Luxury Hotel" />
        
      </div>

      <div className="login-right">
        <div className={`login-box fade-in ${shake ? "shake" : ""}`}>
          <h2>Welcome Back to LuxuryStay</h2>
          <p>Sign in to your account</p>

          <form onSubmit={handleEmailLogin}>
            {/* Floating label for email */}
            <div className="input-group">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder=" "
              />
              <label>Email</label>
            </div>

            {/* Floating label with toggle password */}
            <div className="input-group password-group">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder=" "
              />
              <label>Password</label>
              <span
                className="toggle-password"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </span>
            </div>

            <div className="remember-forgot">
              <a href="#">Forgot Password?</a>
            </div>

            {error && <p className="error-message">{error}</p>}

            <button
              type="submit"
              className="login-btn email"
              disabled={loading}
            >
              {loading ? "Logging in..." : "Login"}
            </button>

            <p className="or-divider">OR</p>

            <button
              type="button"
              onClick={handleGoogleLogin}
              className="login-btn google"
              disabled={loading}
            >
              <img
                src="https://img.icons8.com/color/16/000000/google-logo.png"
                alt="Google"
              />
              Continue with Google
            </button>

            <p className="signup-link">
              Don’t have an account? <Link to="/signup">Sign up</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;
