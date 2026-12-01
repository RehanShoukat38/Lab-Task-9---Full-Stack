import SkillList from './SkillList'
import styles from './ProfileCard.module.css'

function ProfileCard({
  name,
  role,
  level,
  isAvailable = true,
  skills = [],
  email,
  onContact,
  children,
}) {
  // Conditional class names: two classes combined
  const cardClass = `${styles.card} ${isAvailable ? styles.available : styles.unavailable}`

  // Initials for the avatar, e.g. "Ali Raza" -> "AR"
  const initials = name
    .split(' ')
    .map((word) => word[0])
    .join('')
    .slice(0, 2)

  return (
    <article className={cardClass}>
      <div className={styles.top}>
        <div className={styles.avatar}>{initials}</div>
        <div>
          <h2 className={styles.name}>{name}</h2>
          <p className={styles.role}>{role}</p>
        </div>
      </div>

      {!isAvailable && <p className={styles.badge}>Not available</p>}

      {/* Inline style: width depends on the level prop */}
      <div className={styles.barTrack}>
        <div className={styles.barFill} style={{ width: `${level}%` }} />
      </div>
      <p className={styles.levelText}>Skill level: {level}%</p>

      <SkillList skills={skills} />

      <p className={styles.email}>{email}</p>

      {/* children prop */}
      {children}

      <button
        className={styles.button}
        onClick={() => onContact(name)}
        disabled={!isAvailable}
      >
        Contact
      </button>
    </article>
  )
}

export default ProfileCard
