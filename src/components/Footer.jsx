import styles from './Footer.module.css'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className={styles.footer}>
      <div className={styles.logoWrap}>
        <div className={styles.logoIcon}>TC</div>
        <span className={styles.logoText}>
          Tech<span className={styles.logoPurple}>Coma</span>.dev
        </span>
      </div>

      <p className={styles.copy}>
        Designed & built by Julia Johnson · {year}
      </p>
    </footer>
  )
}
