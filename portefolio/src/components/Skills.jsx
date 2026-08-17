import { useEffect, useRef, useState } from 'react'
import { SiHtml5, SiCss, SiJavascript, SiGooglechrome, SiNodedotjs, SiExpress, SiPython, SiDotnet, SiC, SiMysql, SiSqlite, SiGit, SiGithub, SiVscodium } from 'react-icons/si'
import { VscPlug, VscLayout, VscServer, VscDatabase, VscTools } from 'react-icons/vsc'
import './Skills.css'

const CATEGORIES = [
  {
    label: 'Frontend',
    tag: VscLayout,
    items: [
      { name: 'HTML5', icon: SiHtml5, color: '#E34F26', level: 5 },
      { name: 'CSS3', icon: SiCss, color: '#1572B6', level: 5 },
      { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E', level: 4 },
      { name: 'Chrome', icon: SiGooglechrome, color: '#4285F4', level: 4 },
    ],
  },
  {
    label: 'Backend',
    tag: VscServer,
    items: [
      { name: 'Node.js', icon: SiNodedotjs, color: '#339933', level: 4 },
      { name: 'Express.js', icon: SiExpress, color: '#FFFFFF', level: 4 },
      { name: 'Python', icon: SiPython, color: '#3776AB', level: 3 },
      { name: 'C#', icon: SiDotnet, color: '#239120', level: 3 },
      { name: 'C', icon: SiC, color: '#A8B9CC', level: 3 },
    ],
  },
  {
    label: 'Bases de données',
    tag: VscDatabase,
    items: [
      { name: 'MySQL', icon: SiMysql, color: '#4479A1', level: 4 },
      { name: 'SQL Server', icon: SiSqlite, color: '#CC2927', level: 4 },
      { name: 'SQL', icon: SiMysql, color: '#336791', level: 5 },
    ],
  },
  {
    label: 'Outils & API',
    tag: VscTools,
    items: [
      { name: 'Git', icon: SiGit, color: '#F05032', level: 5 },
      { name: 'GitHub', icon: SiGithub, color: '#FFFFFF', level: 5 },
      { name: 'REST API', icon: VscPlug, color: '#7657e8', level: 4 },
      { name: 'VS Code', icon: SiVscodium, color: '#007ACC', level: 5 },
    ],
  },
]

const totalSkills = CATEGORIES.reduce((acc, cat) => acc + cat.items.length, 0)
const totalCategories = CATEGORIES.length

function useInView(options) {
  const ref = useRef(null)
  const [isInView, setIsInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true)
          observer.unobserve(el)
        }
      },
      { threshold: 0.15, ...options }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return [ref, isInView]
}

function SkillBar({ level }) {
  return (
    <div className="skills__bar">
      <div className="skills__bar-fill" style={{ '--bar-target': `${(level / 5) * 100}%` }} />
    </div>
  )
}

function Skills() {
  const [headerRef, headerInView] = useInView()
  const [gridRef, gridInView] = useInView()

  return (
    <section id="competences" className="section skills">
      <div className="skills__bg-orb" />
      <div className="skills__bg-dots" />

      <div className="section-inner">

        <div
          ref={headerRef}
          className={`skills__header ${headerInView ? 'skills__header--visible' : ''}`}
        >
          <p className="eyebrow">Compétences</p>

          <h2 className="section-title">
            Ma boîte à outils
          </h2>

          <p className="section-lede">
            Les langages, frameworks et outils que j'utilise pour construire
            des applications complètes, du frontend jusqu'à la base de données.
          </p>

          <div className="skills__stats">
            <div className="skills__stat">
              <span className="skills__stat-num">{totalSkills}</span>
              <span className="skills__stat-label">Technologies</span>
            </div>
            <div className="skills__stat-divider" />
            <div className="skills__stat">
              <span className="skills__stat-num">{totalCategories}</span>
              <span className="skills__stat-label">Catégories</span>
            </div>
            <div className="skills__stat-divider" />
            <div className="skills__stat">
              <span className="skills__stat-num">3+</span>
              <span className="skills__stat-label">Années d'expérience</span>
            </div>
          </div>
        </div>

        <div
          ref={gridRef}
          className={`skills__grid ${gridInView ? 'skills__grid--visible' : ''}`}
        >
          {CATEGORIES.map((cat, catIndex) => (
            <div
              className="skills__card"
              key={cat.label}
              style={{ transitionDelay: `${catIndex * 100}ms` }}
            >
              <div className="skills__card-glow" />

              <div className="skills__card-head">
                <span className="skills__card-tag">
                  <cat.tag size={16} />
                </span>

                <h3 className="skills__card-title">
                  {cat.label}
                </h3>
              </div>

              <div className="skills__chips">
                {cat.items.map((item, itemIndex) => (
                  <div
                    className="skills__chip"
                    key={item.name}
                    style={{ transitionDelay: `${catIndex * 100 + itemIndex * 60}ms` }}
                  >
                    <div className="skills__chip-top">
                      <item.icon size={16} style={{ color: item.color }} />
                      <span className="skills__chip-name">{item.name}</span>
                    </div>
                    <SkillBar level={item.level} />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Skills
