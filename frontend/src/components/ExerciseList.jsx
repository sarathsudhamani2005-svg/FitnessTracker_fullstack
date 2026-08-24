export default function ExerciseList({ exercises, onToggleDone, onDelete }) {
  if (!exercises.length) {
    return <div className="empty-state">No exercises match your search yet.</div>
  }

  return (
    <div className="exercise-list">
      {exercises.map((exercise) => (
        <div key={exercise.id} className="exercise-item">
          <div className="exercise-item-main">
            <strong>{exercise.name}</strong>
            <span>{exercise.muscleGroup}</span>
          </div>
          <div className="exercise-item-meta">
            <span>{exercise.difficulty}</span>
            <span>{exercise.sets} sets</span>
            <span>{exercise.reps} reps</span>
          </div>
          <p>{exercise.description}</p>
          <div className="exercise-item-actions">
            <button type="button" className="pill-btn" onClick={() => onToggleDone(exercise.id)}>
              {exercise.completed ? 'Completed' : 'Complete'}
            </button>
            <button type="button" className="danger-btn small" onClick={() => onDelete(exercise.id)}>
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}
