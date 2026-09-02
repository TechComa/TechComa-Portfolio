import styles from './About.module.css'

const stats = [
  { num: '4+', label: 'featured projects' },
  { num: '2026', label: 'available to start' },
  { num: 'MD', label: 'based / open to DMV' },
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
            <div className={`${styles.deco} ${styles.deco2}`}>🚀</div>
          </div>

          <div className={styles.textSide}>
            <p className={styles.label}>Who I am</p>
            <h2 className={styles.title}>About me</h2>

            <p className={styles.body}>
              I’m a software developer and data professional focused on data engineering, analytics, backend development, and data quality.
              My work includes building end to end pipelines, validating and transforming operational data, and developing APIs, creating analytics ready datasets, and 
              designing systems that support reliable decisions. 
            </p>
            <p className={styles.body}>
              Through TechComa.dev, I showchase projects using Python, SQL, PySPark, Azure Databricks, Delta Lake, FastAPI, PostgreSQL, Power BI,
              and software testing. I'm actively pursuing opportunities in data engineering, data integration,  software development, technical analysis,
              and quality focused technology roles.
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
