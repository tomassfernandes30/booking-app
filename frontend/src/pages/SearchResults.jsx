import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import SearchBar from '../components/SearchBar';
import HotelCard from '../components/HotelCard';
import './SearchResults.css';

const SORT_OPTIONS = [
  { value: 'recommended', label: 'Recommended' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Best Rating' },
  { value: 'reviews', label: 'Most Reviewed' },
];

function SearchResults() {
  const [searchParams] = useSearchParams();
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState('recommended');
  const [filters, setFilters] = useState({ minPrice: '', maxPrice: '', category: '', minRating: '' });

  const destination = searchParams.get('destination') || '';
  const checkIn = searchParams.get('checkIn') || '';
  const checkOut = searchParams.get('checkOut') || '';
  const guests = searchParams.get('guests') || '2';

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams();
    if (destination) params.set('city', destination);
    if (filters.minPrice) params.set('minPrice', filters.minPrice);
    if (filters.maxPrice) params.set('maxPrice', filters.maxPrice);
    if (filters.category) params.set('category', filters.category);
    if (filters.minRating) params.set('rating', filters.minRating);

    fetch(`/api/hotels?${params.toString()}`)
      .then(r => r.json())
      .then(data => {
        let results = data.hotels;
        if (sortBy === 'price_asc') results = [...results].sort((a, b) => a.price - b.price);
        else if (sortBy === 'price_desc') results = [...results].sort((a, b) => b.price - a.price);
        else if (sortBy === 'rating') results = [...results].sort((a, b) => b.rating - a.rating);
        else if (sortBy === 'reviews') results = [...results].sort((a, b) => b.reviewCount - a.reviewCount);
        setHotels(results);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [destination, filters, sortBy]);

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const nights = checkIn && checkOut
    ? Math.ceil((new Date(checkOut) - new Date(checkIn)) / 86400000)
    : 1;

  const searchParamsStr = searchParams.toString();

  return (
    <div className="search-results-page">
      {/* Search bar re-display */}
      <div className="results-search-bar-wrap">
        <div className="container">
          <SearchBar initialValues={{ destination, checkIn, checkOut, guests }} />
        </div>
      </div>

      <div className="container results-layout">
        {/* Sidebar filters */}
        <aside className="filters-sidebar">
          <div className="filter-card">
            <h3 className="filter-title">Filter by:</h3>

            <div className="filter-group">
              <label className="filter-label">Price range (per night)</label>
              <div className="price-range-inputs">
                <input
                  type="number"
                  placeholder="Min $"
                  value={filters.minPrice}
                  onChange={e => handleFilterChange('minPrice', e.target.value)}
                  className="price-input"
                />
                <span>–</span>
                <input
                  type="number"
                  placeholder="Max $"
                  value={filters.maxPrice}
                  onChange={e => handleFilterChange('maxPrice', e.target.value)}
                  className="price-input"
                />
              </div>
            </div>

            <div className="filter-group">
              <label className="filter-label">Property type</label>
              <div className="checkbox-group">
                {['', 'Luxury', 'Resort', 'Boutique', 'Business', 'Eco Lodge'].map(cat => (
                  <label key={cat} className="checkbox-label">
                    <input
                      type="radio"
                      name="category"
                      value={cat}
                      checked={filters.category === cat}
                      onChange={() => handleFilterChange('category', cat)}
                    />
                    {cat || 'All types'}
                  </label>
                ))}
              </div>
            </div>

            <div className="filter-group">
              <label className="filter-label">Minimum rating</label>
              <div className="checkbox-group">
                {[['', 'Any'], ['4', '4+ Good'], ['4.3', '4.3+ Great'], ['4.6', '4.6+ Superb']].map(([val, label]) => (
                  <label key={val} className="checkbox-label">
                    <input
                      type="radio"
                      name="rating"
                      value={val}
                      checked={filters.minRating === val}
                      onChange={() => handleFilterChange('minRating', val)}
                    />
                    {label}
                  </label>
                ))}
              </div>
            </div>

            <button
              className="clear-filters-btn"
              onClick={() => setFilters({ minPrice: '', maxPrice: '', category: '', minRating: '' })}
            >
              Clear all filters
            </button>
          </div>
        </aside>

        {/* Results */}
        <div className="results-main">
          <div className="results-header">
            <div className="results-info">
              {destination ? (
                <h2 className="results-title">
                  {destination}: <span>{hotels.length} properties found</span>
                </h2>
              ) : (
                <h2 className="results-title">All properties: <span>{hotels.length} found</span></h2>
              )}
              {checkIn && checkOut && (
                <p className="results-dates">
                  {new Date(checkIn).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} –{' '}
                  {new Date(checkOut).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  {' · '}{nights} night{nights !== 1 ? 's' : ''}{' · '}{guests} guest{guests > 1 ? 's' : ''}
                </p>
              )}
            </div>
            <div className="sort-wrap">
              <label className="sort-label">Sort by:</label>
              <select
                value={sortBy}
                onChange={e => setSortBy(e.target.value)}
                className="sort-select"
              >
                {SORT_OPTIONS.map(o => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            </div>
          </div>

          {loading ? (
            <div className="spinner" />
          ) : hotels.length === 0 ? (
            <div className="no-results">
              <div className="no-results-icon">🔍</div>
              <h3>No properties found</h3>
              <p>Try adjusting your filters or searching for a different destination.</p>
            </div>
          ) : (
            <div className="hotels-list">
              {hotels.map(hotel => (
                <HotelCard key={hotel.id} hotel={hotel} searchParams={searchParamsStr} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default SearchResults;
