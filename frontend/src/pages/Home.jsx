import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SearchBar from '../components/SearchBar';
import HotelCard from '../components/HotelCard';
import './Home.css';

const DESTINATIONS = [
  { city: 'Paris', country: 'France', emoji: '🗼', image: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=400&q=80' },
  { city: 'Bali', country: 'Indonesia', emoji: '🌴', image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=400&q=80' },
  { city: 'Tokyo', country: 'Japan', emoji: '🗾', image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=400&q=80' },
  { city: 'Santorini', country: 'Greece', emoji: '🏛️', image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=400&q=80' },
  { city: 'New York', country: 'USA', emoji: '🗽', image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=400&q=80' },
  { city: 'Barcelona', country: 'Spain', emoji: '🌞', image: 'https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=400&q=80' },
];

function Home() {
  const navigate = useNavigate();
  const [featuredHotels, setFeaturedHotels] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/hotels')
      .then(r => r.json())
      .then(data => {
        setFeaturedHotels(data.hotels.slice(0, 3));
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const handleDestinationClick = (city) => {
    const today = new Date().toISOString().split('T')[0];
    const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];
    const params = new URLSearchParams({ destination: city, checkIn: today, checkOut: tomorrow, guests: 2 });
    navigate(`/search?${params.toString()}`);
  };

  return (
    <div className="home">
      {/* Hero */}
      <section className="hero">
        <div className="hero-overlay" />
        <div className="container hero-content">
          <h1 className="hero-title">Find your next perfect stay</h1>
          <p className="hero-subtitle">
            Discover over 1 million hotels, resorts, apartments and more
          </p>
          <SearchBar />
        </div>
      </section>

      {/* Popular Destinations */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">Popular destinations</h2>
          <p className="section-subtitle">Trending destinations for your next getaway</p>
          <div className="destinations-grid">
            {DESTINATIONS.map(dest => (
              <div
                key={dest.city}
                className="destination-card"
                onClick={() => handleDestinationClick(dest.city)}
              >
                <img src={dest.image} alt={dest.city} className="destination-image" loading="lazy" />
                <div className="destination-overlay">
                  <span className="destination-emoji">{dest.emoji}</span>
                  <div>
                    <div className="destination-city">{dest.city}</div>
                    <div className="destination-country">{dest.country}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Hotels */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">Top-rated stays</h2>
          <p className="section-subtitle">Hand-picked hotels loved by our guests</p>
          {loading ? (
            <div className="spinner" />
          ) : (
            <div className="featured-hotels">
              {featuredHotels.map(hotel => (
                <HotelCard key={hotel.id} hotel={hotel} />
              ))}
            </div>
          )}
          <div className="see-all-wrap">
            <button className="see-all-btn" onClick={() => navigate('/search')}>
              See all hotels →
            </button>
          </div>
        </div>
      </section>

      {/* Promo Banner */}
      <section className="promo-banner">
        <div className="container promo-inner">
          <div className="promo-text">
            <h2>Get rewarded for every stay</h2>
            <p>Join our Genius loyalty program and enjoy exclusive discounts, perks, and free room upgrades.</p>
            <button className="promo-btn">Sign up, it's free</button>
          </div>
          <div className="promo-illustration">🎁</div>
        </div>
      </section>

      {/* Property Types */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">Browse by property type</h2>
          <div className="property-types">
            {[
              { type: 'Hotels', icon: '🏨', count: '1.2M+' },
              { type: 'Resorts', icon: '🌴', count: '180K+' },
              { type: 'Villas', icon: '🏡', count: '250K+' },
              { type: 'Cabins', icon: '🛖', count: '90K+' },
            ].map(p => (
              <div key={p.type} className="property-type-card" onClick={() => navigate('/search')}>
                <div className="property-icon">{p.icon}</div>
                <div className="property-name">{p.type}</div>
                <div className="property-count">{p.count} properties</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
