import { Globe, Database, Plug, Infinity as InfinityIcon, Rocket } from 'lucide-react'
import { SiGooglechrome } from 'react-icons/si'
import './Goals.css'

const STEPS = [
  { icon: SiGooglechrome, title: 'Développement Full-Stack', text: 'Maîtriser le frontend et le backend pour livrer des produits complets.' },
  { icon: Globe, title: "Création d'applications web", text: 'Construire des interfaces modernes et de vraies expériences utilisateur.' },
  { icon: Database, title: 'Bases de données', text: 'Concevoir des modèles de données fiables et bien structurés.' },
  { icon: Plug, title: 'API', text: 'Connecter les systèmes entre eux avec des API REST propres.' },
  { icon: InfinityIcon, title: 'Apprentissage continu', text: 'Explorer de nouvelles technologies en permanence.' },
]

function Goals() {
  return (
    <section className="section goals">
      <div className="section-inner">
        <p className="eyebrow">Parcours & objectifs</p>
        <h2 className="section-title">Où je vais</h2>
        <p className="section-lede">
          D'étudiante en informatique à développeuse Full-Stack professionnelle : voici les
          fondations que je construis, étape par étape.
        </p>

        <div className="goals__path">
          {STEPS.map(({ icon: Icon, title, text }, i) => (
            <div className="goals__step" key={title}>
              <div className="goals__icon">
                <Icon size={20} />
              </div>
              <h3 className="goals__step-title">{title}</h3>
              <p className="goals__step-text">{text}</p>
              {i < STEPS.length - 1 && <span className="goals__connector" aria-hidden="true" />}
            </div>
          ))}
        </div>

        <div className="goals__target">
          <Rocket size={22} />
          <div>
            <p className="goals__target-label">Objectif</p>
            <p className="goals__target-text">Devenir une développeuse Full-Stack professionnelle, reconnue pour la qualité et la clarté de son code.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Goals
