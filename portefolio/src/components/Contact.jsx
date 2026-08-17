import { useState } from 'react'
import emailjs from '@emailjs/browser'
import {
  Mail,
  Github,
  Linkedin,
  MapPin,
  Send,
  Check,
  AlertCircle,
} from 'lucide-react'
import './Contact.css'

const CONTACT_ITEMS = [
  {
    icon: Mail,
    label: 'lovasoamariette8@gmail.com',
    href: 'mailto:lovasoamariette8@gmail.com',
  },
  {
    icon: Github,
    label: 'github.com/lovasoa',
    href: 'https://github.com/lovasoa',
  },
  {
    icon: Linkedin,
    label: 'linkedin.com/in/lovasoa-mariette',
    href: 'https://linkedin.com/in/lovasoa-mariette',
  },
  {
    icon: MapPin,
    label: 'Madagascar',
    href: null,
  },
]

function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: '',
  })

  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(false)

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    })

    setSent(false)
    setError(false)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    setLoading(true)
    setSent(false)
    setError(false)

    const templateParams = {
      title: 'Nouveau message depuis le portfolio',
      name: form.name,
      email: form.email,
      message: form.message,
      time: new Date().toLocaleString('fr-FR'),
    }

    try {
      await emailjs.send(
        'service_irijxus',
        'template_t660s8i',
        templateParams,
        'EvhmWcmSN_sQ5EIZU'
      )

      setSent(true)

      setForm({
        name: '',
        email: '',
        message: '',
      })
    } catch (error) {
      console.error('Erreur EmailJS :', error)
      setError(true)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="contact" className="section contact">
      <div className="section-inner contact__grid">

        {/* =========================
            INFORMATIONS DE CONTACT
        ========================== */}
        <div>
          <p className="eyebrow eyebrow--on-ink">
            Contact
          </p>

          <h2 className="section-title section-title--on-ink">
            Travaillons ensemble
          </h2>

          <p className="section-lede section-lede--on-ink">
            Ouverte aux opportunités de stage, aux petits projets
            freelance et aux échanges avec d'autres développeurs.
            N'hésitez pas à me contacter.
          </p>

          <ul className="contact__list">
            {CONTACT_ITEMS.map(({ icon: Icon, label, href }) => (
              <li key={label}>
                {href ? (
                  <a
                    href={href}
                    target={
                      href.startsWith('http')
                        ? '_blank'
                        : undefined
                    }
                    rel="noreferrer"
                  >
                    <Icon size={17} />
                    <span>{label}</span>
                  </a>
                ) : (
                  <span className="contact__static">
                    <Icon size={17} />
                    <span>{label}</span>
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>

        {/* =========================
            FORMULAIRE DE CONTACT
        ========================== */}
        <form
          className="contact__form"
          onSubmit={handleSubmit}
        >

          {/* Nom */}
          <label className="contact__field">
            <span>Nom</span>

            <input
              type="text"
              name="name"
              required
              value={form.name}
              onChange={handleChange}
              placeholder="Votre nom"
            />
          </label>

          {/* Email */}
          <label className="contact__field">
            <span>Email</span>

            <input
              type="email"
              name="email"
              required
              value={form.email}
              onChange={handleChange}
              placeholder="vous@exemple.com"
            />
          </label>

          {/* Message */}
          <label className="contact__field">
            <span>Message</span>

            <textarea
              name="message"
              rows={5}
              required
              value={form.message}
              onChange={handleChange}
              placeholder="Parlez-moi de votre projet..."
            />
          </label>

          {/* =========================
              MESSAGE DE SUCCÈS
          ========================== */}
          {sent && (
            <div className="contact__success">
              <Check size={18} />
              <span>
                Votre message a été envoyé avec succès !
              </span>
            </div>
          )}

          {/* =========================
              MESSAGE D'ERREUR
          ========================== */}
          {error && (
            <div className="contact__error">
              <AlertCircle size={18} />
              <span>
                Une erreur est survenue. Veuillez réessayer.
              </span>
            </div>
          )}

          {/* =========================
              BOUTON ENVOYER
          ========================== */}
          <button
            type="submit"
            className="btn btn--primary contact__submit"
            disabled={loading}
          >
            {loading ? (
              <>
                <Send size={16} />
                Envoi en cours...
              </>
            ) : sent ? (
              <>
                <Check size={16} />
                Message envoyé
              </>
            ) : (
              <>
                <Send size={16} />
                Envoyer
              </>
            )}
          </button>

        </form>
      </div>
    </section>
  )
}

export default Contact