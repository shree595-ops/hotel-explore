import { useEffect, useMemo, useState } from 'react'
import { fetchHotels } from '../api/hotelsApi'

const PAGE_SIZE = 12

const DEFAULT_FILTERS = {
  search: '',
  location: '',
  minPrice: '',
  maxPrice: '',
  minRating: '',
  sortBy: '-rating',
}

export function useHotels() {
  const [filters, setFilters] = useState(DEFAULT_FILTERS)
  const [page, setPage] = useState(1)
  const [hotels, setHotels] = useState([])
  const [totalCount, setTotalCount] = useState(0)
  const [status, setStatus] = useState('idle') // idle | loading | success | error
  const [error, setError] = useState(null)

  // Debounce free-text search so we don't fire a request per keystroke.
  const [debouncedSearch, setDebouncedSearch] = useState(filters.search)
  useEffect(() => {
    const timeout = setTimeout(() => setDebouncedSearch(filters.search), 350)
    return () => clearTimeout(timeout)
  }, [filters.search])

  // Any real filter change resets pagination back to page 1.
  useEffect(() => {
    setPage(1)
  }, [
    debouncedSearch,
    filters.location,
    filters.minPrice,
    filters.maxPrice,
    filters.minRating,
    filters.sortBy,
  ])

  const queryParams = useMemo(
    () => ({
      search: debouncedSearch || undefined,
      location: filters.location || undefined,
      min_price: filters.minPrice || undefined,
      max_price: filters.maxPrice || undefined,
      min_rating: filters.minRating || undefined,
      order_by: filters.sortBy || undefined,
      limit: PAGE_SIZE,
      skip: (page - 1) * PAGE_SIZE,
    }),
    [debouncedSearch, filters, page]
  )

  useEffect(() => {
    let cancelled = false
    setStatus('loading')
    setError(null)

    fetchHotels(queryParams)
      .then(({ hotels, count }) => {
        if (cancelled) return
        setHotels(hotels)
        setTotalCount(count)
        setStatus('success')
      })
      .catch((err) => {
        if (cancelled) return
        setError(err.message || 'Something went wrong while fetching hotels.')
        setStatus('error')
      })

    return () => {
      cancelled = true
    }
  }, [queryParams])

  function updateFilter(key, value) {
    setFilters((prev) => ({ ...prev, [key]: value }))
  }

  function resetFilters() {
    setFilters(DEFAULT_FILTERS)
  }

  const totalPages = Math.max(1, Math.ceil(totalCount / PAGE_SIZE))

  return {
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
    pageSize: PAGE_SIZE,
  }
}
