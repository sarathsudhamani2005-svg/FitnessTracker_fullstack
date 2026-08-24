import { Link } from 'react-router-dom'
import ProgressCard from '../components/ProgressCard'

const weeklyProgress = [54, 72, 68, 90, 76, 88, 95]

export default function Dashboard({ profile, workouts, exercises, goalSummary }) {
  const totalWorkouts = workouts.length
  const caloriesBurned = workouts.reduce((sum, workout) => sum + workout.calories, 0)
  const totalDuration = workouts.reduce((sum, workout) => sum + workout.duration, 0)
  const currentWeight = profile.weight || 68
  const completed = workouts.filter((item) => item.completed).length

  return (
    <div className="page-shell">
      <div className="page-header">
        <div>
          <p className="eyebrow">Welcome back</p>
          <h1>Hello, {profile.name || 'Athlete'}!</h1>
        </div>
        <div className="header-actions">
          <Link to="/workouts" className="primary-btn">
            + New Workout
          </Link>
        </div>
      </div>

      <section className="hero-panel">
        <div>
          <p className="eyebrow">Today&apos;s overview</p>
          <h2>Today&apos;s workout summary</h2>
          <p className="hero-text">
            You have completed {completed} sessions and are on track for a strong, consistent week.
          </p>
        </div>
        <div className="hero-badges">
          <span>Goal: {profile.goal || 'General Fitness'}</span>
          <span>{exercises.length} exercises</span>
        </div>
      </section>

      <section className="stats-grid">
        <ProgressCard title="Total workouts" value={totalWorkouts} detail="Across your active routines" tone="primary" />
        <ProgressCard title="Calories burned" value={`${caloriesBurned}`} detail="Based on recent sessions" tone="success" />
        <ProgressCard title="Workout duration" value={`${totalDuration} min`} detail="Total logged time" tone="accent" />
        <ProgressCard title="Current weight" value={`${currentWeight} kg`} detail="Latest profile update" tone="warning" />
      </section>

      <section className="dashboard-grid">
        <div className="panel">
          <div className="panel-header">
            <h3>Weekly progress</h3>
          </div>
          <div className="bars-chart" aria-label="Weekly activity chart">
            {weeklyProgress.map((value, index) => (
              <div key={index} className="bar-col">
                <span className="bar" style={{ height: `${value}%` }} />
                <small>{['M', 'T', 'W', 'T', 'F', 'S', 'S'][index]}</small>
              </div>
            ))}
          </div>
        </div>

        <div className="panel">
          <div className="panel-header">
            <h3>Quick actions</h3>
          </div>

          <div className="quick-actions">
            <Link to="/workouts" className="quick-btn">Log workout</Link>
            <Link to="/exercises" className="quick-btn">Browse library</Link>
            <Link to="/progress" className="quick-btn">View progress</Link>
            <Link to="/profile" className="quick-btn">Edit profile</Link>
          </div>
        </div>
      </section>

      <section className="goal-panel">
        <div>
          <p className="eyebrow">Performance</p>
          <h3>{goalSummary}</h3>
        </div>
      </section>
    </div>
  )
}
