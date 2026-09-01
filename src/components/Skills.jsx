import styles from './Skills.module.css'

const skills = [
  {
    icon: '⚡',
    name: 'Languages',
    tags: ['Python', 'C#', 'JavaScript', 'SQL'],
    accent: 'purple',
  },
  {
    icon: '🔷',
    name: 'Data Engineering',
    tags: ['PySpark', 'pandas', 'ETL/ELT', 'Delta Lake', 'Data Quality'],
    accent: 'cyan',
  },
  {
    icon: '🌐',
    name: 'Software & APIs',
    tags: ['React', 'FastAPI', 'REST APIs', 'Node/Express', 'Git/GitHub'],
    accent: 'pink',
  },
  {
    icon: '☁️',
    name: 'Cloud & Databases',
    tags: ['Azure Databricks', 'ADLS Gen2', 'Power BI', 'PostgreSQL', 'MySQL', 'SQL Server'],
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
