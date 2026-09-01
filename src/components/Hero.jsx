import { useEffect, useState } from 'react'
import styles from './Hero.module.css'

export default function Hero() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100)
    return () => clearTimeout(t)
  }, [])

  return (
    <section className={styles.hero} id="hero">
      <div className={`${styles.blob} ${styles.blob1}`} />
      <div className={`${styles.blob} ${styles.blob2}`} />
      <div className={`${styles.blob} ${styles.blob3}`} />

      <div className={`${styles.content} ${visible ? styles.visible : ''}`}>
        <div className={styles.tag}>
          <span className={styles.dot} />
          Available for roles · 2026
        </div>

        <h1 className={styles.headline}>
          Hi, I'm{' '}
          <span className={styles.gradName}>Julia Johnson</span>{' '}
          —<br />
          welcome to{' '}
          <span className={styles.domainBadge}>
            TechComa<span className={styles.tld}>.dev</span>
          </span>
        </h1>

        <p className={styles.sub}>
          B.S. Software Development graduate focused on <strong>data engineering, software development,
          analytics, and data quality</strong>. I build practical pipelines, APIs, database-backed applications,
          and testing solutions with Python, SQL, Azure Databricks, and modern development tools.
        </p>

        <div className={styles.cta}>
          <a href="#work" className={styles.btnPrimary} onClick={(e) => { e.preventDefault(); document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' }) }}>
            View my work
          </a>
          <a href="/TechComa_Resume.pdf" className={styles.btnOutline} target="_blank" rel="noopener noreferrer">
            Download resume ↗
          </a>
        </div>
      </div>

      <div className={styles.scrollIndicator}>
        <div className={styles.scrollLine} />
        <span>scroll</span>
      </div>
    </section>
  )
}
