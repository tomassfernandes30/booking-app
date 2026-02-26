import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Header.css';

function Header() {
  const navigate = useNavigate();

  return (
    <header className="header">
      <div className="header-top">
        <div className="container header-top-inner">
          <Link to="/" className="logo">
            <span className="logo-icon">🏨</span>
            <span className="logo-text">StayEasy</span>
          </Link>
          <nav className="header-nav">
            <button className="nav-btn" onClick={() => navigate('/search')}>
              Stays
            </button>
            <button className="nav-btn">Flights</button>
            <button className="nav-btn">Car Rentals</button>
            <button className="nav-btn">Attractions</button>
          </nav>
          <div className="header-actions">
            <button className="btn-secondary">Register</button>
            <button className="btn-primary">Sign in</button>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
