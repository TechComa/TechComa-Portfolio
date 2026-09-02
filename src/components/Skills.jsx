import styles from './Skills.module.css'

const skills = [
  {
    icon: '⚡',
    name: 'Languages',
    tags: ['Python', 'SQL', 'C#', 'JavaScript'],
    accent: 'purple',
  },
  {
    icon: '◆',
    name: 'Data Engineering',
    tags: [
      'PySpark',
      'pandas',
      'ETL/ELT',
      'Delta Lake',
      'Medallion Architecture',
      'Data Quality',
    ],
    accent: 'cyan',
  },
  {
    icon: '☁',
    name: 'Cloud & Analytics',
    tags: [
      'Azure Databricks',
      'ADLS Gen2',
      'Unity Catalog',
      'Power BI',
    ],
    accent: 'amber',
  },
  {
    icon: '🌐',
    name: 'Software & Databases',
    tags: [
      'FastAPI',
      'React',
      'REST APIs',
      'PostgreSQL',
      'MySQL',
      'SQL Server',
      'Git/GitHub',
    ],
    accent: 'pink',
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
