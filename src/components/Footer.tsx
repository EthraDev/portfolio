import '../styles/Footer.css'
import logo from '../assets/figma/home-flower.png'

const navigation = [
  { label: 'Home', href: '?view=about' },
  { label: 'Projects', href: '?view=projects#projects' },
  { label: 'About Me', href: '?view=blog#blog-page' },
]

const socialLinks = [
  { label: 'GitHub', href: 'https://github.com/EthraDev' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/th%C3%A9ablachon/' },
]

const email = 'thea.blachonpro@gmail.com'

export function Footer() {
  return (
    <footer className="portfolio-footer" id="contact">
      <div className="portfolio-footer-inner">
        <div className="portfolio-footer-grid">
          <div className="portfolio-footer-about">
            <a className="portfolio-footer-brand" href="?view=about" aria-label="Théa Blachon — Accueil">
              <span className="portfolio-footer-logo">
                <img src={logo} alt="" width="1024" height="1024" />
              </span>
              <span>Théa Blachon</span>
            </a>
            <p className="portfolio-footer-role">Full-stack developer · Cloud & DevOps</p>
            <p className="portfolio-footer-description">
              Un portfolio imaginé sur Figma et développé avec React et TypeScript,
              de la direction artistique à l’intégration. Certaines illustrations
              décoratives ont été réalisées à l’aide de l’IA ; les projets présentés
              sont mes propres réalisations.
            </p>
          </div>

          <nav className="portfolio-footer-navigation" aria-label="Navigation de pied de page">
            <h2 className="portfolio-footer-heading">Explore</h2>
            <ul className="portfolio-footer-links">
              {navigation.map(({ label, href }) => (
                <li key={label}><a href={href}>{label}</a></li>
              ))}
            </ul>
          </nav>

          <div className="portfolio-footer-contact">
            <h2 className="portfolio-footer-heading">Let's get in touch</h2>
            <a className="portfolio-footer-email" href={`mailto:${email}`}>{email}</a>
            <ul className="portfolio-footer-socials">
              {socialLinks.map(({ label, href }) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noreferrer">
                    {label} <span className="portfolio-footer-arrow" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>

            <a
              className="portfolio-footer-button"
              href="/Théa_Blachon_FullStack_DevOps_CV.pdf"
              download="Thea_Blachon_FullStack_DevOps_CV.pdf"
            >
              Request my CV
            </a>
          </div>
        </div>

        <div className="portfolio-footer-bottom">
          <p>© {new Date().getFullYear()} Théa Blachon</p>
          <a href="#" className="portfolio-footer-top">Back to top <span aria-hidden="true">↑</span></a>
        </div>
      </div>
    </footer>
  )
}
