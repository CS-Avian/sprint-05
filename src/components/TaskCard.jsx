import { useState } from 'react'
import { ArrowLeft, ArrowRight, Check, Pencil, Trash2, X } from 'lucide-react'

export default function TaskCard({ task, onDelete, onMove, onUpdate }) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(task.title)

  function saveEdit() {
    if (draft.trim()) onUpdate(task.id, draft.trim())
    else setDraft(task.title)
    setEditing(false)
  }

  function cancelEdit() {
    setDraft(task.title)
    setEditing(false)
  }

  return (
    <article className={`task-card priority-${task.priority.toLowerCase()}`}>
      <div className="task-card-top">
        <span className={`priority-label priority-label-${task.priority.toLowerCase()}`}>
          <span /> {task.priority} priority
        </span>
        <button className="icon-button delete-button" onClick={() => onDelete(task.id)} aria-label="Delete task" title="Delete task">
          <Trash2 size={15} />
        </button>
      </div>

      {editing ? (
        <div className="edit-area">
          <input
            className="edit-input"
            value={draft}
            onChange={event => setDraft(event.target.value)}
            onKeyDown={event => {
              if (event.key === 'Enter') saveEdit()
              if (event.key === 'Escape') cancelEdit()
            }}
            autoFocus
            maxLength={120}
            aria-label="Edit task title"
          />
          <div className="edit-actions">
            <button onClick={saveEdit} className="mini-action save-action" aria-label="Save edit"><Check size={15} /> Save</button>
            <button onClick={cancelEdit} className="mini-action" aria-label="Cancel edit"><X size={15} /> Cancel</button>
          </div>
        </div>
      ) : (
        <>
          <h4 className={task.status === 'done' ? 'task-done' : ''}>{task.title}</h4>
          <button className="edit-trigger" onClick={() => setEditing(true)}>
            <Pencil size={13} /> Edit task
          </button>
        </>
      )}

      <div className="task-card-bottom">
        <span className="task-tag">{task.status === 'done' ? 'Completed' : 'Task'}</span>
        <div className="move-actions">
          {task.status !== 'todo' && (
            <button className="move-button" onClick={() => onMove(task.id, -1)} title="Move to previous column" aria-label="Move left">
              <ArrowLeft size={15} />
            </button>
          )}
          {task.status !== 'done' && (
            <button className="move-button" onClick={() => onMove(task.id, 1)} title="Move to next column" aria-label="Move right">
              <ArrowRight size={15} />
            </button>
          )}
        </div>
      </div>
    </article>
  )
}