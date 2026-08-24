import { useState } from 'react'

const defaultProfile = {
  name: 'Alex Morgan',
  age: 28,
  height: 176,
  weight: 72,
  goal: 'Muscle Gain',
}

export default function Profile({ profile, setProfile }) {
  const [form, setForm] = useState(profile || defaultProfile)

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: name === 'age' || name === 'height' || name === 'weight' ? Number(value) : value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setProfile(form)
  }

  return (
    <div className="page-shell">
      <div className="page-header">
        <div>
          <p className="eyebrow">Account</p>
          <h1>Profile Settings</h1>
        </div>
      </div>

      <section className="panel profile-panel">
        <form className="profile-form" onSubmit={handleSubmit}>
          <div className="form-grid">
            <label>
              Name
              <input name="name" value={form.name} onChange={handleChange} />
            </label>

            <label>
              Age
              <input type="number" min="1" name="age" value={form.age} onChange={handleChange} />
            </label>

            <label>
              Height (cm)
              <input type="number" min="1" name="height" value={form.height} onChange={handleChange} />
            </label>

            <label>
              Weight (kg)
              <input type="number" min="1" name="weight" value={form.weight} onChange={handleChange} />
            </label>
          </div>

          <label>
            Fitness goal
            <select name="goal" value={form.goal} onChange={handleChange}>
              <option value="Muscle Gain">Muscle Gain</option>
              <option value="Weight Loss">Weight Loss</option>
              <option value="Strength">Strength</option>
              <option value="General Fitness">General Fitness</option>
            </select>
          </label>

          <button type="submit" className="primary-btn full-width">
            Save Profile
          </button>
        </form>
      </section>
    </div>
  )
}
