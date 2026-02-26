import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './BookingConfirmation.css';

function BookingConfirmation() {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state?.booking) {
    return (
      <div className="confirmation-page">
        <div className="container confirmation-empty">
          <p>No booking found.</p>
          <button className="back-home-btn" onClick={() => navigate('/')}>Back to Home</button>
        </div>
      </div>
    );
  }

  const { booking, hotel } = state;

  return (
    <div className="confirmation-page">
      <div className="container">
        <div className="confirmation-card">
          <div className="confirmation-header">
            <div className="success-icon">✓</div>
            <h1>Booking Confirmed!</h1>
            <p>Your reservation has been successfully placed.</p>
            <div className="booking-id">Booking ID: <strong>{booking.id}</strong></div>
          </div>

          <div className="confirmation-body">
            <div className="confirmation-hotel">
              <img
                src={hotel.image}
                alt={hotel.name}
                className="confirmation-hotel-img"
              />
              <div>
                <h2 className="confirmation-hotel-name">{hotel.name}</h2>
                <div className="confirmation-location">📍 {hotel.address}</div>
                <div className="confirmation-category">{hotel.category}</div>
              </div>
            </div>

            <div className="confirmation-details">
              <div className="detail-row">
                <div className="detail-item">
                  <div className="detail-label">Check-in</div>
                  <div className="detail-value">
                    {new Date(booking.checkIn).toLocaleDateString('en-US', {
                      weekday: 'short', month: 'long', day: 'numeric', year: 'numeric'
                    })}
                  </div>
                </div>
                <div className="detail-arrow">→</div>
                <div className="detail-item">
                  <div className="detail-label">Check-out</div>
                  <div className="detail-value">
                    {new Date(booking.checkOut).toLocaleDateString('en-US', {
                      weekday: 'short', month: 'long', day: 'numeric', year: 'numeric'
                    })}
                  </div>
                </div>
              </div>

              <div className="detail-grid">
                <div className="detail-item">
                  <div className="detail-label">Duration</div>
                  <div className="detail-value">{booking.nights} night{booking.nights !== 1 ? 's' : ''}</div>
                </div>
                <div className="detail-item">
                  <div className="detail-label">Room type</div>
                  <div className="detail-value">{booking.roomType}</div>
                </div>
                <div className="detail-item">
                  <div className="detail-label">Guests</div>
                  <div className="detail-value">{booking.guests} guest{booking.guests !== 1 ? 's' : ''}</div>
                </div>
                <div className="detail-item">
                  <div className="detail-label">Guest name</div>
                  <div className="detail-value">{booking.guestName}</div>
                </div>
                <div className="detail-item">
                  <div className="detail-label">Email</div>
                  <div className="detail-value">{booking.guestEmail}</div>
                </div>
              </div>
            </div>

            <div className="confirmation-price">
              <div className="price-breakdown">
                <div className="price-line">
                  <span>${booking.pricePerNight} × {booking.nights} night{booking.nights !== 1 ? 's' : ''}</span>
                  <span>${booking.totalPrice}</span>
                </div>
                <div className="price-line">
                  <span>Taxes & fees</span>
                  <span>Included</span>
                </div>
                <div className="price-line price-total">
                  <span>Total</span>
                  <span>${booking.totalPrice}</span>
                </div>
              </div>
            </div>

            <div className="confirmation-info">
              <div className="info-item">
                <span className="info-icon">📧</span>
                <p>A confirmation has been sent to <strong>{booking.guestEmail}</strong></p>
              </div>
              <div className="info-item">
                <span className="info-icon">🔑</span>
                <p>Check-in is from 3:00 PM. Please bring a valid ID and your booking confirmation.</p>
              </div>
              <div className="info-item">
                <span className="info-icon">📞</span>
                <p>If you need to modify or cancel your booking, contact us at least 24 hours before check-in.</p>
              </div>
            </div>
          </div>

          <div className="confirmation-actions">
            <button className="back-home-btn" onClick={() => navigate('/')}>
              Back to Home
            </button>
            <button className="search-more-btn" onClick={() => navigate('/search')}>
              Explore More Hotels
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BookingConfirmation;
