const BASE_URL = 'https://jsonplaceholder.typicode.com'

async function handleResponse(res) {
  if (!res.ok) {
    throw new Error(`Request failed with status ${res.status}`)
  }
  return res.json()
}

export async function fetchTasks() {
  const res = await fetch(`${BASE_URL}/todos?_limit=10`)
  return handleResponse(res)
}

export async function fetchTaskById(id) {
  const res = await fetch(`${BASE_URL}/todos/${id}`)
  return handleResponse(res)
}

export async function createTask(task) {
  const res = await fetch(`${BASE_URL}/todos`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(task),
  })
  return handleResponse(res)
}

export async function updateTask(id, updates) {
  const res = await fetch(`${BASE_URL}/todos/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updates),
  })
  return handleResponse(res)
}

export async function deleteTask(id) {
  const res = await fetch(`${BASE_URL}/todos/${id}`, {
    method: 'DELETE',
  })
  return handleResponse(res)
}
