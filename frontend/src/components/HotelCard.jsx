import React from 'react';
import { useNavigate } from 'react-router-dom';
import './HotelCard.css';

function StarRating({ rating }) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  return (
    <span className="stars">
      {'★'.repeat(full)}{half ? '½' : ''}{'☆'.repeat(5 - full - (half ? 1 : 0))}
    </span>
  );
}

function RatingBadge({ rating }) {
  const color = rating >= 4.5 ? '#003580' : rating >= 4 ? '#00669a' : '#00a699';
  const label = rating >= 4.7 ? 'Exceptional' : rating >= 4.3 ? 'Superb' : rating >= 4 ? 'Fabulous' : 'Very Good';
  return (
    <div className="rating-badge" style={{ background: color }}>
      {rating.toFixed(1)}
      <span className="rating-label">{label}</span>
    </div>
  );
}

function HotelCard({ hotel, searchParams }) {
  const navigate = useNavigate();

  const handleClick = () => {
    const params = searchParams ? `?${searchParams}` : '';
    navigate(`/hotel/${hotel.id}${params}`);
  };

  return (
    <div className="hotel-card" onClick={handleClick}>
      <div className="hotel-card-image-wrap">
        <img
          src={hotel.image}
          alt={hotel.name}
          className="hotel-card-image"
          loading="lazy"
        />
        <span className="hotel-category-tag">{hotel.category}</span>
      </div>
      <div className="hotel-card-body">
        <div className="hotel-card-main">
          <div>
            <h3 className="hotel-name">{hotel.name}</h3>
            <div className="hotel-location">
              <span className="location-pin">📍</span>
              {hotel.city}, {hotel.country}
            </div>
            <div className="hotel-stars-row">
              <StarRating rating={hotel.rating} />
            </div>
            <div className="hotel-amenities">
              {hotel.amenities.slice(0, 3).map(a => (
                <span key={a} className="amenity-tag">{a}</span>
              ))}
              {hotel.amenities.length > 3 && (
                <span className="amenity-tag amenity-more">+{hotel.amenities.length - 3} more</span>
              )}
            </div>
          </div>
          <div className="hotel-card-right">
            <div className="rating-section">
              <RatingBadge rating={hotel.rating} />
              <div className="review-count">{hotel.reviewCount.toLocaleString()} reviews</div>
            </div>
            <div className="price-section">
              <div className="price-label">From</div>
              <div className="price">
                <span className="currency">$</span>
                <span className="amount">{hotel.price}</span>
              </div>
              <div className="price-note">per night</div>
              <button className="see-availability-btn">
                See availability
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HotelCard;
