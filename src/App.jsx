import { useEffect, useState } from 'react'
import { ClipboardList, Plus, Search, Sparkles } from 'lucide-react'
import BoardColumn from './components/BoardColumn'
import TaskForm from './components/TaskForm'

const STORAGE_KEY = 'taskflow-kanban-tasks'

const initialTasks = [
  { id: crypto.randomUUID(), title: 'Explore React component architecture', priority: 'High', status: 'todo' },
  { id: crypto.randomUUID(), title: 'Create the Kanban board layout', priority: 'Medium', status: 'todo' },
  { id: crypto.randomUUID(), title: 'Plan the project structure', priority: 'Low', status: 'progress' },
  { id: crypto.randomUUID(), title: 'Set up the Vite environment', priority: 'High', status: 'done' },
]

const columns = [
  { id: 'todo', title: 'To Do', subtitle: 'Things to get started', color: 'blue' },
  { id: 'progress', title: 'In Progress', subtitle: 'Currently working on', color: 'orange' },
  { id: 'done', title: 'Done', subtitle: 'Nicely completed', color: 'green' },
]

function loadTasks() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : initialTasks
  } catch {
    return initialTasks
  }
}

export default function App() {
  const [tasks, setTasks] = useState(loadTasks)
  const [showForm, setShowForm] = useState(false)
  const [search, setSearch] = useState('')

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  }, [tasks])

  function addTask(title, priority) {
    const newTask = {
      id: crypto.randomUUID(),
      title: title.trim(),
      priority,
      status: 'todo',
    }
    setTasks(current => [newTask, ...current])
    setShowForm(false)
  }

  function deleteTask(taskId) {
    setTasks(current => current.filter(task => task.id !== taskId))
  }

  function moveTask(taskId, direction) {
    const order = ['todo', 'progress', 'done']
    setTasks(current => current.map(task => {
      if (task.id !== taskId) return task
      const nextIndex = order.indexOf(task.status) + direction
      if (nextIndex < 0 || nextIndex >= order.length) return task
      return { ...task, status: order[nextIndex] }
    }))
  }

  function updateTask(taskId, title) {
    setTasks(current => current.map(task =>
      task.id === taskId ? { ...task, title } : task
    ))
  }

  const visibleTasks = tasks.filter(task =>
    task.title.toLowerCase().includes(search.toLowerCase())
  )

  const completedCount = tasks.filter(task => task.status === 'done').length

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="#" aria-label="TaskFlow home">
          <span className="brand-icon"><ClipboardList size={21} /></span>
          <span>task<span className="brand-accent">flow</span></span>
        </a>
        <div className="topbar-right">
          <span className="saved-indicator"><span /> Saved locally</span>
          <div className="avatar">A</div>
        </div>
      </header>

      <section className="page-content">
        <div className="welcome-row">
          <div>
            <div className="eyebrow"><Sparkles size={14} /> YOUR WORKSPACE</div>
            <h1>My Tasks</h1>
            <p className="page-subtitle">Organize your work. Make progress every day.</p>
          </div>
          <button className="primary-button" onClick={() => setShowForm(true)}>
            <Plus size={18} /> Add task
          </button>
        </div>

        <div className="summary-row">
          <div className="summary-card">
            <span className="summary-label">Total tasks</span>
            <strong>{tasks.length}</strong>
          </div>
          <div className="summary-card">
            <span className="summary-label">In progress</span>
            <strong>{tasks.filter(task => task.status === 'progress').length}</strong>
          </div>
          <div className="summary-card">
            <span className="summary-label">Completed</span>
            <strong>{completedCount}</strong>
          </div>
          <div className="progress-summary">
            <div className="progress-copy">
              <span>Overall progress</span>
              <strong>{tasks.length ? Math.round((completedCount / tasks.length) * 100) : 0}%</strong>
            </div>
            <div className="progress-track">
              <div style={{ width: `${tasks.length ? (completedCount / tasks.length) * 100 : 0}%` }} />
            </div>
          </div>
        </div>

        <div className="board-toolbar">
          <div>
            <h2>Board overview</h2>
            <p>Manage tasks across your workflow</p>
          </div>
          <label className="search-box">
            <Search size={17} />
            <input
              value={search}
              onChange={event => setSearch(event.target.value)}
              placeholder="Search tasks..."
              aria-label="Search tasks"
            />
          </label>
        </div>

        <section className="board-grid" aria-label="Kanban board">
          {columns.map(column => (
            <BoardColumn
              key={column.id}
              column={column}
              tasks={visibleTasks.filter(task => task.status === column.id)}
              onDelete={deleteTask}
              onMove={moveTask}
              onUpdate={updateTask}
            />
          ))}
        </section>
        <footer className="footer-note">Made to keep your day moving <span>✦</span></footer>
      </section>

      {showForm && <TaskForm onAdd={addTask} onClose={() => setShowForm(false)} />}
    </main>
  )
}