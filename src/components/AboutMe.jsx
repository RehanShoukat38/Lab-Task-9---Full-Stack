import styles from './AboutMe.module.css'

// ---- Values calculated OUTSIDE the component function ----
const name = 'Rehan Shoukat'
const department = 'Computer Science'
const semester = 6
const startYear = 2023
const isOpenToWork = true // change to false to hide the "Open to work" message
const skills = ['HTML', 'CSS', 'JavaScript', 'React', 'Git']

const today = new Date().toLocaleDateString()
const hour = new Date().getHours()

function formatName(fullName) {
  return fullName.toUpperCase()
}

// Inline style object with camelCase properties
const noteStyle = {
  backgroundColor: '#f0fdf4',
  color: '#166534',
  border: '1px solid #bbf7d0',
  padding: '9px 13px',
  borderRadius: '8px',
  fontSize: '0.9rem',
}

function AboutMe() {
  return (
    <>
      {/* JSX comment: this section demonstrates Task 2 */}
      <section className={styles.about}>
        <div className={styles.headerRow}>
          <h2>About Me</h2>
          {/* Logical AND */}
          {isOpenToWork && <span className={styles.open}>Open to work</span>}
        </div>

        {/* Ternary expression */}
        <p className={styles.greeting}>
          {hour < 12 ? 'Good morning' : 'Good afternoon'}, I am{' '}
          <strong>{formatName(name)}</strong>.
        </p>

        {/* Variables and calculation */}
        <div className={styles.infoGrid}>
          <p><strong>Department:</strong> {department}</p>
          <p><strong>Semester:</strong> {semester}</p>
          <p><strong>Expected graduation:</strong> {startYear + 4}</p>
          <p><strong>Today:</strong> {today}</p>
        </div>

        <h3>My Skills</h3>
        <ul>
          {skills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>

        <p style={noteStyle}>This note is styled with an inline style object.</p>
      </section>
    </>
  )
}

export default AboutMe
