import { useState } from 'react'
import { X } from 'lucide-react'

export default function TaskForm({ onAdd, onClose }) {
  const [title, setTitle] = useState('')
  const [priority, setPriority] = useState('Medium')

  function handleSubmit(event) {
    event.preventDefault()
    if (!title.trim()) return
    onAdd(title, priority)
  }

  return (
    <div className="modal-backdrop" onMouseDown={event => {
      if (event.target === event.currentTarget) onClose()
    }}>
      <form className="task-form modal-card" onSubmit={handleSubmit}>
        <div className="modal-heading">
          <div>
            <span className="eyebrow">NEW ITEM</span>
            <h2>Create a task</h2>
          </div>
          <button type="button" className="icon-button" onClick={onClose} aria-label="Close">
            <X size={19} />
          </button>
        </div>
        <label className="field-label" htmlFor="task-title">Task name</label>
        <input
          id="task-title"
          className="form-input"
          autoFocus
          value={title}
          onChange={event => setTitle(event.target.value)}
          placeholder="What needs to be done?"
          maxLength={120}
        />
        <label className="field-label" htmlFor="task-priority">Priority</label>
        <select
          id="task-priority"
          className="form-input"
          value={priority}
          onChange={event => setPriority(event.target.value)}
        >
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>
        <div className="form-actions">
          <button type="button" className="secondary-button" onClick={onClose}>Cancel</button>
          <button type="submit" className="primary-button" disabled={!title.trim()}>Create task</button>
        </div>
      </form>
    </div>
  )
}