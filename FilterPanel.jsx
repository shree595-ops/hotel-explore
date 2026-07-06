const LOCATIONS = [
  'Ahmedabad', 'Bengaluru', 'Chennai', 'Delhi', 'Goa', 'Gurgaon',
  'Hyderabad', 'Jaipur', 'Kolkata', 'Mumbai', 'Noida', 'Pune',
]

const SORT_OPTIONS = [
  { value: '-rating', label: 'Rating: high to low' },
  { value: 'rating', label: 'Rating: low to high' },
  { value: 'price', label: 'Price: low to high' },
  { value: '-price', label: 'Price: high to low' },
  { value: 'name', label: 'Name: A to Z' },
]

export default function FilterPanel({ filters, onChange, onReset }) {
  return (
    <div className="filter-panel">
      <div className="filter-panel__field">
        <label htmlFor="location">City</label>
        <select
          id="location"
          value={filters.location}
          onChange={(e) => onChange('location', e.target.value)}
        >
          <option value="">All cities</option>
          {LOCATIONS.map((city) => (
            <option key={city} value={city}>{city}</option>
          ))}
        </select>
      </div>

      <div className="filter-panel__field">
        <label htmlFor="minPrice">Min price ₹</label>
        <input
          id="minPrice"
          type="number"
          min="0"
          placeholder="1000"
          value={filters.minPrice}
          onChange={(e) => onChange('minPrice', e.target.value)}
        />
      </div>

      <div className="filter-panel__field">
        <label htmlFor="maxPrice">Max price ₹</label>
        <input
          id="maxPrice"
          type="number"
          min="0"
          placeholder="10000"
          value={filters.maxPrice}
          onChange={(e) => onChange('maxPrice', e.target.value)}
        />
      </div>

      <div className="filter-panel__field">
        <label htmlFor="minRating">Min rating</label>
        <select
          id="minRating"
          value={filters.minRating}
          onChange={(e) => onChange('minRating', e.target.value)}
        >
          <option value="">Any rating</option>
          {[4.5, 4, 3.5, 3, 2.5, 2].map((r) => (
            <option key={r} value={r}>{r}+</option>
          ))}
        </select>
      </div>

      <div className="filter-panel__field">
        <label htmlFor="sortBy">Sort by</label>
        <select
          id="sortBy"
          value={filters.sortBy}
          onChange={(e) => onChange('sortBy', e.target.value)}
        >
          {SORT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      </div>

      <button type="button" className="filter-panel__reset" onClick={onReset}>
        Clear filters
      </button>
    </div>
  )
}
