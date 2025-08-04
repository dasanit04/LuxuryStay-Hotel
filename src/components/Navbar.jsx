// src/components/Navbar.jsx
import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Navbar.css';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { auth } from '../Firebase';

function Navbar() {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      console.log("Auth state changed. User:", user);
      setIsLoggedIn(!!user);
    });
    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setIsLoggedIn(false);
      navigate('/'); // Redirect to home page
    } catch (error) {
      alert('Logout failed: ' + error.message);
    }
  };

  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <Link to="/">LuxuryStay</Link>
      </div>
      <ul className="navbar-links">
        <li><Link to="/home">Home</Link></li>
        <li><Link to="/about">About Us</Link></li>
        <li><Link to="/contact">Contact</Link></li>
        <li><Link to="/admin">Admin</Link></li>

        {isLoggedIn && (
          <li>
            <div className="logout-icon" onClick={handleLogout} title="Logout">
              <svg xmlns="http://www.w3.org/2000/svg"
                   width="28" height="28" fill="currentColor"
                   viewBox="0 0 24 24">
                <path d="M16 13v-2H7V8l-5 4 5 4v-3h9zM20 3H4c-1.1 
                         0-2 .9-2 2v4h2V5h16v14H4v-4H2v4c0 1.1.9 
                         2 2 2h16c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z"/>
              </svg>
            </div>
          </li>
        )}
      </ul>
    </nav>
  );
}

export default Navbar;
