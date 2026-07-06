import { formatPrice, formatRating } from '../utils/format'

export default function HotelCard({ hotel, onSelect }) {
  return (
    <article className="hotel-card" onClick={() => onSelect(hotel)}>
      <div className="hotel-card__image-wrap">
        <img
          src={hotel.thumbnail}
          alt={hotel.name}
          loading="lazy"
          className="hotel-card__image"
        />
        <span className="hotel-card__rating">★ {formatRating(hotel.rating)}</span>
      </div>

      <div className="hotel-card__perforation" aria-hidden="true">
        {Array.from({ length: 16 }).map((_, i) => (
          <span key={i} />
        ))}
      </div>

      <div className="hotel-card__body">
        <div className="hotel-card__heading">
          <h3>{hotel.name}</h3>
          <p className="hotel-card__location">{hotel.location}</p>
        </div>
        <div className="hotel-card__stub">
          <span className="hotel-card__stub-label">Rate / night</span>
          <span className="hotel-card__price">{formatPrice(hotel.price)}</span>
        </div>
      </div>

      <button type="button" className="hotel-card__cta">
        View details
      </button>
    </article>
  )
}
