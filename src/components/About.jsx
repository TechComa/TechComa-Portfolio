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
              I’m a software development graduate focused on data engineering, backend development, analytics,
              and data quality. I build projects that move data from raw inputs to reliable, usable outputs using
              Python, SQL, APIs, relational databases, and cloud data platforms. My portfolio includes ETL pipelines,
              data validation workflows, software testing deliverables, database-backed applications, and analytics
              projects designed around real business and operational questions.
            </p>
            <p className={styles.body}>
              I’m especially interested in entry-level data engineering, data integration, software development,
              QA/testing, and technical analyst roles where I can contribute strong problem solving, documentation,
              and hands-on development skills. When I'm not coding, you'll find me{' '}
              <strong>tending to my garden and creating memories with my family</strong>.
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
