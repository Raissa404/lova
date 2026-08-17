import {
  ExternalLink,
  Github,
  GraduationCap,
  Cpu,
} from 'lucide-react'
import { SiGooglechrome } from 'react-icons/si'
import './Projects.css'

const PROJECTS = [
  {
    icon: SiGooglechrome,
    title: 'Phone Specs',
    description:
      "Application web permettant de consulter facilement les caractéristiques et les informations détaillées des smartphones.",
    tech: ['React', 'JavaScript', 'Vite', 'CSS'],
    demoUrl: 'https://lova-telephone.vercel.app/',
    githubUrl: 'https://github.com/lovasoa',
  },

  {
    icon: GraduationCap,
    title: 'Gestion Centre de Formation',
    description:
      "Application de bureau pour gérer un centre de formation : étudiants, formations, formateurs, inscriptions et paiements.",
    tech: ['C#', 'Windows Forms', 'SQL Server'],
    demoUrl: '#',
    githubUrl: 'https://github.com/lovasoa',
  },

  {
    icon: Cpu,
    title: 'Application IoT',
    description:
      "Projet permettant de contrôler un système électronique à distance à l'aide d'une application mobile.",
    tech: ['ESP32', 'Arduino', 'Électronique', 'Android'],
    demoUrl: '#',
    githubUrl: 'https://github.com/lovasoa',
  },
]

function Projects() {
  return (
    <section id="projets" className="section projects">
      <div className="section-inner">
        <p className="eyebrow">Projets</p>

        <h2 className="section-title">
          Ce que j'ai construit
        </h2>

        <p className="section-lede">
          Une sélection de projets qui reflètent ma progression,
          du développement web complet jusqu'aux applications de
          bureau et à l'électronique connectée.
        </p>

        <div className="projects__grid">
          {PROJECTS.map(
            ({
              icon: Icon,
              title,
              description,
              tech,
              demoUrl,
              githubUrl,
            }) => (
              <article
                className="projects__card"
                key={title}
              >
                <div className="projects__thumb">
                  <Icon size={34} />
                </div>

                <div className="projects__body">
                  <h3 className="projects__title">
                    {title}
                  </h3>

                  <p className="projects__desc">
                    {description}
                  </p>

                  <div className="projects__tech">
                    {tech.map((t) => (
                      <span
                        key={t}
                        className="projects__tech-item"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="projects__actions">
                    <a
                      href={demoUrl}
                      className="projects__link"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink size={15} />
                      Voir le projet
                    </a>

                    <a
                      href={githubUrl}
                      className="projects__link"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github size={15} />
                      GitHub
                    </a>
                  </div>
                </div>
              </article>
            )
          )}
        </div>
      </div>
    </section>
  )
}


export default Projects