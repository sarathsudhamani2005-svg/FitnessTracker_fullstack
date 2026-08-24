import { useMemo, useState } from 'react'
import { muscleGroups } from '../data/exercises'
import ExerciseCard from '../components/ExerciseCard'

export default function Exercises({ exercises, setExercises }) {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('All')

  const filteredExercises = useMemo(() => {
    const term = query.trim().toLowerCase()

    return [...exercises].filter((exercise) => {
      const matchesQuery =
        !term ||
        exercise.name.toLowerCase().includes(term) ||
        exercise.description.toLowerCase().includes(term) ||
        exercise.muscleGroup.toLowerCase().includes(term)

      const matchesFilter = filter === 'All' || exercise.muscleGroup === filter
      return matchesQuery && matchesFilter
    })
  }, [exercises, query, filter])

  const handleToggleDone = (id) => {
    setExercises((prev) => prev.map((item) => (item.id === id ? { ...item, completed: !item.completed } : item)))
  }

  const handleDeleteExercise = (id) => {
    setExercises((prev) => prev.filter((item) => item.id !== id))
  }

  return (
    <div className="page-shell">
      <div className="page-header">
        <div>
          <p className="eyebrow">Library</p>
          <h1>Exercise Library</h1>
        </div>
      </div>

      <section className="panel controls-panel">
        <div className="filter-row">
          <input
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by exercise or muscle group"
          />

          <select value={filter} onChange={(event) => setFilter(event.target.value)}>
            <option value="All">All muscle groups</option>
            {muscleGroups.map((group) => (
              <option key={group} value={group}>
                {group}
              </option>
            ))}
          </select>
        </div>
      </section>

      <section className="exercise-grid">
        {filteredExercises.map((exercise) => (
          <ExerciseCard
            key={exercise.id}
            exercise={exercise}
            onToggleDone={handleToggleDone}
            onDelete={handleDeleteExercise}
          />
        ))}
      </section>
    </div>
  )
}
