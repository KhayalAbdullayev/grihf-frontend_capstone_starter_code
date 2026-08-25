import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is logged in
    const token = localStorage.getItem('authtoken');
    setIsLoggedIn(!!token);
  }, []);

  const handleLogout = () => {
    // Clear localStorage
    localStorage.removeItem('authtoken');
    localStorage.removeItem('email');
    localStorage.removeItem('name');
    
    // Update state
    setIsLoggedIn(false);
    
    // Redirect to home
    navigate('/');
  };

  return (
    <nav style={{
      backgroundColor: '#007bff',
      padding: '15px 20px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      color: 'white'
    }}>
      <div style={{ fontSize: '24px', fontWeight: 'bold' }}>
        <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>
          StayHealthy
        </Link>
      </div>
      
      <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
        <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>
          Home
        </Link>
        <Link to="/appointments" style={{ color: 'white', textDecoration: 'none' }}>
          Appointments
        </Link>
        <Link to="/reviews" style={{ color: 'white', textDecoration: 'none' }}>
          Reviews
        </Link>
        
        {isLoggedIn ? (
          <>
            <Link to="/profile" style={{ color: 'white', textDecoration: 'none' }}>
              Profile
            </Link>
            <button 
              onClick={handleLogout}
              style={{
                backgroundColor: '#dc3545',
                color: 'white',
                border: 'none',
                padding: '8px 16px',
                borderRadius: '5px',
                cursor: 'pointer'
              }}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/signup" style={{ color: 'white', textDecoration: 'none' }}>
              Sign Up
            </Link>
            <Link to="/login" style={{ color: 'white', textDecoration: 'none' }}>
              Login
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
