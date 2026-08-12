import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function TaskItem({ task, onToggle, onDelete }) {
  const navigate = useNavigate()

  const handleRowClick = (e) => {
    navigate(`/tasks/${task.id}`)
  }

  const stop = (e) => e.stopPropagation()

  return (
    <li
      className={`task-item ${task.completed ? 'task-item--completed' : ''}`}
      onClick={handleRowClick}
    >
      <input
        type="checkbox"
        className="task-item__checkbox"
        checked={task.completed}
        onClick={stop}
        onChange={() => onToggle(task.id)}
        aria-label={`Mark "${task.title}" as ${task.completed ? 'incomplete' : 'complete'}`}
      />
      <span className="task-item__title">{task.title}</span>
      <button
        type="button"
        className="task-item__delete"
        onClick={(e) => {
          stop(e)
          onDelete(task.id)
        }}
        aria-label={`Delete "${task.title}"`}
      >
        Delete
      </button>
    </li>
  )
}
