import styles from './Projects.module.css'

const projects = [
  {
    number: '01',
    category: 'Data Engineering',
    title: 'FleetReady — Aviation Data Engineering Platform',
    description:
      'Built an end-to-end aviation data pipeline processing 40,875 synthetic operational records through Bronze, Silver, and Gold layers in Azure Databricks. Used PySpark, Delta Lake, and Unity Catalog to validate, transform, and model aircraft, flight, maintenance, and parts data for fleet readiness, downtime, component reliability, and inventory risk analysis.',
    tags: ['Azure Databricks', 'PySpark', 'Delta Lake', 'Unity Catalog', 'SQL', 'Data Quality'],
    demo: null,
    github: 'https://github.com/TechComa/fleetready-data-engineering',
    accent: 'purple',
  },
  {
    number: '02',
    category: 'Data Engineering',
    title: 'Healthcare Appointment No-Show ETL + Insights Assistant',
    description:
      'Built a healthcare data pipeline processing 49,000+ appointment records to analyze no-show trends. Cleaned and transformed source data with Python and pandas, created analytics-ready features, and developed an interactive Streamlit experience for exploring results.',
    tags: ['Python', 'pandas', 'ETL', 'Data Quality', 'Streamlit'],
    demo: 'https://techcoma-healthcare-noshow.streamlit.app/',
    github: 'https://github.com/TechComa/healthcare-noshow-etl-ai',
    accent: 'cyan',
  },
  {
    number: '03',
    category: 'Software Development',
    title: 'BioAI DNA Sequence Analyzer',
    description:
      'Developed a full-stack DNA analysis application with a FastAPI backend, React interface, PostgreSQL persistence, sequence validation, GC-content analysis, k-mer frequency analysis, and anomaly-oriented processing.',
    tags: ['Python', 'FastAPI', 'React', 'PostgreSQL', 'REST API'],
    demo: null,
    github: null,
    accent: 'pink',
  },
  {
    number: '04',
    category: 'Software Quality',
    title: 'QA Testing Portfolio',
    description:
      'Created a structured software testing portfolio with test plans, test cases, expected-versus-actual results, execution evidence, and reproducible defect reports for a web application.',
    tags: ['QA', 'Test Cases', 'Defect Reporting', 'Functional Testing'],
    demo: null,
    github: 'https://github.com/TechComa/QA-Test-Plan-AutomationExcercise',
    accent: 'purple',
  },
]

export default function Projects() {
  return (
    <section className={styles.section} id="work">
      <div className={styles.inner}>
        <p className={styles.label}>Selected work</p>
        <h2 className={styles.title}>Projects</h2>
        <div className={styles.grid}>
          {projects.map((p) => (
            <article key={p.number} className={`${styles.card} ${styles[p.accent]}`}>
              <div className={styles.accentBar} />
              <p className={styles.cardMeta}>
                {p.number} — {p.category}
              </p>
              <h3 className={styles.cardTitle}>{p.title}</h3>
              <p className={styles.cardDesc}>{p.description}</p>
              <div className={styles.tags}>
                {p.tags.map((t) => (
                  <span key={t} className={styles.tag}>{t}</span>
                ))}
              </div>
              {(p.demo || p.github) && (
                <div className={styles.links}>
                  {p.demo && (
                    <a href={p.demo} className={styles.link} target="_blank" rel="noopener noreferrer">
                      ↗ Live demo
                    </a>
                  )}
                  {p.github && (
                    <a href={p.github} className={styles.link} target="_blank" rel="noopener noreferrer">
                      ⌥ GitHub
                    </a>
                  )}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
