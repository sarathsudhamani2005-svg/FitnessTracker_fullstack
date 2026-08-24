import ProgressCard from '../components/ProgressCard'

export default function Progress({ workouts, profile, progress = [] }) {
  const latestProgress = progress[0]
  const totalCalories = latestProgress?.caloriesBurned ?? workouts.reduce((sum, workout) => sum + workout.calories, 0)
  const completedWorkouts = latestProgress?.workoutCount ?? workouts.filter((workout) => workout.completed).length
  const averageDuration = workouts.length ? Math.round(workouts.reduce((sum, workout) => sum + workout.duration, 0) / workouts.length) : 0
  const weeklyActivity = [65, 78, 70, 82, 94, 88, 80]
  const weightProgress = progress.length
    ? [...progress].reverse().map((record) => record.weight)
    : [profile.weight || 68, (profile.weight || 68) - 2, (profile.weight || 68) - 3, (profile.weight || 68) - 1, (profile.weight || 68) - 4, (profile.weight || 68) - 2, profile.weight || 68]

  return (
    <div className="page-shell">
      <div className="page-header">
        <div>
          <p className="eyebrow">Performance</p>
          <h1>Progress Overview</h1>
        </div>
      </div>

      <section className="stats-grid">
        <ProgressCard title="Weight progress" value={`${latestProgress?.weight || profile.weight || 68} kg`} detail="Current recorded weight" tone="primary" />
        <ProgressCard title="Workout count" value={workouts.length} detail="Total sessions logged" tone="success" />
        <ProgressCard title="Calories burned" value={`${totalCalories}`} detail="Across active plans" tone="accent" />
        <ProgressCard title="Completed workouts" value={completedWorkouts} detail="Sessions finished" tone="warning" />
      </section>

      <section className="dashboard-grid">
        <div className="panel">
          <div className="panel-header">
            <h3>Weekly activity</h3>
          </div>
          <div className="bars-chart line-chart" aria-label="Weekly activity bars">
            {weeklyActivity.map((value, index) => (
              <div key={index} className="bar-col">
                <span className="bar activity" style={{ height: `${value}%` }} />
                <small>{['M', 'T', 'W', 'T', 'F', 'S', 'S'][index]}</small>
              </div>
            ))}
          </div>
        </div>

        <div className="panel">
          <div className="panel-header">
            <h3>Progress summary</h3>
          </div>
          <div className="progress-summary">
            <div>
              <span>Avg workout time</span>
              <strong>{averageDuration} min</strong>
            </div>
            <div>
              <span>Current goal</span>
              <strong>{profile.goal || 'General Fitness'}</strong>
            </div>
            <div>
              <span>Weight trend</span>
              <strong>{weightProgress[weightProgress.length - 1] - weightProgress[0] <= 0 ? 'Stable' : 'Improving'}</strong>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
