export function formatPrice(price) {
  const num = Number(price)
  if (Number.isNaN(num)) return price
  return num.toLocaleString('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  })
}

export function formatRating(rating) {
  const num = Number(rating)
  if (Number.isNaN(num)) return rating
  return num.toFixed(1)
}
