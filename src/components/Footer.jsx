import styles from './Footer.module.css'

const currentYear = new Date().getFullYear() // calculated outside the component

function Footer() {
  return (
    <footer className={styles.footer}>
      <p>&copy; {currentYear} Developer Profiles. Air University Islamabad, CS-301L.</p>
    </footer>
  )
}

export default Footer
