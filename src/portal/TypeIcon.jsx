import { useState } from 'react'

const paths = {
  shop: 'M4 10h16v10H4zM3 10l2-6h14l2 6M9 20v-5h6v5',
  supermarket: 'M3 4h3l2 11h10l2-8H7M10 20h.01M17 20h.01',
  pharmacy: 'M9 3h6v6h6v6h-6v6H9v-6H3V9h6z',
  wholesaler: 'M3 20h18M4 20v-7h7v7M13 20v-7h7v7M8 13V6h8v7',
  restaurant: 'M7 3v18M4 3v5a3 3 0 0 0 6 0V3M17 21V3c-3 2-3 8 0 10',
  bar: 'M5 8h11v6a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5zM16 10h2a2.5 2.5 0 0 1 0 5h-2M9 2v3M13 2v3',
  bakery: 'M4 12a5 5 0 0 1 5-6h6a5 5 0 0 1 5 6v7H4zM9 10v3M14 10v3',
  butchery: 'M14 4a6 6 0 0 1 6 6c0 5-6 6-9 5l-3 3a2 2 0 1 1-3 0 2 2 0 1 1 0-3l3-3c-1-4 1-8 6-8z',
  boutique: 'M9 4L3 8l3 4 2-1v9h8v-9l2 1 3-4-6-4c-1 2-5 2-6 0z',
  electronics: 'M7 2h10v20H7zM11 18h2',
  hardware: 'M14 4l6 6-3 3-6-6zM12 9l-9 9 3 3 9-9',
  stationery: 'M6 3h12v18H6zM9 8h6M9 12h6M9 16h3',
  salon: 'M9 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM8.500 8l12 9M8.500 16l12-9',
  garage: 'M15 4a5 5 0 0 0-5 7l-7 7 3 3 7-7a5 5 0 0 0 7-6l-3 3-3-1-1-3z',
  gym: 'M3 9v6M6 6v12M18 6v12M21 9v6M6 12h12',
  driver: 'M3 16v-4l2-5h14l2 5v4zM5 16v3M19 16v3M3 12h18M7 14h.01M17 14h.01',
  other: 'M5 12h.01M12 12h.01M19 12h.01',
}

function TypeIcon({ type }) {
  const [photo, setPhoto] = useState(false)
  return (
    <span className="type-art">
      {!photo && (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d={paths[type]} />
        </svg>
      )}
      <img src={`${import.meta.env.BASE_URL}business/${type}.webp`} alt="" hidden={!photo} onLoad={() => setPhoto(true)} />
    </span>
  )
}

export default TypeIcon
