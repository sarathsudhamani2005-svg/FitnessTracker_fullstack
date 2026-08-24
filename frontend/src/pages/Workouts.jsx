import { useMemo, useState } from 'react'
import AddExerciseForm from '../components/AddExerciseForm'
import WorkoutCard from '../components/WorkoutCard'

export default function Workouts({ exercises, setExercises, workouts, setWorkouts }) {
  const [newWorkout, setNewWorkout] = useState({
    title: '',
    details: '',
    calories: 250,
    duration: 30,
  })

  const workoutList = useMemo(() => workouts, [workouts])

  const handleWorkoutChange = (event) => {
    const { name, value } = event.target
    setNewWorkout((prev) => ({ ...prev, [name]: name === 'calories' || name === 'duration' ? Number(value) : value }))
  }

  const handleWorkoutSubmit = (event) => {
    event.preventDefault()
    if (!newWorkout.title.trim()) return

    const nextWorkout = {
      id: crypto.randomUUID(),
      title: newWorkout.title.trim(),
      details: newWorkout.details.trim() || 'Custom workout created to match your training plan.',
      calories: newWorkout.calories,
      duration: newWorkout.duration,
      completed: false,
    }

    setWorkouts((prev) => [nextWorkout, ...prev])
    setNewWorkout({ title: '', details: '', calories: 250, duration: 30 })
  }

  const handleToggleWorkout = (id) => {
    setWorkouts((prev) =>
      prev.map((item) => (item.id === id ? { ...item, completed: !item.completed } : item)),
    )
  }

  const handleDeleteWorkout = (id) => {
    setWorkouts((prev) => prev.filter((item) => item.id !== id))
  }

  const handleAddExercise = (exercise) => {
    setExercises((prev) => [exercise, ...prev])
  }

  const handleDeleteExercise = (id) => {
    setExercises((prev) => prev.filter((item) => item.id !== id))
  }

  const handleToggleExercise = (id) => {
    setExercises((prev) =>
      prev.map((item) => (item.id === id ? { ...item, completed: !item.completed } : item)),
    )
  }

  return (
    <div className="page-shell">
      <div className="page-header">
        <div>
          <p className="eyebrow">Training</p>
          <h1>Workout Planner</h1>
        </div>
      </div>

      <section className="split-layout">
        <div className="panel">
          <div className="panel-header">
            <h3>Your workouts</h3>
          </div>

          <div className="workout-list">
            {workoutList.map((workout) => (
              <WorkoutCard
                key={workout.id}
                workout={workout}
                onToggleComplete={handleToggleWorkout}
                onDelete={handleDeleteWorkout}
              />
            ))}
          </div>
        </div>

        <div className="panel">
          <div className="panel-header">
            <h3>Add workout</h3>
          </div>

          <form className="workout-form" onSubmit={handleWorkoutSubmit}>
            <label>
              Workout title
              <input name="title" value={newWorkout.title} onChange={handleWorkoutChange} placeholder="e.g. Upper Body Blast" />
            </label>

            <label>
              Details
              <textarea
                rows="3"
                name="details"
                value={newWorkout.details}
                onChange={handleWorkoutChange}
                placeholder="Describe your workout plan"
              />
            </label>

            <div className="small-grid">
              <label>
                Calories
                <input type="number" min="0" name="calories" value={newWorkout.calories} onChange={handleWorkoutChange} />
              </label>
              <label>
                Duration (min)
                <input type="number" min="1" name="duration" value={newWorkout.duration} onChange={handleWorkoutChange} />
              </label>
            </div>

            <button type="submit" className="primary-btn full-width">
              Add Workout
            </button>
          </form>
        </div>
      </section>

      <section className="panel exercise-panel">
        <div className="panel-header">
          <h3>Exercise tracker</h3>
        </div>
        <AddExerciseForm onAddExercise={handleAddExercise} />
        <div className="exercise-list compact">
          {exercises.map((exercise) => (
            <div key={exercise.id} className="exercise-item">
              <div className="exercise-item-main">
                <strong>{exercise.name}</strong>
                <span>{exercise.muscleGroup}</span>
              </div>
              <div className="exercise-item-meta">
                <span>{exercise.sets} sets</span>
                <span>{exercise.reps} reps</span>
              </div>
              <div className="exercise-item-actions">
                <button type="button" className="pill-btn" onClick={() => handleToggleExercise(exercise.id)}>
                  {exercise.completed ? 'Completed' : 'Complete'}
                </button>
                <button type="button" className="danger-btn small" onClick={() => handleDeleteExercise(exercise.id)}>
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
