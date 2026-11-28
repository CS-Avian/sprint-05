import TaskCard from './TaskCard'

export default function BoardColumn({ column, tasks, onDelete, onMove, onUpdate }) {
  return (
    <section className={`board-column column-${column.color}`}>
      <div className="column-heading">
        <div className="column-title-wrap">
          <span className="column-dot" />
          <h3>{column.title}</h3>
          <span className="task-count">{tasks.length}</span>
        </div>
      </div>
      <p className="column-subtitle">{column.subtitle}</p>
      <div className="task-list">
        {tasks.length ? tasks.map(task => (
          <TaskCard
            key={task.id}
            task={task}
            onDelete={onDelete}
            onMove={onMove}
            onUpdate={onUpdate}
          />
        )) : (
          <div className="empty-state">
            <span className="empty-icon">✦</span>
            <p>No tasks here yet</p>
            <span>Tasks will appear here</span>
          </div>
        )}
      </div>
    </section>
  )
}