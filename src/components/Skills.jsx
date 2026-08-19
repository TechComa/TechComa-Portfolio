import styles from './Skills.module.css'

const skills = [
  {
    icon: '⚙️',
    name: 'Data Engineering',
    tags: ['ETL / ELT', 'Medallion Architecture', 'Data Quality', 'Data Modeling'],
    accent: 'purple',
  },
  {
    icon: '⚡',
    name: 'Languages & Processing',
    tags: ['Python', 'SQL', 'PySpark', 'pandas'],
    accent: 'cyan',
  },
  {
    icon: '☁️',
    name: 'Cloud Data Platform',
    tags: ['Microsoft Azure', 'Azure Databricks', 'ADLS Gen2', 'Delta Lake', 'Apache Spark'],
    accent: 'pink',
  },
  {
    icon: '📊',
    name: 'Analytics & Development',
    tags: ['Power BI', 'SQL Server', 'MySQL', 'Git', 'GitHub', 'VS Code'],
    accent: 'amber',
  },
]

export default function Skills() {
  return (
    <section className={styles.section} id="skills">
      <div className={styles.inner}>
        <p className={styles.label}>Core toolkit</p>
        <h2 className={styles.title}>Data engineering stack</h2>
        <div className={styles.grid}>
          {skills.map((s) => (
            <div key={s.name} className={`${styles.card} ${styles[s.accent]}`}>
              <span className={styles.icon}>{s.icon}</span>
              <h3 className={styles.cardTitle}>{s.name}</h3>
              <div className={styles.tags}>
                {s.tags.map((t) => <span key={t} className={styles.tag}>{t}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
