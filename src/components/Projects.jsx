import styles from './Projects.module.css'

const projects = [
  {
    number: '01',
    category: 'Data Engineering',
    title: 'Healthcare Appointment No-Show ETL + Insights Assistant',
    description:
      'Built a healthcare data pipeline processing 49,000+ appointment records to analyze no-show trends. Cleaned and transformed source data with Python and pandas, created analytics-ready features, and developed an interactive Streamlit experience for exploring results.',
    tags: ['Python', 'pandas', 'ETL', 'Data Quality', 'Streamlit'],
    demo: 'https://techcoma-healthcare-noshow.streamlit.app/',
    github: 'https://github.com/TechComa/healthcare-noshow-etl-ai',
    accent: 'purple',
  },
  {
    number: '02',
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
    number: '03',
    category: 'Software Quality',
    title: 'QA Testing Portfolio',
    description:
      'Created a structured software testing portfolio with test plans, test cases, expected-versus-actual results, execution evidence, and reproducible defect reports for a web application.',
    tags: ['QA', 'Test Cases', 'Defect Reporting', 'Functional Testing'],
    demo: null,
    github: 'https://github.com/TechComa/QA-Test-Plan-AutomationExcercise',
    accent: 'cyan',
  },
  {
    number: '04',
    category: 'Data Analysis',
    title: 'Aircraft Maintenance Log Analyzer',
    description:
      'Used Python and pandas to clean and analyze aircraft engine maintenance records, standardize fields, address missing data, and produce repeatable exploratory analysis for maintenance trends and data-quality review.',
    tags: ['Python', 'pandas', 'Data Cleaning', 'Aviation Data'],
    demo: null,
    github: 'https://github.com/TechComa/aircraft-log-analyzer',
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
