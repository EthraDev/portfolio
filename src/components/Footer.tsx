import homeFlower from '../assets/figma/home-flower.png'
import linkedin from '../assets/figma/linkedin.webp'
import mail from '../assets/figma/mail.png'

export function Footer() {
  return (
    <footer id="contact">
      <div className="footer-copy">
        <h2>Behind this portfolio</h2>
        <p>Conçu sur Figma et développé avec React et TypeScript, ce portfolio a été créé de A à Z pour refléter mon travail et ma personnalité. J’ai imaginé son identité visuelle et sa direction artistique, en utilisant également l’IA comme outil pour créer certaines illustrations décoratives. Les visuels présentés dans mes projets proviennent exclusivement de mes propres créations et réalisations.</p>
        <img className="footer-logo" src={homeFlower} alt="Decorative flower illustration" />
      </div>

      <div className="footer-contact">
        <h2>Contact me</h2>
        <div className="footer-socials">
          <a href="https://www.linkedin.com/in/th%C3%A9ablachon/" target="_blank" rel="noreferrer" aria-label="LinkedIn" style={{ backgroundColor: '#fff'}}>
            <img src={linkedin} alt="LinkedIn" />
          </a>
          <a href="mailto:thea.blachonpro@gmail.com" aria-label="Send an email" style={{ backgroundColor: '#fff' }}>
            <img src={mail} alt="Email" />
          </a>
        </div>
        <a href="mailto:thea.blachonpro@gmail.com" style={{ padding: '12px 34px'}}>Download my CV</a>
      </div>

    </footer>
  )
}
