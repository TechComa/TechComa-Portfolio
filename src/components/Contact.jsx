import styles from './Contact.module.css'

const socials = [
  { label: 'GitHub', href: 'https://github.com/TechComa' },       // ← add your GitHub username
  { label: 'LinkedIn', href: 'https://linkedin.com/in/techcoma' }, // ← add your LinkedIn
  { label: 'Resume', href: 'public/TechComa_Resume.pdf' },
]

export default function Contact() {
  return (
    <section className={styles.section} id="contact">
      <div className={styles.inner}>
        <p className={styles.label}>Get in touch</p>
        <h2 className={styles.title}>Let's work together</h2>

        <div className={styles.card}>
          <div className={styles.glow} />
          <p className={styles.body}>
            I'm currently open to full-time roles 
            Whether you're a recruiter, fellow engineer, or just
            curious — my inbox is always open.
          </p>

          {/* ✏️ Replace with your real email */}
          <a href="mailto: johnsonjulia198@yahoo.com" className={styles.email}>
            johnsonjulia198@yahoo.com
          </a>

          <div className={styles.socials}>
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                className={styles.socialBtn}
                target="_blank"
                rel="noopener noreferrer"
              >
                {s.label} ↗
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
