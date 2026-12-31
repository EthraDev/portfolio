import '../styles/AboutPage.css'
import { Footer } from '../components/Footer'
import { Header } from '../components/Header'
import aboutArt from '../assets/figma/about-art.png'
import portrait from '../assets/figma/home-portrait.png'
import phone1 from '../assets/figma/phone-1.png'
import phone2 from '../assets/figma/phone-2.png'
import phone4 from '../assets/figma/phone-4.png'

const projects = [
  { title: 'Runelia Librairie', type: 'Site web', description: 'Site de librairie numérique pour découvrir des livres, chercher et se renseigner sur les auteurs et leurs œuvres.', image: phone4, technologies: ['ReactJS', 'TypeScript', 'Figma'], href: 'https://library.runelia-tb.fr/' },
  { title: 'ITZY', type: 'Site web', description: 'Un site consacré à un univers musical qui m’inspire.', image: phone1, technologies: ['ReactJS', 'Figma'], href: 'http://itzy.runelia-tb.fr/' },
  { title: 'Les Amicettes', type: 'Application full-stack', description: 'Une application pour centraliser et partager des recettes.', image: phone2, technologies: ['ReactJS', 'JSON', 'Figma'], href: 'https://lvcuisine.runelia-tb.fr/' }
]

const skills = [
  { title: 'Cloud & Architecture', symbol: '☁', technologies: ['AWS', 'GCP', 'Serverless', 'Microservices'] },
  { title: 'Backend & API', symbol: '{ }', technologies: ['Python', 'FastAPI', 'REST API', 'SQL', 'DynamoDB'] },
  { title: 'DevOps', symbol: '↔', technologies: ['Terraform', 'GitHub Actions', 'CI/CD'] },
  { title: 'Frontend', symbol: '⌘', technologies: ['React', 'Vue.js', 'TypeScript', 'Angular', 'JavaScript'] },
  { title: 'AI & LLMOps', symbol: '✦', technologies: ['MCP', 'Agents IA', 'LiteLLM', 'n8n'] },
  { title: 'UX/UI Design', symbol: '✎', technologies: ['Figma', 'Prototypage', 'Responsive Design'] },
]

export function AboutPage() {
  return (
    <main className="about-page">
      <Header />

      <section className="home-hero" id="about-page" aria-labelledby="home-title">
        <div className="home-hero-inner">
          <div className="home-hero-copy">
            <p className="home-eyebrow">Hello, moi c’est Théa ! <span aria-hidden="true">✦</span></p>
            <h1 id="home-title">Théa Blachon</h1>
            <p className="home-hero-role">Full-stack developer <span aria-hidden="true">·</span> Cloud & DevOps</p>
            <p className="home-hero-description">
              Je crée des expériences numériques en alliant architecture,
              développement et créativité. Mon cœur penche vers le backend
              et le cloud, mais j’aime donner vie à mes idées jusque dans
              les moindres détails de leur interface.
            </p>
            <div className="home-actions">
              <a className="home-button home-button-primary" href="?view=projects#projects">
                Discover my projects <span className="home-link-arrow" aria-hidden="true" />
              </a>
              <a className="home-button home-button-secondary" href="#contact">Contact me</a>
            </div>
            <div className="home-profile-links">
              <a href="https://github.com/EthraDev" target="_blank" rel="noreferrer">GitHub <span className="home-link-arrow" aria-hidden="true" /></a>
              <span aria-hidden="true">·</span>
              <a href="https://www.linkedin.com/in/th%C3%A9ablachon/" target="_blank" rel="noreferrer">LinkedIn <span className="home-link-arrow" aria-hidden="true" /></a>
            </div>
          </div>
          <div className="home-hero-visual">
            <div className="home-portrait-frame">
              <img src={portrait} alt="Portrait illustré de Théa Blachon" width="1024" height="1536" fetchPriority="high" />
            </div>
            <span className="home-hero-star home-hero-star-top" aria-hidden="true">✧</span>
            <span className="home-hero-star home-hero-star-bottom" aria-hidden="true">✦</span>
          </div>
        </div>
      </section>

      <section className="home-section home-projects" aria-labelledby="home-projects-title">
        <div className="home-section-heading">
          <div>
            <h2 id="home-projects-title">Featured projects</h2>
            <p>Un aperçu de mes créations personnelles.</p>
          </div>
          <a className="home-text-link" href="?view=projects#projects">All projects <span className="home-link-arrow" aria-hidden="true" /></a>
        </div>

        <div className="home-project-grid">
          {projects.map(({ title, type, description, image, technologies, href }, index) => (
            <article className={`home-project-card home-project-card-${index + 1}`} key={title}>
              <a
                className="home-project-preview"
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={`Ouvrir le projet ${title}`}
              >
                <img src={image} alt={`Aperçu mobile du projet ${title}`} width="383" height="554" loading="lazy" decoding="async" />
              </a>
              <div className="home-project-content">
                <p className="home-project-type">{type}</p>
                <h3>{title}</h3>
                <p>{description}</p>
                <ul className="home-tags" aria-label="Technologies">
                  {technologies.map((technology) => <li key={technology}>{technology}</li>)}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="home-skills" aria-labelledby="home-skills-title">
        <div className="home-section">
          <div className="home-section-heading">
            <div>
              <h2 id="home-skills-title">My technical universe</h2>
              <p>Du design de l’interface à l’architecture et au déploiement.</p>
            </div>
          </div>
          <div className="home-skills-grid">
            {skills.map(({ title, symbol, technologies }) => (
              <article className="home-skill-card" key={title}>
                <span className="home-skill-symbol" aria-hidden="true">{symbol}</span>
                <h3>{title}</h3>
                <ul className="home-tags" aria-label={`Compétences : ${title}`}>
                  {technologies.map((technology) => <li key={technology}>{technology}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="home-section home-personality" aria-labelledby="home-personality-title">
        <div className="home-personality-visual">
          <img src={aboutArt} width="1024" height="1536" alt="Illustration pastel représentant la lecture, la musique et les jeux vidéo" loading="lazy" decoding="async" />
        </div>
        <div className="home-personality-copy">
          <h2 id="home-personality-title">Creative by nature</h2>
          <p>Curieuse et créative, j’aime explorer différents univers, apprendre en expérimentant et imaginer des projets qui me ressemblent.</p>
          <p>Entre code, livres, musique et jeux vidéo, mes passions nourrissent ma façon de concevoir des expériences numériques.</p>
          <a className="home-text-link" href="?view=blog#blog-page">More about me <span className="home-link-arrow" aria-hidden="true" /></a>
        </div>
      </section>
      <Footer />
    </main>
  )
}