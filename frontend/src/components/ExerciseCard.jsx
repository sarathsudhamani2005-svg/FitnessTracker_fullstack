export default function ExerciseCard({ exercise, onToggleDone, onDelete }) {
  return (
    <article className={`exercise-card ${exercise.completed ? 'is-complete' : ''}`}>
      <div className="exercise-head">
        <div>
          <p className="eyebrow">{exercise.muscleGroup}</p>
          <h3>{exercise.name}</h3>
        </div>
        <button type="button" className="pill-btn" onClick={() => onToggleDone(exercise.id)}>
          {exercise.completed ? 'Done' : 'Complete'}
        </button>
      </div>

      <p className="exercise-desc">{exercise.description}</p>

      <div className="exercise-grid">
        <span>Sets: {exercise.sets}</span>
        <span>Reps: {exercise.reps}</span>
        <span>Weight: {exercise.weight || 0} kg</span>
      </div>

      <div className="exercise-actions">
        <span className="difficulty-tag">{exercise.difficulty}</span>
        <button type="button" className="danger-btn small" onClick={() => onDelete(exercise.id)}>
          Remove
        </button>
      </div>
    </article>
  )
}
