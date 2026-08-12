import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { TaskProvider } from './context/TaskContext'
import Dashboard from './pages/Dashboard'
import TaskDetails from './pages/TaskDetails'
import NotFound from './pages/NotFound'
import './App.css'

export default function App() {
  return (
    <TaskProvider>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/tasks/:id" element={<TaskDetails />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </TaskProvider>
  )
}
