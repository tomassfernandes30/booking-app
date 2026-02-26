import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './SearchBar.css';

function SearchBar({ initialValues = {} }) {
  const navigate = useNavigate();
  const today = new Date().toISOString().split('T')[0];
  const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];

  const [destination, setDestination] = useState(initialValues.destination || '');
  const [checkIn, setCheckIn] = useState(initialValues.checkIn || today);
  const [checkOut, setCheckOut] = useState(initialValues.checkOut || tomorrow);
  const [guests, setGuests] = useState(initialValues.guests || 2);

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams({ destination, checkIn, checkOut, guests });
    navigate(`/search?${params.toString()}`);
  };

  return (
    <form className="search-bar" onSubmit={handleSearch}>
      <div className="search-field">
        <span className="search-icon">🏙️</span>
        <input
          type="text"
          placeholder="Where are you going?"
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
          className="search-input"
        />
      </div>
      <div className="search-divider" />
      <div className="search-field">
        <span className="search-icon">📅</span>
        <div className="date-inputs">
          <input
            type="date"
            value={checkIn}
            min={today}
            onChange={(e) => setCheckIn(e.target.value)}
            className="date-input"
          />
          <span className="date-arrow">→</span>
          <input
            type="date"
            value={checkOut}
            min={checkIn || today}
            onChange={(e) => setCheckOut(e.target.value)}
            className="date-input"
          />
        </div>
      </div>
      <div className="search-divider" />
      <div className="search-field">
        <span className="search-icon">👥</span>
        <select
          value={guests}
          onChange={(e) => setGuests(e.target.value)}
          className="guests-select"
        >
          {[1, 2, 3, 4, 5, 6].map(n => (
            <option key={n} value={n}>{n} guest{n > 1 ? 's' : ''}</option>
          ))}
        </select>
      </div>
      <button type="submit" className="search-btn">Search</button>
    </form>
  );
}

export default SearchBar;
