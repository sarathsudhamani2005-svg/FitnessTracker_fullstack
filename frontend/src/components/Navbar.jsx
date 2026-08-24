import { Link, NavLink } from 'react-router-dom'

const navItems = [
  { label: 'Dashboard', to: '/' },
  { label: 'Workouts', to: '/workouts' },
  { label: 'Exercises', to: '/exercises' },
  { label: 'Progress', to: '/progress' },
  { label: 'Profile', to: '/profile' },
]

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="brand-wrap">
        <div className="brand-mark">F</div>
        <div>
          <span className="brand-title">FitTrack</span>
          <small>Fitness Dashboard</small>
        </div>
      </div>

      <nav className="main-nav" aria-label="Main navigation">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>

      <Link to="/profile" className="nav-cta">
        Update Profile
      </Link>
    </header>
  )
}
