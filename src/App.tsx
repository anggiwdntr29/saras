import { useEffect, useId, useState } from 'react'
import { flushSync } from 'react-dom'
import { ABOUT, BRAND, CONTACT, EXPERTISE, HERO, HIGHLIGHTS, IMAGES, LOCATION, NAME, NAV, RESUME, SITE_TAGLINE } from './constants/site'
import { EXPERIENCES } from './constants/experience'
import { COURSES, EDUCATION } from './constants/education'

function AboutText() {
  const [open, setOpen] = useState(false)
  const panelId = useId()
  const [first, ...rest] = ABOUT
  return (
    <>
      <p>{first}</p>
      <div id={panelId} className={`about-more${open ? ' is-open' : ''}`} inert={!open}>
        <div className="about-more-inner">
          {rest.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </div>
      <button
        type="button"
        className="read-more"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen(!open)}
      >
        {open ? 'Read less' : 'Read more'}
        <span className="read-more-arrow" aria-hidden="true">↓</span>
      </button>
    </>
  )
}

const SECTION_IDS = NAV.map((n) => n.id)

function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState('')
  useEffect(() => {
    const update = () => {
      const offset = 120 // sticky header + breathing room
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
      let current = ''
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= offset) current = id
      }
      setActive(atBottom ? ids[ids.length - 1] : current)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [ids])
  return active
}

type Theme = 'light' | 'dark'

