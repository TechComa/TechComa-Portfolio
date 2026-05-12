import styles from './Skills.module.css'

const skills = [
  {
    icon: '⚡',
    name: 'Languages',
    tags: ['Python', 'Java', 'C#', 'SQL'],
    accent: 'purple',
  },
  {
    icon: '🔷',
    name: 'Big Data',
    tags: ['Apache Spark', 'Kafka', 'Airflow', 'Machine Learning'],
    accent: 'cyan',
  },
  {
    icon: '🌐',
    name: 'Frontend',
    tags: ['React', 'Next.js', 'TypeScript', 'Tailwind'],
    accent: 'pink',
  },
  {
    icon: '☁️',
    name: 'Cloud & Storage',
    tags: ['AWS', 'GCP', 'MySQL', 'PostgreSQL'],
    accent: 'amber',
  },
]

export default function Skills() {
  return (
    <section className={styles.section} id="skills">
      <div className={styles.inner}>
        <p className={styles.label}>Toolkit</p>
        <h2 className={styles.title}>Skills & technologies</h2>
        <div className={styles.grid}>
          {skills.map((s) => (
            <div key={s.name} className={`${styles.card} ${styles[s.accent]}`}>
              <span className={styles.icon}>{s.icon}</span>
              <h3 className={styles.cardTitle}>{s.name}</h3>
              <div className={styles.tags}>
                {s.tags.map((t) => (
                  <span key={t} className={styles.tag}>{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
