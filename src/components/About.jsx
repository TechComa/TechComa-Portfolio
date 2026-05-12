import styles from './About.module.css'

const stats = [
  { num: '8+', label: 'projects shipped' },
  { num: '2026', label: 'available to start' },
  { num: 'MD', label: 'based / open to remote' },
]

export default function About() {
  return (
    <section className={styles.section} id="about">
      <div className={styles.inner}>
        <div className={styles.layout}>
          <div className={styles.imgSide}>
            {/*Profile photo*/}
            <img 
              src="/Headshotphoto.png"
              alt="Julia Johnson"
            /> 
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

            {/* ✏️ Edit this bio to be your own! */}
            <p className={styles.body}>
              I’m a software developer and data professional with a growing focus in compliance,
              governance, and responsible technology systems. My work combines software engineering,
              backend development, data analytics, and governance-aware problem solving to build solutions
              that are both scalable and trustworthy. Through TechComa.dev, I showcase projects involving
              Python, SQL, APIs, analytics dashboards, machine learning, and data pipelines while exploring areas such as privacy,
              AI governance, healthcare technology, and data integrity. I’m passionate about using technology and data to improve decisions, 
              streamline operations, and support secure, ethical digital systems.
            </p>
            <p className={styles.body}>
              When I'm not coding, you'll find me{' '}
              <strong>Tending to my garden and creating memories with my family</strong>. I'm actively looking
              for roles starting 2026.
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
