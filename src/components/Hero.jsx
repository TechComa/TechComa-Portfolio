import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section className={styles.hero} id="hero">
      <div className={`${styles.blob} ${styles.blob1}`} />
      <div className={`${styles.blob} ${styles.blob2}`} />
      <div className={`${styles.blob} ${styles.blob3}`} />

      <div className={`${styles.content} ${styles.visible}`}>
        <div className={styles.tag}>
          <span className={styles.dot} />
          Open to data engineering & data platform opportunities · 2026
        </div>

        <h1 className={styles.headline}>
          <span className={styles.gradName}>Julia Johnson</span><br />
          Data Engineer
        </h1>

        <p className={styles.sub}>
          Building reliable data pipelines that transform raw data into decision-ready information.
          Focused on cloud data engineering, ETL/ELT, data quality, and analytics-ready platforms.
        </p>

        <p className={styles.sub}>
          <strong>Python · SQL · PySpark · Azure · Databricks · Delta Lake</strong>
        </p>

        <div className={styles.cta}>
          <a href="#work" className={styles.btnPrimary}>Explore projects</a>
          <a href="/TechComa_Resume.pdf" className={styles.btnOutline} target="_blank" rel="noopener noreferrer">
            View resume ↗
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
