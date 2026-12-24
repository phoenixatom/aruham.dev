import { ArrowUpRightIcon, MedalIcon } from '@phosphor-icons/react'
import { AWARDS, BIO, CERTIFICATIONS, LINKS, PROJECTS, SKILLS, VOLUNTEERING, WORK } from './data'

const external = { target: '_blank', rel: 'noopener noreferrer' }

function Header() {
  return (
    <header>
      <div className="hero">
        <img src="/images/hero.webp" alt="" width="1280" height="720" fetchPriority="high" />
      </div>
      <img className="avatar" src="/images/aruham.jpg" alt="Mohamed Aruham" width="112" height="112" />
      <h1>Mohamed Aruham</h1>
      <p className="bio">{BIO}</p>
    </header>
  )
}

function Card({ icon, title, subtitle, years, href, wide }) {
  const Icon = icon
  const Tag = href ? 'a' : 'div'
  return (
    <Tag {...(href && { href, ...external })} className={`card ${href ? 'card-link' : ''} ${wide ? 'wide' : ''}`}>
      <span className="card-top">
        {Icon && <Icon className="icon" size={30} weight="duotone" />}
        <span className="card-meta small">
          {years && <span className={years === 'Now' ? 'first' : 'muted'}>{years}</span>}
          {href && <ArrowUpRightIcon className="arrow" size={16} />}
        </span>
      </span>
      <span className="card-title">{title}</span>
      <span className="muted small">{subtitle}</span>
    </Tag>
  )
}

function Section({ title, aside, children }) {
  return (
    <section>
      <h2>{title}{aside && <span className="muted aside">{aside}</span>}</h2>
      <div className="grid">{children}</div>
    </section>
  )
}

function ListCard({ title, items, end }) {
  return (
    <div className="card wide">
      <h3>{title}</h3>
      <ul className="rows">
        {items.map(item => (
          <li key={item.title}>
            <span>{item.title}</span>
            <span className={item[end] === '1st place' ? 'small first' : 'muted small'}>{item[end]}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function App() {
  return (
    <div className="column">
      <Header />
      <main>
        <nav aria-label="Elsewhere" className="grid">
          {LINKS.map((link, i) => <Card key={link.title} {...link} wide={i > 3} />)}
        </nav>

        <Section title="Experience">
          {WORK.map(job => <Card key={job.subtitle} {...job} />)}
        </Section>

        <Section title="Projects">
          {PROJECTS.map(project => <Card key={project.title} {...project} />)}
        </Section>

        <Section title="Recognition">
          <ListCard title="Awards" items={AWARDS} end="result" />
          <ListCard title="Certifications" items={CERTIFICATIONS} end="year" />
          <a href="https://www.credly.com/users/mohamed-aruham" {...external} className="card card-link full credly">
            <MedalIcon className="icon" size={30} weight="duotone" />
            <span className="card-title">All certifications on Credly</span>
            <ArrowUpRightIcon className="arrow" size={16} />
          </a>
        </Section>

        <Section title="Volunteering" aside="Junior Chamber International">
          {VOLUNTEERING.map(role => <Card key={role.years} {...role} />)}
        </Section>

        <Section title="Skills">
          <div className="card full skills">
            {SKILLS.map(({ title, items }) => (
              <div key={title}>
                <h3>{title}</h3>
                <ul className="muted">
                  {items.map(item => <li key={item}>{item}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </Section>
      </main>

      <footer>
        <blockquote>
          “And on, and off, and on, and off, and on, and off, and on, and off, and on, and off.”
        </blockquote>
        <p className="small">Neil Hilborn</p>
      </footer>
    </div>
  )
}
