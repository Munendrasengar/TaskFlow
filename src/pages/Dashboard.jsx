import React from 'react'
import Header from '../components/Header'
import AddTaskForm from '../components/AddTaskForm'
import TaskList from '../components/TaskList'
import { LoadingState, ErrorState, EmptyState } from '../components/StatusStates'
import { useTasks } from '../context/TaskContext'

export default function Dashboard() {
  const { tasks, status, error, isAdding, loadTasks, addTask, toggleTask, removeTask } =
    useTasks()

  const completedCount = tasks.filter((t) => t.completed).length

  return (
    <div className="dashboard">
      <Header completedCount={completedCount} totalCount={tasks.length} />

      <main className="dashboard__main">
        <AddTaskForm onAdd={addTask} isAdding={isAdding} />

        {status === 'loading' && <LoadingState />}

        {status === 'error' && (
          <ErrorState message={error} onRetry={loadTasks} />
        )}

        {status === 'success' && tasks.length === 0 && <EmptyState />}

        {status === 'success' && tasks.length > 0 && (
          <TaskList tasks={tasks} onToggle={toggleTask} onDelete={removeTask} />
        )}
      </main>
    </div>
  )
}
