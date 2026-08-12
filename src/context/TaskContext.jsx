import React, { createContext, useContext, useState, useCallback, useEffect } from 'react'
import {
  fetchTasks as apiFetchTasks,
  createTask as apiCreateTask,
  updateTask as apiUpdateTask,
  deleteTask as apiDeleteTask,
} from '../api/tasksApi'

const TaskContext = createContext(null)

export function TaskProvider({ children }) {
  const [tasks, setTasks] = useState([])
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState(null)
  const [isAdding, setIsAdding] = useState(false)

  const loadTasks = useCallback(async () => {
    setStatus('loading')
    setError(null)
    try {
      const data = await apiFetchTasks()
      setTasks(data)
      setStatus('success')
    } catch (err) {
      setError(err.message || 'Something went wrong while loading tasks.')
      setStatus('error')
    }
  }, [])

  useEffect(() => {
    loadTasks()
  }, [loadTasks])

  const addTask = useCallback(async (title) => {
    setIsAdding(true)
    try {
      const newTaskPayload = {
        title,
        completed: false,
        userId: 1,
      }
      const created = await apiCreateTask(newTaskPayload)
      const localTask = {
        ...created,
        id: Date.now(),
      }
      setTasks((prev) => [localTask, ...prev])
      return localTask
    } finally {
      setIsAdding(false)
    }
  }, [])

  const toggleTask = useCallback(async (id) => {
    const target = tasks.find((t) => t.id === id)
    if (!target) return
    const nextCompleted = !target.completed
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: nextCompleted } : t))
    )
    try {
      await apiUpdateTask(id, { completed: nextCompleted })
    } catch (err) {
      // Revert on failure
      setTasks((prev) =>
        prev.map((t) => (t.id === id ? { ...t, completed: !nextCompleted } : t))
      )
    }
  }, [tasks])

  const removeTask = useCallback(async (id) => {
    const previous = tasks
    setTasks((prev) => prev.filter((t) => t.id !== id))
    try {
      await apiDeleteTask(id)
    } catch (err) {
      setTasks(previous)
    }
  }, [tasks])

  const getTaskById = useCallback(
    (id) => tasks.find((t) => String(t.id) === String(id)),
    [tasks]
  )

  const value = {
    tasks,
    status,
    error,
    isAdding,
    loadTasks,
    addTask,
    toggleTask,
    removeTask,
    getTaskById,
  }

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>
}

export function useTasks() {
  const ctx = useContext(TaskContext)
  if (!ctx) {
    throw new Error('useTasks must be used within a TaskProvider')
  }
  return ctx
}
