import { useEffect, useState } from 'react'
import { formatPrice, formatRating } from '../utils/format'

export default function HotelModal({ hotel, onClose }) {
  const [activePhoto, setActivePhoto] = useState(0)

  useEffect(() => {
    setActivePhoto(0)
    function onKeyDown(e) {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [hotel, onClose])

  if (!hotel) return null

  const photos = hotel.photos?.length ? hotel.photos : [hotel.thumbnail]

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-label={hotel.name}
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" className="modal__close" onClick={onClose} aria-label="Close">
          ✕
        </button>

        <div className="modal__gallery">
          <img src={photos[activePhoto]} alt={`${hotel.name} photo ${activePhoto + 1}`} />
          {photos.length > 1 && (
            <div className="modal__thumbs">
              {photos.slice(0, 8).map((photo, i) => (
                <button
                  key={photo + i}
                  type="button"
                  className={`modal__thumb ${i === activePhoto ? 'is-active' : ''}`}
                  onClick={() => setActivePhoto(i)}
                  aria-label={`Show photo ${i + 1}`}
                >
                  <img src={photo} alt="" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="modal__content">
          <div className="modal__heading">
            <h2>{hotel.name}</h2>
            <span className="modal__rating">★ {formatRating(hotel.rating)}</span>
          </div>
          <p className="modal__location">📍 {hotel.location}</p>
          <p className="modal__description">{hotel.description}</p>

          <div className="modal__footer">
            <div>
              <span className="modal__price-label">Rate per night</span>
              <span className="modal__price">{formatPrice(hotel.price)}</span>
            </div>
            <button type="button" className="modal__book-btn">
              Reserve this stay
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
