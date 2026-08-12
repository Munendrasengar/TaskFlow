import React from 'react'

export default function Header({ completedCount, totalCount }) {
  return (
    <header className="header">
      <div className="header__inner">
        <h1 className="header__title">
          <span className="header__icon" aria-hidden="true">✅</span>
          TaskFlow Dashboard
        </h1>
        <div className="header__counter">
          <span className="header__counter-number">{completedCount}</span>
          <span className="header__counter-label">
            of {totalCount} completed
          </span>
        </div>
      </div>
    </header>
  )
}
