import { useState } from 'react'
import { muscleGroups } from '../data/exercises'

const emptyForm = {
  name: '',
  muscleGroup: 'Chest',
  difficulty: 'Beginner',
  sets: 3,
  reps: 10,
  weight: 0,
  duration: 20,
  description: '',
}

export default function AddExerciseForm({ onAddExercise }) {
  const [form, setForm] = useState(emptyForm)

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: name === 'sets' || name === 'reps' || name === 'weight' || name === 'duration' ? Number(value) : value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!form.name.trim()) return

    onAddExercise({
      id: crypto.randomUUID(),
      name: form.name.trim(),
      muscleGroup: form.muscleGroup,
      difficulty: form.difficulty,
      sets: form.sets,
      reps: form.reps,
      weight: form.weight,
      duration: form.duration,
      description: form.description.trim() || 'Great addition to your training routine.',
      completed: false,
    })

    setForm(emptyForm)
  }

  return (
    <form className="exercise-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <label>
          Exercise name
          <input name="name" value={form.name} onChange={handleChange} placeholder="e.g. Incline Press" />
        </label>

        <label>
          Muscle group
          <select name="muscleGroup" value={form.muscleGroup} onChange={handleChange}>
            {muscleGroups.map((group) => (
              <option key={group} value={group}>
                {group}
              </option>
            ))}
          </select>
        </label>

        <label>
          Difficulty
          <select name="difficulty" value={form.difficulty} onChange={handleChange}>
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>
        </label>

        <label>
          Sets
          <input type="number" min="1" name="sets" value={form.sets} onChange={handleChange} />
        </label>

        <label>
          Reps
          <input type="number" min="1" name="reps" value={form.reps} onChange={handleChange} />
        </label>

        <label>
          Weight (kg)
          <input type="number" min="0" name="weight" value={form.weight} onChange={handleChange} />
        </label>

        <label>
          Duration (min)
          <input type="number" min="1" name="duration" value={form.duration} onChange={handleChange} />
        </label>
      </div>

      <label>
        Description
        <textarea
          name="description"
          rows="3"
          value={form.description}
          onChange={handleChange}
          placeholder="Short description of the exercise"
        />
      </label>

      <button type="submit" className="primary-btn full-width">
        Add Exercise
      </button>
    </form>
  )
}
