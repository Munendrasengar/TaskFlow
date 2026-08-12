import React, { useState } from 'react'

export default function AddTaskForm({ onAdd, isAdding }) {
  const [title, setTitle] = useState('')
  const [touched, setTouched] = useState(false)

  const isEmpty = title.trim().length === 0

  const handleSubmit = async (e) => {
    e.preventDefault()
    setTouched(true)
    if (isEmpty || isAdding) return
    await onAdd(title.trim())
    setTitle('')
    setTouched(false)
  }

  return (
    <form className="add-task" onSubmit={handleSubmit} noValidate>
      <div className="add-task__field">
        <input
          type="text"
          className="add-task__input"
          placeholder="What needs to get done?"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          disabled={isAdding}
          aria-label="New task title"
        />
        <button
          type="submit"
          className="add-task__button"
          disabled={isAdding || isEmpty}
        >
          {isAdding ? 'Adding…' : 'Add Task'}
        </button>
      </div>
      {touched && isEmpty && (
        <p className="add-task__hint">Enter a task title before adding.</p>
      )}
    </form>
  )
}
