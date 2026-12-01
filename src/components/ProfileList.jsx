import ProfileCard from './ProfileCard'
import styles from './ProfileList.module.css'

function ProfileList({ profiles, onContact }) {
  if (profiles.length === 0) {
    return (
      <main className={styles.emptyWrap}>
        <p className={styles.emptyText}>No developers match your current filter.</p>
      </main>
    )
  }

  return (
    <main className={styles.grid}>
      {profiles.map((profile) => (
        <ProfileCard
          key={profile.id}
          name={profile.name}
          role={profile.role}
          level={profile.level}
          isAvailable={profile.isAvailable}
          skills={profile.skills}
          email={profile.email}
          onContact={onContact}
        >
          {profile.note && <p className={styles.note}>{profile.note}</p>}
        </ProfileCard>
      ))}
    </main>
  )
}

export default ProfileList
