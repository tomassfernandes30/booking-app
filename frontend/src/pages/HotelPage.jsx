import React, { useEffect, useState } from 'react';
import { useParams, useSearchParams, useNavigate } from 'react-router-dom';
import './HotelPage.css';

function HotelPage() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const [hotel, setHotel] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(0);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [bookingForm, setBookingForm] = useState({
    guestName: '',
    guestEmail: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const checkIn = searchParams.get('checkIn') || new Date().toISOString().split('T')[0];
  const checkOut = searchParams.get('checkOut') || new Date(Date.now() + 86400000).toISOString().split('T')[0];
  const guests = searchParams.get('guests') || '2';

  const nights = Math.ceil((new Date(checkOut) - new Date(checkIn)) / 86400000) || 1;

  useEffect(() => {
    fetch(`/api/hotels/${id}`)
      .then(r => r.json())
      .then(data => {
        setHotel(data);
        setSelectedRoom(data.rooms[0]);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  const handleBook = async (e) => {
    e.preventDefault();
    if (!selectedRoom) return;
    setSubmitting(true);
    setError('');

    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          hotelId: hotel.id,
          roomType: selectedRoom.type,
          checkIn,
          checkOut,
          guests: parseInt(guests),
          guestName: bookingForm.guestName,
          guestEmail: bookingForm.guestEmail,
        }),
      });

      if (!res.ok) throw new Error('Booking failed');
      const booking = await res.json();
      navigate('/confirmation', { state: { booking, hotel } });
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div className="spinner" style={{ marginTop: 80 }} />;
  if (!hotel) return <div className="container" style={{ padding: '60px 0', textAlign: 'center' }}>Hotel not found.</div>;

  return (
    <div className="hotel-page">
      <div className="container">
        {/* Breadcrumb */}
        <div className="breadcrumb">
          <span onClick={() => navigate('/')}>Home</span>
          <span> › </span>
          <span onClick={() => navigate(-1)}>{hotel.city}</span>
          <span> › </span>
          <span>{hotel.name}</span>
        </div>

        {/* Hotel Header */}
        <div className="hotel-header">
          <div>
            <div className="hotel-category">{hotel.category}</div>
            <h1 className="hotel-page-name">{hotel.name}</h1>
            <div className="hotel-page-location">
              <span>📍</span> {hotel.address}
            </div>
          </div>
          <div className="hotel-header-rating">
            <div className="big-rating">{hotel.rating.toFixed(1)}</div>
            <div>
              <div className="rating-word">
                {hotel.rating >= 4.7 ? 'Exceptional' : hotel.rating >= 4.3 ? 'Superb' : 'Fabulous'}
              </div>
              <div className="rating-reviews">{hotel.reviewCount.toLocaleString()} reviews</div>
            </div>
          </div>
        </div>

        {/* Gallery */}
        <div className="gallery">
          <div className="gallery-main">
            <img src={hotel.images[activeImage]} alt={hotel.name} className="gallery-main-img" />
          </div>
          <div className="gallery-thumbs">
            {hotel.images.map((img, i) => (
              <img
                key={i}
                src={img}
                alt={`${hotel.name} ${i + 1}`}
                className={`gallery-thumb ${i === activeImage ? 'active' : ''}`}
                onClick={() => setActiveImage(i)}
              />
            ))}
          </div>
        </div>

        <div className="hotel-body">
          {/* Left column */}
          <div className="hotel-details">
            {/* Amenities */}
            <div className="detail-card">
              <h2 className="detail-card-title">Most popular facilities</h2>
              <div className="amenities-grid">
                {hotel.amenities.map(a => (
                  <div key={a} className="amenity-item">
                    <span className="amenity-check">✓</span> {a}
                  </div>
                ))}
              </div>
            </div>

            {/* Description */}
            <div className="detail-card">
              <h2 className="detail-card-title">About this property</h2>
              <p className="hotel-description">{hotel.description}</p>
            </div>

            {/* Rooms */}
            <div className="detail-card">
              <h2 className="detail-card-title">Available rooms</h2>
              <div className="rooms-table">
                <div className="rooms-header">
                  <span>Room type</span>
                  <span>Sleeps</span>
                  <span>Price / night</span>
                  <span>Total ({nights} night{nights !== 1 ? 's' : ''})</span>
                  <span>Select</span>
                </div>
                {hotel.rooms.map(room => (
                  <div
                    key={room.type}
                    className={`room-row ${selectedRoom?.type === room.type ? 'selected' : ''}`}
                    onClick={() => setSelectedRoom(room)}
                  >
                    <span className="room-type">{room.type}</span>
                    <span>👤 × {room.capacity}</span>
                    <span className="room-price">${room.price}</span>
                    <span className="room-total">${room.price * nights}</span>
                    <span>
                      <button
                        className={`select-room-btn ${selectedRoom?.type === room.type ? 'selected' : ''}`}
                        onClick={(e) => { e.stopPropagation(); setSelectedRoom(room); }}
                      >
                        {selectedRoom?.type === room.type ? '✓ Selected' : 'Select'}
                      </button>
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Booking sidebar */}
          <aside className="booking-sidebar">
            <div className="booking-card">
              <div className="booking-card-header">
                <div className="booking-price-from">From</div>
                <div className="booking-price">
                  <span className="booking-currency">$</span>
                  <span className="booking-amount">{hotel.price}</span>
                  <span className="booking-per-night">/ night</span>
                </div>
              </div>

              <form className="booking-form" onSubmit={handleBook}>
                <div className="booking-dates">
                  <div className="booking-date-field">
                    <label>Check-in</label>
                    <div className="booking-date-value">{new Date(checkIn).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</div>
                  </div>
                  <div className="booking-date-divider" />
                  <div className="booking-date-field">
                    <label>Check-out</label>
                    <div className="booking-date-value">{new Date(checkOut).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</div>
                  </div>
                </div>

                <div className="booking-nights-info">
                  {nights} night{nights !== 1 ? 's' : ''} · {guests} guest{guests > 1 ? 's' : ''}
                </div>

                {selectedRoom && (
                  <div className="selected-room-info">
                    <div className="selected-room-name">{selectedRoom.type}</div>
                    <div className="selected-room-price">
                      ${selectedRoom.price} × {nights} night{nights !== 1 ? 's' : ''} = <strong>${selectedRoom.price * nights}</strong>
                    </div>
                  </div>
                )}

                <div className="booking-form-fields">
                  <div className="form-field">
                    <label>Full name</label>
                    <input
                      type="text"
                      placeholder="John Smith"
                      value={bookingForm.guestName}
                      onChange={e => setBookingForm(f => ({ ...f, guestName: e.target.value }))}
                      required
                    />
                  </div>
                  <div className="form-field">
                    <label>Email address</label>
                    <input
                      type="email"
                      placeholder="john@example.com"
                      value={bookingForm.guestEmail}
                      onChange={e => setBookingForm(f => ({ ...f, guestEmail: e.target.value }))}
                      required
                    />
                  </div>
                </div>

                {error && <div className="booking-error">{error}</div>}

                <button type="submit" className="book-now-btn" disabled={submitting || !selectedRoom}>
                  {submitting ? 'Processing...' : 'Book Now'}
                </button>
                <p className="booking-note">No credit card required at this stage</p>
              </form>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

export default HotelPage;
