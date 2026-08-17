import { ArrowDown, Mail } from 'lucide-react'
import './Hero.css'

function Hero() {
  return (
    <section id="accueil" className="hero">
      <div className="hero__glow" aria-hidden="true" />
      <div className="hero__inner">
        <div className="hero__copy">
          <p className="eyebrow">Portfolio — Madagascar</p>
          <h1 className="hero__title">
            <span className="hero__name">Lovasoa</span>, Développeuse Full-Stack
          </h1>
          <p className="hero__role">Étudiante à l'EMIT — Madagascar</p>
          <p className="hero__subtitle">
            Je conçois des applications web modernes, performantes et intuitives.
          </p>

          <div className="hero__status">
            <span>Disponible pour un stage ou une collaboration</span>
          </div>

          <div className="hero__actions">
            <a href="#projets" className="btn btn--primary">
              Voir mes projets
            </a>
            <a href="#contact" className="btn btn--ghost">
              <Mail size={16} /> Me contacter
            </a>
          </div>
        </div>

        <div className="hero__portrait">
          <div className="hero__portrait-frame">
            <img
              src="/photo.jpg"
              alt="Lovasoa Mariette, développeuse full-stack, travaillant sur son ordinateur portable"
              className="hero__portrait-photo"
            />
          </div>
          <span className="hero__portrait-tag">Full-Stack Dev</span>
        </div>
      </div>

      <a href="#apropos" className="hero__scroll" aria-label="Défiler vers la section À propos">
        <ArrowDown size={18} />
      </a>
    </section>
  )
}

export default Hero