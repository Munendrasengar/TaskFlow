import React from 'react'
import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="details">
      <p className="state-panel__title">Page not found</p>
      <Link to="/" className="details__back">← Back to Dashboard</Link>
    </div>
  )
}
