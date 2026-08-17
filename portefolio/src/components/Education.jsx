import './Education.css'

const COMMITS = [
  {
    title: 'Licence 2 — Informatique',
    org: 'Établissement à préciser',
    date: '2025 — en cours',
    current: true,
  },
  {
    title: 'Licence 1 — Informatique',
    org: 'Établissement à préciser',
    date: '2024 — 2025',
  },
  {
    title: 'Baccalauréat',
    org: 'Serie S',
    date: '2023-2024',
  },
  {
    title: 'Auto-formation Full-Stack',
    org: 'React, Node.js, Express, C#, bases de données',
    date: 'En continu',
  },
  {
    title: 'Initiation aux réseaux',
    org: 'Notions Routing & Switching (CCNA)',
    date: 'En continu',
  },
]

function Education() {
  return (
    <section id="formation" className="section education">
      <div className="section-inner">
        <p className="eyebrow">Formation</p>
        <h2 className="section-title">git log --oneline --formation</h2>
        <p className="section-lede">Le parcours académique et les formations qui construisent mes compétences.</p>

        <ul className="education__log">
          {COMMITS.map((c) => (
            <li className={`education__commit ${c.current ? 'education__commit--current' : ''}`} key={c.title}>
              <div className="education__node">
                <span className="education__dot" />
              </div>
              <div className="education__content">
                <div className="education__row">
                  <h3 className="education__title">{c.title}</h3>
                  {c.current && <span className="education__badge">actuel</span>}
                </div>
                <p className="education__meta">
                  {c.org} · {c.date}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Education