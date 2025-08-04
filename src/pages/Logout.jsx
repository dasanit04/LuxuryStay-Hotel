// src/pages/Logout.jsx
import React, { useEffect } from 'react';
import { signOut } from 'firebase/auth';
import { auth } from '../Firebase';
import { useNavigate } from 'react-router-dom';

function Logout() {
  const navigate = useNavigate();

  useEffect(() => {
    const logoutUser = async () => {
      try {
        await signOut(auth);
        console.log('✅ Logged out successfully');
        navigate('/'); // Redirect to login
      } catch (error) {
        console.error('❌ Logout failed:', error.message);
        alert('Logout failed: ' + error.message);
      }
    };

    logoutUser();
  }, [navigate]);

  return (
    <div className="logout-page" style={{ textAlign: 'center', marginTop: '50px', color: '#fff' }}>
      <h2>Logging you out...</h2>
    </div>
  );
}

export default Logout;
