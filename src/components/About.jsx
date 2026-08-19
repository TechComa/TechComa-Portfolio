import styles from './About.module.css'

const stats = [
  { num: '49K+', label: 'records processed in featured ETL work' },
  { num: 'Azure', label: 'cloud data platform focus' },
  { num: 'MD', label: 'based · open to local & remote roles' },
]

export default function About() {
  return (
    <section className={styles.section} id="about">
      <div className={styles.inner}>
        <div className={styles.layout}>
          <div className={styles.imgSide}>
            <img src="/Headshotphoto.png" alt="Julia Johnson" />
            <div className={styles.profileImage}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" className={styles.photoIcon}>
                <circle cx="12" cy="8" r="4" />
                <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
              </svg>
              <span>Julia Johnson</span>
            </div>
            <div className={`${styles.deco} ${styles.deco1}`}>📊</div>
            <div className={`${styles.deco} ${styles.deco2}`}>⚙️</div>
          </div>

          <div className={styles.textSide}>
            <p className={styles.label}>Who I am</p>
            <h2 className={styles.title}>Software foundation. Data engineering focus.</h2>
            <p className={styles.body}>
              I’m a Software Development graduate focused on data engineering. I build pipelines and analytics solutions using Python, SQL, PySpark, Azure, and Databricks, with an emphasis on transforming raw data into reliable, decision-ready information.
            </p>
            <p className={styles.body}>
              My software-development background shapes how I approach data systems: maintainable code, data quality, clear documentation, and business-focused design. I’m especially interested in ETL/ELT pipelines, cloud data platforms, operational analytics, and data-intensive work supporting aerospace, defense, government, and other mission-driven organizations.
            </p>
            <p className={styles.body}>
              Outside of technology, I enjoy <strong>tending to my garden and creating memories with my family</strong>. I’m actively pursuing data engineering, data platform, analytics engineering, and related technical opportunities.
            </p>

            <div className={styles.stats}>
              {stats.map((s) => (
                <div key={s.label} className={styles.stat}>
                  <div className={styles.statNum}>{s.num}</div>
                  <div className={styles.statLabel}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
