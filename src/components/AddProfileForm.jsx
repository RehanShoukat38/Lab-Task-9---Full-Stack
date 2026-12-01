import { useState } from 'react'
import styles from './AddProfileForm.module.css'

const initialForm = {
  name: '',
  role: '',
  level: 70,
  skills: '',
  email: '',
  isAvailable: true,
}

function AddProfileForm({ onAddProfile }) {
  const [isOpen, setIsOpen] = useState(false)
  const [form, setForm] = useState(initialForm)

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.role.trim() || !form.email.trim()) return

    const parsedSkills = form.skills
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)

    onAddProfile({
      id: Date.now(),
      name: form.name.trim(),
      role: form.role.trim(),
      level: Number(form.level),
      isAvailable: form.isAvailable,
      skills: parsedSkills,
      email: form.email.trim(),
    })

    setForm(initialForm)
    setIsOpen(false)
  }

  return (
    <section className={styles.wrapper}>
      <div className={styles.headerRow}>
        <div>
          <h2 className={styles.title}>Developer Directory</h2>
          <p className={styles.subtitle}>Browse team members or add a new developer profile</p>
        </div>
        <button
          type="button"
          className={styles.toggleBtn}
          onClick={() => setIsOpen((prev) => !prev)}
        >
          {isOpen ? 'Close Form' : '+ Add Developer'}
        </button>
      </div>

      {isOpen && (
        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.grid}>
            <label className={styles.field}>
              <span>Full Name *</span>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="e.g. Zainab Ali"
                required
              />
            </label>

            <label className={styles.field}>
              <span>Role *</span>
              <input
                type="text"
                name="role"
                value={form.role}
                onChange={handleChange}
                placeholder="e.g. React Developer"
                required
              />
            </label>

            <label className={styles.field}>
              <span>Email *</span>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="zainab@example.com"
                required
              />
            </label>

            <label className={styles.field}>
              <span>Skills (comma separated)</span>
              <input
                type="text"
                name="skills"
                value={form.skills}
                onChange={handleChange}
                placeholder="React, CSS, Node.js"
              />
            </label>

            <label className={styles.field}>
              <span>Skill Level: {form.level}%</span>
              <input
                type="range"
                name="level"
                min="10"
                max="100"
                value={form.level}
                onChange={handleChange}
              />
            </label>

            <label className={styles.checkboxField}>
              <input
                type="checkbox"
                name="isAvailable"
                checked={form.isAvailable}
                onChange={handleChange}
              />
              <span>Available for new projects</span>
            </label>
          </div>

          <div className={styles.actions}>
            <button type="submit" className={styles.submitBtn}>
              Save Profile
            </button>
          </div>
        </form>
      )}
    </section>
  )
}

export default AddProfileForm
