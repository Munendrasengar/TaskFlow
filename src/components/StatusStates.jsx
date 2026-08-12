import React from 'react'

export function LoadingState() {
  return (
    <div className="state-panel" role="status" aria-live="polite">
      <div className="state-panel__spinner" aria-hidden="true" />
      <p>Loading tasks…</p>
    </div>
  )
}

export function ErrorState({ message, onRetry }) {
  return (
    <div className="state-panel state-panel--error" role="alert">
      <p className="state-panel__title">Couldn't load your tasks</p>
      <p className="state-panel__message">{message}</p>
      <button type="button" className="state-panel__retry" onClick={onRetry}>
        Retry
      </button>
    </div>
  )
}

export function EmptyState() {
  return (
    <div className="state-panel">
      <p className="state-panel__title">No tasks yet</p>
      <p className="state-panel__message">
        Add your first task above to get started.
      </p>
    </div>
  )
}
