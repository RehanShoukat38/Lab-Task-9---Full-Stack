import styles from './StatsBar.module.css'

function StatsBar({ profiles }) {
  const total = profiles.length
  const available = profiles.filter((p) => p.isAvailable ?? true).length
  const avgLevel =
    total > 0
      ? Math.round(profiles.reduce((sum, p) => sum + p.level, 0) / total)
      : 0

  const uniqueSkills = new Set(
    profiles.flatMap((p) => p.skills || [])
  ).size

  const stats = [
    { label: 'Total Developers', value: total },
    { label: 'Available Now', value: available },
    { label: 'Average Skill', value: `${avgLevel}%` },
    { label: 'Unique Skills', value: uniqueSkills },
  ]

  return (
    <section className={styles.wrapper} aria-label="Team statistics">
      <div className={styles.grid}>
        {stats.map((item) => (
          <div key={item.label} className={styles.card}>
            <span className={styles.value}>{item.value}</span>
            <span className={styles.label}>{item.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

export default StatsBar
