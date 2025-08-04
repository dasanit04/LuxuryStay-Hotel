import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './signup.css';
import signupImage from '../assets/signup_bg.webp'; // Adjust path if needed
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../Firebase';

const Signup = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      navigate('/home');
    } catch (error) {
      console.error(error.message);
    }
  };

  return (
    <div className="new-signup-container">
      <div className="new-signup-left">
        <img src={signupImage} alt="Signup Visual" />
        <div className="overlay-text">
          <h2>Welcome to LuxuryStay</h2>
          <p>Experience premium hospitality with us.</p>
        </div>
      </div>

      <div className="new-signup-right">
        <div className="signup-box">
          <h2>Create Account</h2>
          <p>Join our luxury experience</p>
          <form onSubmit={handleSignup}>
            <label>Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button type="submit" className="signup-btn"><a href="/"></a>Sign Up</button>
            

            <p className="login-link">
              Already have an account? <a href="/">Login</a>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Signup;
