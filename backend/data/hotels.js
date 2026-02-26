const hotels = [
  {
    id: 1,
    name: "Grand Palace Hotel",
    city: "Paris",
    country: "France",
    address: "12 Rue de Rivoli, Paris",
    rating: 4.8,
    reviewCount: 2341,
    price: 289,
    currency: "USD",
    category: "Luxury",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
      "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800&q=80",
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80"
    ],
    amenities: ["Free WiFi", "Pool", "Spa", "Restaurant", "Gym", "Parking", "Room Service", "Bar"],
    description: "Experience the pinnacle of Parisian luxury at Grand Palace Hotel. Nestled in the heart of the city near the Louvre, our hotel offers breathtaking views of the Seine River and iconic landmarks. Each room is elegantly decorated with a blend of classic French style and modern comforts.",
    rooms: [
      { type: "Standard Room", price: 289, capacity: 2 },
      { type: "Deluxe Room", price: 389, capacity: 2 },
      { type: "Junior Suite", price: 589, capacity: 3 },
      { type: "Presidential Suite", price: 1299, capacity: 4 }
    ]
  },
  {
    id: 2,
    name: "Sunset Beach Resort",
    city: "Bali",
    country: "Indonesia",
    address: "Jl. Pantai Kuta No.99, Bali",
    rating: 4.6,
    reviewCount: 1876,
    price: 185,
    currency: "USD",
    category: "Resort",
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80",
      "https://images.unsplash.com/photo-1540541338287-41700207dee6?w=800&q=80"
    ],
    amenities: ["Free WiFi", "Pool", "Beach Access", "Spa", "Restaurant", "Water Sports", "Kids Club", "Yoga"],
    description: "Wake up to the sound of waves at Sunset Beach Resort. Our beachfront property offers an unparalleled tropical experience with lush gardens, private beach access, and world-class dining. The resort blends Balinese architecture with contemporary luxuries.",
    rooms: [
      { type: "Garden View Room", price: 185, capacity: 2 },
      { type: "Ocean View Room", price: 265, capacity: 2 },
      { type: "Beach Villa", price: 485, capacity: 4 },
      { type: "Overwater Bungalow", price: 785, capacity: 2 }
    ]
  },
  {
    id: 3,
    name: "Manhattan Business Inn",
    city: "New York",
    country: "USA",
    address: "350 5th Avenue, New York City",
    rating: 4.3,
    reviewCount: 3102,
    price: 219,
    currency: "USD",
    category: "Business",
    image: "https://images.unsplash.com/photo-1496417263034-38ec4f0b665a?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1496417263034-38ec4f0b665a?w=800&q=80",
      "https://images.unsplash.com/photo-1522798514-97ceb8c4f1c8?w=800&q=80",
      "https://images.unsplash.com/photo-1455587734955-081b22074882?w=800&q=80"
    ],
    amenities: ["Free WiFi", "Business Center", "Gym", "Restaurant", "Concierge", "Laundry", "Airport Shuttle"],
    description: "Located steps from the Empire State Building, Manhattan Business Inn is the perfect base for both business travelers and tourists. Our modern rooms feature ergonomic workspaces and high-speed internet, while our prime location puts you within walking distance of top attractions.",
    rooms: [
      { type: "Classic Room", price: 219, capacity: 1 },
      { type: "Superior Room", price: 279, capacity: 2 },
      { type: "Executive Room", price: 349, capacity: 2 },
      { type: "Executive Suite", price: 599, capacity: 3 }
    ]
  },
  {
    id: 4,
    name: "Alpine Chalet Lodge",
    city: "Zurich",
    country: "Switzerland",
    address: "Bahnhofstrasse 15, Zurich",
    rating: 4.7,
    reviewCount: 987,
    price: 345,
    currency: "USD",
    category: "Boutique",
    image: "https://images.unsplash.com/photo-1517840901100-8179e982acb7?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1517840901100-8179e982acb7?w=800&q=80",
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&q=80",
      "https://images.unsplash.com/photo-1444201983204-c43cbd584d93?w=800&q=80"
    ],
    amenities: ["Free WiFi", "Ski Storage", "Sauna", "Restaurant", "Bar", "Fireplace Lounge", "Hiking Guides"],
    description: "Nestled in the Swiss Alps, Alpine Chalet Lodge offers a cozy retreat with stunning mountain views. Our traditional Swiss chalet architecture combined with modern amenities creates an unforgettable mountain escape. Perfect for skiing in winter and hiking in summer.",
    rooms: [
      { type: "Cozy Room", price: 345, capacity: 2 },
      { type: "Mountain View Room", price: 445, capacity: 2 },
      { type: "Family Chalet", price: 695, capacity: 5 },
      { type: "Penthouse Suite", price: 945, capacity: 4 }
    ]
  },
  {
    id: 5,
    name: "Tokyo Skyline Hotel",
    city: "Tokyo",
    country: "Japan",
    address: "2-1 Nishi-Shinjuku, Tokyo",
    rating: 4.5,
    reviewCount: 2654,
    price: 198,
    currency: "USD",
    category: "Luxury",
    image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&q=80",
      "https://images.unsplash.com/photo-1586611292717-f828b167408c?w=800&q=80",
      "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&q=80"
    ],
    amenities: ["Free WiFi", "Sky Bar", "Onsen", "Restaurant", "Gym", "Concierge", "Tea Ceremony"],
    description: "Experience the dazzling energy of Tokyo from our sleek high-rise hotel in Shinjuku. Tokyo Skyline Hotel offers panoramic city views from every room, blending Japanese minimalism with cutting-edge technology. Enjoy authentic dining, a traditional onsen, and easy access to all that Tokyo has to offer.",
    rooms: [
      { type: "City View Room", price: 198, capacity: 2 },
      { type: "Sky View Room", price: 278, capacity: 2 },
      { type: "Deluxe Suite", price: 478, capacity: 3 },
      { type: "Sky Penthouse", price: 998, capacity: 4 }
    ]
  },
  {
    id: 6,
    name: "Santorini Cliffside Villa",
    city: "Santorini",
    country: "Greece",
    address: "Oia, Santorini 847 02",
    rating: 4.9,
    reviewCount: 743,
    price: 520,
    currency: "USD",
    category: "Luxury",
    image: "https://images.unsplash.com/photo-1570213489059-0aac6626cade?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1570213489059-0aac6626cade?w=800&q=80",
      "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=800&q=80",
      "https://images.unsplash.com/photo-1602343168117-bb8ffe3e2e9f?w=800&q=80"
    ],
    amenities: ["Free WiFi", "Infinity Pool", "Caldera View", "Breakfast Included", "Spa", "Sunset Terrace", "Wine Tasting"],
    description: "Perched on the iconic cliffs of Oia, Santorini Cliffside Villa offers the most breathtaking sunset views in the world. Each suite features a private plunge pool and unobstructed views of the Aegean Sea and the famous Santorini caldera. A truly once-in-a-lifetime experience.",
    rooms: [
      { type: "Cave Suite", price: 520, capacity: 2 },
      { type: "Caldera Suite", price: 720, capacity: 2 },
      { type: "Honeymoon Villa", price: 1050, capacity: 2 },
      { type: "Grand Caldera Villa", price: 1850, capacity: 4 }
    ]
  },
  {
    id: 7,
    name: "Safari Lodge Serengeti",
    city: "Serengeti",
    country: "Tanzania",
    address: "Serengeti National Park, Tanzania",
    rating: 4.7,
    reviewCount: 412,
    price: 675,
    currency: "USD",
    category: "Eco Lodge",
    image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800&q=80",
      "https://images.unsplash.com/photo-1534177616072-ef7dc120449d?w=800&q=80",
      "https://images.unsplash.com/photo-1523805009345-7448845a9e53?w=800&q=80"
    ],
    amenities: ["Game Drives", "All-Inclusive", "Pool", "Bush Dinners", "Naturalist Guides", "Stargazing", "Massage"],
    description: "Immerse yourself in the wild at Safari Lodge Serengeti. Our eco-conscious luxury tented suites sit in the heart of the Serengeti, giving you front-row seats to the Great Migration and Africa's Big Five. All-inclusive packages include daily game drives with expert naturalists.",
    rooms: [
      { type: "Tented Suite", price: 675, capacity: 2 },
      { type: "Family Tent", price: 1150, capacity: 4 },
      { type: "Honeymoon Suite", price: 950, capacity: 2 }
    ]
  },
  {
    id: 8,
    name: "Barcelona Boutique Stay",
    city: "Barcelona",
    country: "Spain",
    address: "Passeig de Gràcia 43, Barcelona",
    rating: 4.4,
    reviewCount: 1543,
    price: 162,
    currency: "USD",
    category: "Boutique",
    image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&q=80",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80",
      "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800&q=80"
    ],
    amenities: ["Free WiFi", "Rooftop Terrace", "Restaurant", "Bar", "Bike Rental", "Yoga Classes", "Tapas Tour"],
    description: "Situated on Barcelona's most fashionable boulevard, our boutique hotel is a stunning blend of Gaudí-inspired design and contemporary cool. Steps from the best tapas bars, beaches, and museums, Barcelona Boutique Stay is your stylish home away from home in the Catalan capital.",
    rooms: [
      { type: "Urban Room", price: 162, capacity: 2 },
      { type: "Terrace Room", price: 232, capacity: 2 },
      { type: "Junior Suite", price: 342, capacity: 3 }
    ]
  }
];

module.exports = hotels;
