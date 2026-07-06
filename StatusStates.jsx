export function Loader() {
  return (
    <div className="status-state">
      <div className="status-state__spinner" aria-hidden="true" />
      <p>Fetching stays across India…</p>
    </div>
  )
}

export function ErrorState({ message, onRetry }) {
  return (
    <div className="status-state status-state--error">
      <p>Couldn't load hotels. {message}</p>
      <button type="button" onClick={onRetry}>Try again</button>
    </div>
  )
}

export function EmptyState({ onReset }) {
  return (
    <div className="status-state">
      <p>No hotels match those filters.</p>
      <button type="button" onClick={onReset}>Clear filters</button>
    </div>
  )
}
