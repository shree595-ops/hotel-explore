export default function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null

  function goTo(p) {
    if (p < 1 || p > totalPages) return
    onChange(p)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <nav className="pagination" aria-label="Pagination">
      <button type="button" onClick={() => goTo(page - 1)} disabled={page === 1}>
        ← Prev
      </button>
      <span className="pagination__status">
        Page {page} of {totalPages}
      </span>
      <button type="button" onClick={() => goTo(page + 1)} disabled={page === totalPages}>
        Next →
      </button>
    </nav>
  )
}
