# Waypoint — Hotel Explorer

A responsive React app for browsing, searching, filtering, and sorting hotels
using the public [Hotel Search API](https://demohotelsapi.pythonanywhere.com/).

## Features

- Live search by hotel name or city (debounced, `?search=`)
- Filter by city, price range, and minimum rating
- Sort by rating, price, or name (`?order_by=`)
- Pagination via `limit` / `skip`
- Hotel detail modal with a photo gallery
- Loading, error, and empty states
- Fully responsive, mobile-first layout

## Tech stack

- React 18 + Vite
- Plain CSS (custom design system, no framework)
- No external state library — a single `useHotels` hook manages
  filters, pagination, and fetch lifecycle

## Project structure

```
hotel-explorer/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx            # React entry point
    ├── App.jsx             # Page composition
    ├── index.css           # Design tokens + all component styles
    ├── api/
    │   └── hotelsApi.js    # fetch wrapper around the Hotel Search API
    ├── hooks/
    │   └── useHotels.js    # filters, sorting, pagination, fetch state
    ├── components/
    │   ├── Navbar.jsx
    │   ├── SearchBar.jsx
    │   ├── FilterPanel.jsx
    │   ├── HotelGrid.jsx
    │   ├── HotelCard.jsx
    │   ├── HotelModal.jsx
    │   ├── Pagination.jsx
    │   └── StatusStates.jsx
    └── utils/
        └── format.js       # price / rating formatting helpers
```

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL (typically `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## API reference used

Base URL: `https://demohotelsapi.pythonanywhere.com/hotels/`

| Query param | Purpose |
|---|---|
| `search` | icontains match on name and location |
| `location` | filter by city |
| `min_price` / `max_price` | price range filter |
| `min_rating` | minimum rating filter |
| `order_by` | sort field, e.g. `-rating`, `price` |
| `limit` / `skip` | pagination |

## Deploying

This is a static Vite app — `npm run build` produces a `dist/` folder that can
be deployed to any static host (Vercel, Netlify, GitHub Pages, etc.).
