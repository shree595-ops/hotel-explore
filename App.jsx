import { useState } from 'react'
import Navbar from './components/Navbar'
import SearchBar from './components/SearchBar'
import FilterPanel from './components/FilterPanel'
import HotelGrid from './components/HotelGrid'
import HotelModal from './components/HotelModal'
import Pagination from './components/Pagination'
import { Loader, ErrorState, EmptyState } from './components/StatusStates'
import { useHotels } from './hooks/useHotels'

export default function App() {
  const {
    hotels,
    filters,
    updateFilter,
    resetFilters,
    status,
    error,
    page,
    setPage,
    totalPages,
    totalCount,
  } = useHotels()

  const [selectedHotel, setSelectedHotel] = useState(null)

  return (
    <div className="app">
      <Navbar />

      <main className="app__main">
        <section className="app__controls">
          <SearchBar
            value={filters.search}
            onChange={(value) => updateFilter('search', value)}
          />
          <FilterPanel filters={filters} onChange={updateFilter} onReset={resetFilters} />
        </section>

        <div className="app__results-meta">
          {status === 'success' && (
            <p>{totalCount.toLocaleString('en-IN')} stays found</p>
          )}
        </div>

        {status === 'loading' && <Loader />}

        {status === 'error' && (
          <ErrorState message={error} onRetry={() => updateFilter('search', filters.search)} />
        )}

        {status === 'success' && hotels.length === 0 && (
          <EmptyState onReset={resetFilters} />
        )}

        {status === 'success' && hotels.length > 0 && (
          <>
            <HotelGrid hotels={hotels} onSelect={setSelectedHotel} />
            <Pagination page={page} totalPages={totalPages} onChange={setPage} />
          </>
        )}
      </main>

      <HotelModal hotel={selectedHotel} onClose={() => setSelectedHotel(null)} />

      <footer className="app__footer">
        <p>Built with the Hotel Search API · demohotelsapi.pythonanywhere.com</p>
      </footer>
    </div>
  )
}
