import { useState } from 'react'
import styles from './ContactModal.module.css'

function ContactModal({ profile, onClose }) {
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [sent, setSent] = useState(false)

  if (!profile) return null

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!subject.trim() || !message.trim()) return
    setSent(true)
  }

  return (
    <div className={styles.overlay} onClick={onClose} role="dialog" aria-modal="true">
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.top}>
          <div>
            <h2 className={styles.heading}>Contact {profile.name}</h2>
            <p className={styles.meta}>
              {profile.role} &bull; {profile.email}
            </p>
          </div>
          <button
            type="button"
            className={styles.closeBtn}
            onClick={onClose}
            aria-label="Close modal"
          >
            &times;
          </button>
        </div>

        {sent ? (
          <div className={styles.successBox}>
            <p className={styles.successTitle}>Message sent to {profile.name}</p>
            <p className={styles.successText}>
              A copy has been prepared for <strong>{profile.email}</strong>.
            </p>
            <button type="button" className={styles.primaryBtn} onClick={onClose}>
              Done
            </button>
          </div>
        ) : (
          <form className={styles.form} onSubmit={handleSubmit}>
            <label className={styles.label}>
              <span>Subject</span>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Project inquiry"
                required
              />
            </label>

            <label className={styles.label}>
              <span>Message</span>
              <textarea
                rows="4"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={`Write a quick note to ${profile.name}...`}
                required
              />
            </label>

            <div className={styles.actions}>
              <button type="button" className={styles.cancelBtn} onClick={onClose}>
                Cancel
              </button>
              <button type="submit" className={styles.primaryBtn}>
                Send Message
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}

export default ContactModal
