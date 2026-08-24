export default function WorkoutCard({ workout, onToggleComplete, onDelete }) {
  const { id, title, details, completed, calories, duration } = workout

  return (
    <article className={`workout-card ${completed ? 'done' : ''}`}>
      <div className="workout-card-header">
        <div>
          <p className="eyebrow">Workout</p>
          <h3>{title}</h3>
        </div>
        <button
          type="button"
          className={completed ? 'status-btn done' : 'status-btn'}
          onClick={() => onToggleComplete(id)}
        >
          {completed ? 'Completed' : 'Mark Complete'}
        </button>
      </div>

      <p className="workout-details">{details}</p>

      <div className="workout-meta">
        <span>{calories} cal</span>
        <span>{duration} min</span>
        <span>{completed ? 'Done' : 'In progress'}</span>
      </div>

      <button type="button" className="danger-btn" onClick={() => onDelete(id)}>
        Delete
      </button>
    </article>
  )
}
