import { NavLink } from 'react-router-dom'

const links = [
  { label: 'Overview', to: '/' },
  { label: 'Workout Planner', to: '/workouts' },
  { label: 'Exercise Library', to: '/exercises' },
  { label: 'Progress', to: '/progress' },
  { label: 'Profile', to: '/profile' },
]

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-card">
        <p className="sidebar-label">Menu</p>
        <div className="sidebar-links">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) => (isActive ? 'side-link active' : 'side-link')}
            >
              {link.label}
            </NavLink>
          ))}
        </div>
      </div>

      <div className="sidebar-card mini">
        <p className="sidebar-label">Focus</p>
        <h4>Strength & Recovery</h4>
        <span>3 workouts left this week</span>
      </div>
    </aside>
  )
}
