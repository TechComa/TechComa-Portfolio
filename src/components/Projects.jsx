import styles from './Projects.module.css'

const projects = [
  {
    number: '01',
    category: 'FLAGSHIP · Cloud Data Engineering',
    title: 'FleetReady — Aircraft Maintenance & Readiness Data Platform',
    description:
      'An end-to-end Azure Databricks pipeline designed around aircraft operations, maintenance, component reliability, and parts inventory. FleetReady uses a Bronze/Silver/Gold medallion architecture to turn synthetic aviation data into analytics-ready readiness, downtime, reliability, and supply-chain metrics. Currently in active development for the September 2026 portfolio release.',
    tags: ['Azure', 'Databricks', 'PySpark', 'Delta Lake', 'ADLS Gen2', 'SQL'],
    demo: null,
    github: 'https://github.com/TechComa/fleetready-data-engineering',
    accent: 'purple',
  },
  {
    number: '02',
    category: 'Data Engineering · Analytics',
    title: 'Healthcare Appointment No-Show ETL + Insights Assistant',
    description:
      'Built a healthcare ETL workflow processing 49,000+ appointment records with Python and pandas, creating cleaned and feature-engineered datasets for no-show analysis plus an interactive analytics experience with natural-language insights.',
    tags: ['Python', 'pandas', 'ETL', 'Data Quality', 'Analytics'],
    demo: 'https://techcoma-healthcare-noshow.streamlit.app/',
    github: 'https://github.com/TechComa/healthcare-noshow-etl-ai',
    accent: 'cyan',
  },
  {
    number: '03',
    category: 'Aviation Data Analytics',
    title: 'Aircraft Engine Maintenance Log Analyzer',
    description:
      'Python and pandas analysis of aircraft engine maintenance records focused on data cleaning, missing-value handling, exploratory analysis, and identifying maintenance patterns. This project established the analytical foundation expanded by FleetReady.',
    tags: ['Python', 'pandas', 'Data Cleaning', 'EDA', 'Aviation'],
    demo: null,
    github: 'https://github.com/TechComa/aircraft-log-analyzer',
    accent: 'pink',
  },
]

export default function Projects() {
  return (
    <section className={styles.section} id="work">
      <div className={styles.inner}>
        <p className={styles.label}>Selected work</p>
        <h2 className={styles.title}>Data projects with business context</h2>
        <div className={styles.grid}>
          {projects.map((p) => (
            <article key={p.number} className={`${styles.card} ${styles[p.accent]}`}>
              <div className={styles.accentBar} />
              <p className={styles.cardMeta}>{p.number} — {p.category}</p>
              <h3 className={styles.cardTitle}>{p.title}</h3>
              <p className={styles.cardDesc}>{p.description}</p>
              <div className={styles.tags}>
                {p.tags.map((t) => <span key={t} className={styles.tag}>{t}</span>)}
              </div>
              <div className={styles.links}>
                {p.demo && <a href={p.demo} className={styles.link} target="_blank" rel="noopener noreferrer">↗ Live demo</a>}
                {p.github && <a href={p.github} className={styles.link} target="_blank" rel="noopener noreferrer">⌥ GitHub</a>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
