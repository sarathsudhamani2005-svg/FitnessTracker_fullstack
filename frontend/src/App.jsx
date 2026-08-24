import { useEffect, useMemo, useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Footer from './components/Footer'
import Dashboard from './pages/Dashboard'
import Workouts from './pages/Workouts'
import Exercises from './pages/Exercises'
import Progress from './pages/Progress'
import Profile from './pages/Profile'
import { getUser, updateUser } from './services/userService'
import { createExercise, deleteExercise, getExercises, updateExercise } from './services/exerciseService'
import { createWorkout, deleteWorkout, getWorkouts, updateWorkout } from './services/workoutService'
import { getProgress } from './services/progressService'
import './App.css'

const USER_ID = 1

function App() {
  const [profile, setProfileState] = useState(null)
  const [exercises, setExercisesState] = useState([])
  const [workouts, setWorkoutsState] = useState([])
  const [progress, setProgress] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    Promise.all([getUser(USER_ID), getExercises(), getWorkouts(USER_ID), getProgress(USER_ID)])
      .then(([user, loadedExercises, loadedWorkouts, loadedProgress]) => {
        setProfileState(user)
        setExercisesState(loadedExercises)
        setWorkoutsState(loadedWorkouts)
        setProgress(loadedProgress)
      })
      .catch(() => setError('Unable to connect to the backend. Start MySQL and Spring Boot, then refresh.'))
      .finally(() => setLoading(false))
  }, [])

  const setProfile = async (nextProfile) => {
    const saved = await updateUser(USER_ID, { ...nextProfile, email: nextProfile.email || 'alex.morgan@example.com' })
    setProfileState(saved)
  }

  const setExercises = async (updater) => {
    const next = updater(exercises)
    setExercisesState(next)
    if (next.length < exercises.length) {
      const removed = exercises.find((item) => !next.some((candidate) => candidate.id === item.id))
      if (removed) await deleteExercise(removed.id)
    } else if (next.length > exercises.length) {
      const added = next.find((item) => !exercises.some((candidate) => candidate.id === item.id))
      const saved = await createExercise(added)
      setExercisesState((current) => [saved, ...current.filter((item) => item.id !== added.id)])
    } else {
      const changed = next.find((item) => {
        const original = exercises.find((candidate) => candidate.id === item.id)
        return original && JSON.stringify(original) !== JSON.stringify(item)
      })
      if (changed) await updateExercise(changed.id, changed)
    }
  }

  const setWorkouts = async (updater) => {
    const next = updater(workouts)
    setWorkoutsState(next)
    if (next.length < workouts.length) {
      const removed = workouts.find((item) => !next.some((candidate) => candidate.id === item.id))
      if (removed) await deleteWorkout(removed.id)
    } else if (next.length > workouts.length) {
      const added = next.find((item) => !workouts.some((candidate) => candidate.id === item.id))
      const saved = await createWorkout({ ...added, userId: USER_ID })
      setWorkoutsState((current) => [saved, ...current.filter((item) => item.id !== added.id)])
    } else {
      const changed = next.find((item) => {
        const original = workouts.find((candidate) => candidate.id === item.id)
        return original && JSON.stringify(original) !== JSON.stringify(item)
      })
      if (changed) await updateWorkout(changed.id, { ...changed, userId: USER_ID })
    }
  }

  const goalSummary = useMemo(() => {
    const completedCount = workouts.filter((workout) => workout.completed).length

    if (profile?.goal === 'Weight Loss') {
      return `Strong progress: ${completedCount} completed sessions are helping your calorie burn and body composition goals.`
    }

    if (profile?.goal === 'Strength') {
      return `Performance trend: your workout plan is building strength and power across the week.`
    }

    if (profile?.goal === 'General Fitness') {
      return `Balanced momentum: your fitness routine is staying consistent and sustainable.`
    }

    return `Muscle-building focus: keep training with quality volume and consistent recovery.`
  }, [profile?.goal, workouts])

  if (loading) return <div className="loading-state">Connecting to FitTrack...</div>
  if (error) return <div className="loading-state error-state">{error}</div>

  return (
    <BrowserRouter>
      <div className="fitness-app">
        <Navbar />

        <div className="app-shell">
          <Sidebar />

          <main className="content">
            <Routes>
              <Route
                path="/"
                element={<Dashboard profile={profile} workouts={workouts} exercises={exercises} goalSummary={goalSummary} />}
              />
              <Route
                path="/workouts"
                element={<Workouts exercises={exercises} setExercises={setExercises} workouts={workouts} setWorkouts={setWorkouts} />}
              />
              <Route path="/exercises" element={<Exercises exercises={exercises} setExercises={setExercises} />} />
              <Route path="/progress" element={<Progress workouts={workouts} profile={profile} progress={progress} />} />
              <Route path="/profile" element={<Profile profile={profile} setProfile={setProfile} />} />
            </Routes>
          </main>
        </div>

        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App
