import { MoonIcon } from './icons/Icons.jsx'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.footerInner}`}>
        <span className={styles.brand}>
          <MoonIcon className={styles.brandIcon} />
          Lumiere
        </span>
        <span>Catálogo e disponibilidade em streaming via TMDB.</span>
      </div>
    </footer>
  )
}
