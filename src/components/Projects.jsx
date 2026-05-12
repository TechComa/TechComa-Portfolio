import styles from './Projects.module.css'

// ✏️ EDIT THIS ARRAY to update your projects
const projects = [
  {
    number: '01',
    category: 'Data Engineering',
    title: 'Healthcare Appointment No Show ETL + Insights Assistant',
    description:
      'Built a healthcare data pipeline processing 49,000+ appointment records to analyze no show trends. Designed an ETL workflow using Python and pandas, created feature engineered datasets, and developed a live interactive dashboard with an AI assistant for natural language insights.',
    tags: ['Python', 'pandas', 'ETL', 'Healthcare Analytics', 'LLM Assistant'],
    demo: 'https://techcoma-healthcare-noshow.streamlit.app/',     // ← replace with live URL
    github: 'https://github.com/TechComa/healthcare-noshow-etl-ai',   // ← replace with GitHub URL
    accent: 'purple',
  },
  {
    number: '02',
    category: 'Software Development',
    title: 'BioAI DNA Sequence Analyzer',
    description:
      'Built a full-stack DNA analysis tool that validates DNA sequences, calculates GC content, analyzes k-mer frequency patterns, and flags possible sequence anomalies. Designed the project with a FastAPI backend and React frontend to demonstrate data analysis, backend development, and scientific computing fundamentals.',
    tags: ['Python', 'FastAPI', 'React', 'Bioinformatics Logic'],
    demo: '#',
    github: '#',
    accent: 'pink',
  },
  {
    number: '03',
    category: 'Data Engineering',
    title: 'Automated ETL Pipeline',
    description:
      'Scheduled data pipeline using Airflow and dbt to pull from multiple APIs into a BigQuery warehouse, with automated data quality testing.',
    tags: ['Airflow', 'dbt', 'BigQuery', 'Python'],
    demo: '#',
    github: '#',
    accent: 'cyan',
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
              <div className={styles.links}>
                <a
                  href={p.demo}
                  className={styles.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  ↗ Live demo
                </a>
                <a
                  href={p.github}
                  className={styles.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  ⌥ GitHub
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
