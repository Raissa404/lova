import { Github, Linkedin, Mail } from 'lucide-react'
import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div>
          <p className="footer__name">Lovasoa Mariette</p>
          <p className="footer__role">Développeuse Full-Stack</p>
        </div>
        <div className="footer__links">
          <a href="https://github.com/lovasoa" target="_blank" rel="noreferrer" aria-label="GitHub">
            <Github size={18} />
          </a>
          <a href="https://linkedin.com/in/lovasoa-mariette" target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <Linkedin size={18} />
          </a>
          <a href="mailto:lovasoamariette8@gmail.com" aria-label="Email">
            <Mail size={18} />
          </a>
        </div>
        <p className="footer__copy">© 2026 Lovasoa Mariette</p>
      </div>
    </footer>
  )
}

export default Footer
