# StayEasy - Hotel Booking App

A Booking.com-inspired hotel reservation website built with React and Node.js/Express.

## Project Structure

```
booking-app/
├── backend/          # Node.js/Express API server (port 5000)
│   ├── server.js     # Main server file
│   └── data/
│       └── hotels.js # Mock hotel data (8 hotels)
└── frontend/         # React app (port 3000)
    └── src/
        ├── components/   # Header, Footer, SearchBar, HotelCard
        └── pages/        # Home, SearchResults, HotelPage, BookingConfirmation
```

## Running the App

**Terminal 1 – Backend:**
```bash
cd backend
npm start
```

**Terminal 2 – Frontend:**
```bash
cd frontend
npm start
```

Then open http://localhost:3000

## Features

- **Homepage** – Hero search bar, popular destinations, featured hotels, property types
- **Search Results** – Filter by price, category, rating; sort by price/rating/reviews
- **Hotel Detail** – Image gallery, amenities, room selection, booking form
- **Booking Confirmation** – Summary with booking ID

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/hotels | List hotels (supports ?city, ?minPrice, ?maxPrice, ?category, ?rating) |
| GET | /api/hotels/:id | Get hotel by ID |
| POST | /api/bookings | Create a booking |
| GET | /api/bookings | List all bookings |