function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(() =>
    document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light',
  )
  const apply = (next: Theme) => {
    document.documentElement.dataset.theme = next
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next === 'dark' ? '#1e1318' : '#FFFFFF')
    try { localStorage.setItem('theme', next) } catch { /* ignore */ }
    setTheme(next)
  }
  const toggle = () => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark'
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!document.startViewTransition || reduce) return apply(next)
    // Wipe the new theme in from left to right.
    const t = document.startViewTransition(() => flushSync(() => apply(next)))
    t.ready.then(() => {
      document.documentElement.animate(
        { clipPath: ['inset(0 100% 0 0)', 'inset(0 0 0 0)'] },
        { duration: 800, easing: 'cubic-bezier(.65,0,.35,1)', pseudoElement: '::view-transition-new(root)' },
      )
    }).catch(() => {})
  }
  const dark = theme === 'dark'
  return (
    <button type="button" className="theme-btn" onClick={toggle} aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {dark ? (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
          </>
        ) : (
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
        )}
      </svg>
    </button>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  const active = useActiveSection(SECTION_IDS)
  return (
    <header className="site-header">
      <div className="container header-row">
        <a href="#top" className="brand" onClick={() => setOpen(false)}>
          {BRAND}
        </a>
        <div className="header-right">
          <nav id="site-nav" aria-label="Main" className={`nav ${open ? 'is-open' : ''}`}>
            <ul>
              {NAV.map((n) => (
                <li key={n.id}>
                  <a
                    href={`#${n.id}`}
                    aria-current={active === n.id ? 'true' : undefined}
                    onClick={() => setOpen(false)}
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <ThemeToggle />
          <button
            type="button"
            className="menu-btn"
            aria-expanded={open}
            aria-controls="site-nav"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>
    </header>
  )
}

function MoreResponsibilities({ items, company }: { items: string[]; company: string }) {
  const [open, setOpen] = useState(false)
  const id = useId()
  return (
    <div className="more">
      <div id={id} className={`collapse ${open ? 'is-open' : ''}`} inert={!open}>
        <div>
          <ul className="bullets">
            {items.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </div>
      </div>
      <button type="button" className="more-toggle" aria-expanded={open} aria-controls={id} onClick={() => setOpen((o) => !o)}>
        {open ? 'Hide responsibilities' : `Show ${items.length} more responsibilities`}
        <span className="sr-only"> at {company}</span>
        <span aria-hidden="true" className="more-icon">
          {open ? '\u2212' : '+'}
        </span>
      </button>
    </div>
  )
}

function Placeholder({ label, ratio }: { label: string; ratio: string }) {
  return (
    <div className="placeholder" role="img" aria-label={`Placeholder: ${label}`} style={{ aspectRatio: ratio }}>
      <span>[ {label} ]</span>
    </div>
  )
}

function SectionHead({ num, id, title }: { num: string; id: string; title: string }) {
  return (
    <div className="section-head">
      <span className="section-num" aria-hidden="true">
        {num}
      </span>
      <h2 id={id}>{title}</h2>
    </div>
  )
}

export default function App() {
  const { portrait } = IMAGES
  const channels = [
    CONTACT.email && { label: 'Email', text: CONTACT.email, href: `mailto:${CONTACT.email}` },
    CONTACT.linkedin && { label: 'LinkedIn', text: CONTACT.linkedin.replace(/^https?:\/\/(www\.)?/, ''), href: CONTACT.linkedin },
  ].filter(Boolean) as { label: string; text: string; href: string }[]

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <section id="top" className="hero container" aria-labelledby="hero-title">
          <div className="hero-text">
            <p className="eyebrow">{SITE_TAGLINE}</p>
            <h1 id="hero-title">{HERO.headline}</h1>
            <p className="lead">{HERO.intro}</p>
            <ul className="facts">
              {HERO.facts.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <a className="resume-link" href={RESUME.href} download>
              {RESUME.label}
              <span aria-hidden="true"> ↓</span>
            </a>
          </div>
          <figure className="hero-figure">
            {portrait.src ? (
              <img src={portrait.src} alt={portrait.alt} width={portrait.width} height={portrait.height} fetchPriority="high" />
            ) : (
              <Placeholder label="PROFESSIONAL PORTRAIT - IMAGE NEEDED" ratio="3 / 4" />
            )}
          </figure>
        </section>

        <section id="about" className="section container" aria-labelledby="about-title">
          <SectionHead num="01" id="about-title" title="About Me" />
          <div className="prose prose-full">
            <AboutText />
          </div>
        </section>

        <section id="experience" className="section container" aria-labelledby="experience-title">
          <SectionHead num="02" id="experience-title" title="Professional Experience" />
          <ol className="timeline">
            {EXPERIENCES.map((job) => {
              const shown = job.responsibilities.slice(0, 4)
              const more = job.responsibilities.slice(4)
              return (
                <li key={job.company} className="job">
                  <p className="job-period">
                    {job.period}
                    <span className="job-type">{job.type}</span>
                  </p>
                  <div className="job-body">
                    <h3>{job.position}</h3>
                    <p className="job-company">
                      {job.company}
                      {job.entity ? <span> · {job.entity}</span> : null} <span className="job-industry">· {job.industry}</span>
                    </p>
                    <p>{job.summary}</p>
                    <ul className="bullets">
                      {shown.map((r) => (
                        <li key={r}>{r}</li>
                      ))}
                    </ul>
                    {more.length > 0 && <MoreResponsibilities items={more} company={job.company} />}
                  </div>
                </li>
              )
            })}
          </ol>
        </section>

        <section id="expertise" className="section container" aria-labelledby="expertise-title">
          <SectionHead num="03" id="expertise-title" title="Areas of Expertise" />
          <dl className="expertise">
            {EXPERTISE.map(([t, d]) => (
              <div key={t}>
                <dt>{t}</dt>
                <dd>{d}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="highlights" className="section container" aria-labelledby="highlights-title">
          <SectionHead num="04" id="highlights-title" title="Selected Contributions" />
          <ul className="highlights">
            {HIGHLIGHTS.map(([big, small, desc]) => (
              <li key={big}>
                <p className="hl-figure">
                  <strong>{big}</strong> <span>{small}</span>
                </p>
                <p>{desc}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="education" className="section container" aria-labelledby="education-title">
          <SectionHead num="05" id="education-title" title="Education" />
          <div className="edu">
            <div>
              <h3>{EDUCATION.institution}</h3>
              <p className="edu-q">{EDUCATION.qualification}</p>
              <p className="muted">
                {EDUCATION.startYear} - {EDUCATION.endYear} · GPA {EDUCATION.gpa} / {EDUCATION.gpaMax}
              </p>
              <p className="prose-p">{EDUCATION.background}</p>
            </div>
            <div>
              <h3>Courses &amp; Certifications</h3>
              <ul className="courses">
                {COURSES.map((c) => (
                  <li key={c.title}>
                    <strong>{c.title}</strong>
                    {c.provider || c.note ? <span>: {[c.provider, c.note].filter(Boolean).join(', ')}</span> : null}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="contact" className="section container" aria-labelledby="contact-title">
          <SectionHead num="06" id="contact-title" title="Get in Touch" />
          <div className="prose">
            <p>Open to opportunities in administration, procurement, and business operations. I would be glad to connect.</p>
          </div>
          <ul className="contact-list">
            {channels.map((c) => (
              <li key={c.label}>
                <span className="muted">{c.label}</span>
                <a href={c.href}>{c.text}</a>
              </li>
            ))}
            <li>
              <span className="muted">Location</span>
              <span>{LOCATION}</span>
            </li>
          </ul>
          {channels.length === 0 && <p className="muted">Contact links will be added here soon.</p>}
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-row">
          <div>
            <p className="footer-name">{NAME}</p>
            <p className="muted">{SITE_TAGLINE}</p>
          </div>
          <p className="muted">© {new Date().getFullYear()} {NAME}</p>
        </div>
      </footer>
    </>
  )
}
