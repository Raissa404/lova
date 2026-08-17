import { Crown, MessageCircle, RefreshCw } from 'lucide-react'
import './About.css'

const STATS = [
  { value: '3+', label: 'Projets réalisés' },
  { value: '5+', label: 'Technologies' },
  { value: '2+', label: "Années d'apprentissage" },
]

const SOFT_SKILLS = [
  { icon: Crown, label: 'Leadership' },
  { icon: MessageCircle, label: 'Communication' },
  { icon: RefreshCw, label: 'Adaptabilité' },
]

function About() {
  return (
    <section id="apropos" className="section about">
      <div className="section-inner about__grid">

        <div>
          <p className="eyebrow">À propos</p>

          <h2 className="section-title">
            Une développeuse passionnée par la technologie
          </h2>

          <p className="about__text">
            Étudiante en informatique à l'EMIT, je construis mes compétences
            en développement web full-stack à travers des projets concrets.
            Front-End, Back-End, bases de données — j'aime comprendre
            chaque couche d'une application.
          </p>

          <p className="about__text">
            Mon objectif : devenir une développeuse professionnelle capable
            de créer des applications modernes, utiles et performantes.
          </p>

          <div className="about__stats">
            {STATS.map((stat) => (
              <div key={stat.label} className="about__stat">
                <span className="about__stat-value">{stat.value}</span>
                <span className="about__stat-label">{stat.label}</span>
              </div>
            ))}
          </div>

          <div className="about__skills">
            {SOFT_SKILLS.map((skill) => (
              <div key={skill.label} className="about__skill">
                <skill.icon size={18} />
                <span>{skill.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="about__visual">
          <div className="about__visual-card">
            <p className="about__visual-quote">
              "Chaque projet est une opportunité d'apprendre quelque chose de nouveau."
            </p>
          </div>
        </div>

      </div>
    </section>
  )
}

export default About
