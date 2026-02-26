const express = require('express');
const cors = require('cors');
const hotels = require('./data/hotels');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// In-memory bookings store
const bookings = [];

// GET all hotels with optional search/filter
app.get('/api/hotels', (req, res) => {
  const { city, minPrice, maxPrice, category, rating } = req.query;

  let results = [...hotels];

  if (city) {
    results = results.filter(h =>
      h.city.toLowerCase().includes(city.toLowerCase()) ||
      h.country.toLowerCase().includes(city.toLowerCase())
    );
  }
  if (minPrice) {
    results = results.filter(h => h.price >= Number(minPrice));
  }
  if (maxPrice) {
    results = results.filter(h => h.price <= Number(maxPrice));
  }
  if (category) {
    results = results.filter(h => h.category.toLowerCase() === category.toLowerCase());
  }
  if (rating) {
    results = results.filter(h => h.rating >= Number(rating));
  }

  res.json({ hotels: results, total: results.length });
});

// GET single hotel by ID
app.get('/api/hotels/:id', (req, res) => {
  const hotel = hotels.find(h => h.id === parseInt(req.params.id));
  if (!hotel) {
    return res.status(404).json({ error: 'Hotel not found' });
  }
  res.json(hotel);
});

// POST create a booking
app.post('/api/bookings', (req, res) => {
  const { hotelId, roomType, checkIn, checkOut, guests, guestName, guestEmail } = req.body;

  if (!hotelId || !roomType || !checkIn || !checkOut || !guestName || !guestEmail) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const hotel = hotels.find(h => h.id === parseInt(hotelId));
  if (!hotel) {
    return res.status(404).json({ error: 'Hotel not found' });
  }

  const room = hotel.rooms.find(r => r.type === roomType);
  if (!room) {
    return res.status(404).json({ error: 'Room type not found' });
  }

  const nights = Math.ceil(
    (new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24)
  );

  const booking = {
    id: `BK-${Date.now()}`,
    hotelId,
    hotelName: hotel.name,
    hotelCity: hotel.city,
    roomType,
    checkIn,
    checkOut,
    nights,
    guests: guests || 1,
    guestName,
    guestEmail,
    pricePerNight: room.price,
    totalPrice: room.price * nights,
    createdAt: new Date().toISOString()
  };

  bookings.push(booking);
  res.status(201).json(booking);
});

// GET all bookings (for demo)
app.get('/api/bookings', (req, res) => {
  res.json(bookings);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
