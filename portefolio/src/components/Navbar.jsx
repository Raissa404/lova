import { useEffect, useState } from 'react'
import { Menu, X, Home, User, Zap, FolderOpen, GraduationCap, Mail } from 'lucide-react'
import './Navbar.css'

const LINKS = [
  { href: '#accueil', label: 'Accueil', icon: Home },
  { href: '#apropos', label: 'À propos', icon: User },
  { href: '#competences', label: 'Compétences', icon: Zap },
  { href: '#projets', label: 'Projets', icon: FolderOpen },
  { href: '#formation', label: 'Formation', icon: GraduationCap },
  { href: '#contact', label: 'Contact', icon: Mail },
]

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleLinkClick = () => setOpen(false)

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__inner">
        <a href="#accueil" className="navbar__logo" aria-label="Retour à l'accueil">
          <span className="navbar__logo-mark">LM</span>
          <span className="navbar__logo-text">lovasoa.dev</span>
        </a>

        <nav className="navbar__links" aria-label="Navigation principale">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} title={link.label}>
              <link.icon size={20} />
            </a>
          ))}
        </nav>

        <div className="navbar__actions">
          <a className="navbar__cv" href="/cv-lovasoa-mariette.pdf" download>
            Télécharger mon CV
          </a>
        </div>

        <button
          className="navbar__toggle"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="navbar__mobile">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={handleLinkClick} title={link.label}>
              <link.icon size={20} />
              <span>{link.label}</span>
            </a>
          ))}
          <a className="navbar__cv navbar__cv--mobile" href="/cv-lovasoa-mariette.pdf" download onClick={handleLinkClick}>
            Télécharger mon CV
          </a>
        </div>
      )}
    </header>
  )
}

export default Navbar
