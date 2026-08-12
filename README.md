# TaskFlow Dashboard

A responsive task management dashboard built with React, React Router, and plain CSS. Tasks are loaded from the [JSONPlaceholder](https://jsonplaceholder.typicode.com/guide/) mock API and managed with local React state, since JSONPlaceholder does not persist writes.

## Features

- **Dashboard** (`/`)
  - Header with the app title and a live completed-task counter
  - Add Task input + button (disabled while the request is in flight)
  - Task list with checkbox, title, and delete button
  - Completed tasks shown with strikethrough styling
  - Loading, Error (with Retry), and Empty states
- **Task Details** (`/tasks/:id`)
  - Reached by clicking anywhere on a task row (except the checkbox/delete button)
  - Shows Task ID, User ID, Title, Status, a placeholder description, a Back button, and a Delete button
- Fully responsive layout (mobile, tablet, desktop)

## Tech Stack

- React 18
- React Router DOM v6
- Plain CSS (no CSS frameworks)
- Vite (dev server / bundler)
- Fetch API

## Project Structure

```
taskflow-dashboard/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx              # App entry point, router setup
    ├── App.jsx                # Routes
    ├── App.css                # All application styles
    ├── index.css               # Global reset/base styles
    ├── api/
    │   └── tasksApi.js         # Fetch wrappers for JSONPlaceholder
    ├── context/
    │   └── TaskContext.jsx     # Shared task state + CRUD logic
    ├── components/
    │   ├── Header.jsx
    │   ├── AddTaskForm.jsx
    │   ├── TaskList.jsx
    │   ├── TaskItem.jsx
    │   └── StatusStates.jsx    
    └── pages/
        ├── Dashboard.jsx
        ├── TaskDetails.jsx
        └── NotFound.jsx
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or later
- npm (comes with Node.js)

### Install & Run

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev
```

The app will be available at `http://localhost:5173`.

### Build for production

```bash
npm run build
npm run preview
```

## Notes on the API

- `GET /todos?_limit=10` loads the initial 10 tasks.
- `POST /todos`, `PATCH /todos/:id`, and `DELETE /todos/:id` are all called against the live JSONPlaceholder API to satisfy the integration requirement, but since JSONPlaceholder is a mock service that doesn't persist data, the UI's source of truth is local React state (managed in `TaskContext`). This means added/edited/deleted tasks behave correctly within the app session, even though the mock API itself doesn't save them.
- New tasks are assigned a local unique ID (`Date.now()`) instead of trusting the API's echoed ID, since JSONPlaceholder always returns `id: 201` for every `POST /todos` call.

## Design

Dark indigo header for contrast, a soft neutral background, an indigo primary accent for interactive elements, and teal/coral used sparingly to signal completion and destructive actions.
