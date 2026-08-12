import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useTasks } from '../context/TaskContext'

export default function TaskDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { getTaskById, removeTask, status } = useTasks()

  const task = getTaskById(id)

  const handleDelete = async () => {
    await removeTask(task.id)
    navigate('/')
  }

  if (status === 'loading') {
    return (
      <div className="details">
        <p>Loading task…</p>
      </div>
    )
  }

  if (!task) {
    return (
      <div className="details">
        <p className="state-panel__title">Task not found</p>
        <p className="state-panel__message">
          This task may have been deleted, or doesn't exist.
        </p>
        <button type="button" className="details__back" onClick={() => navigate('/')}>
          ← Back to Dashboard
        </button>
      </div>
    )
  }

  return (
    <div className="details">
      <button type="button" className="details__back" onClick={() => navigate('/')}>
        ← Back
      </button>

      <div className="details__card">
        <h2 className="details__title">{task.title}</h2>

        <dl className="details__grid">
          <div className="details__row">
            <dt>Task ID</dt>
            <dd>{task.id}</dd>
          </div>
          <div className="details__row">
            <dt>User ID</dt>
            <dd>{task.userId}</dd>
          </div>
          <div className="details__row">
            <dt>Status</dt>
            <dd>
              <span
                className={`details__status ${
                  task.completed ? 'details__status--done' : 'details__status--pending'
                }`}
              >
                {task.completed ? 'Completed' : 'Pending'}
              </span>
            </dd>
          </div>
          <div className="details__row details__row--full">
            <dt>Description</dt>
            <dd>
              This is a task managed in TaskFlow Dashboard. Detailed notes,
              attachments, and activity history for this task will appear here
              in a future version.
            </dd>
          </div>
        </dl>

        <button type="button" className="details__delete" onClick={handleDelete}>
          Delete Task
        </button>
      </div>
    </div>
  )
}
