import '../styles/ProjectsPage.css'
import { Footer } from '../components/Footer'
import { Header } from '../components/Header'
import site1 from '../assets/figma/site-1.png'
import site2 from '../assets/figma/site-2.png'
import site3 from '../assets/figma/site-3.png'
import site4 from '../assets/figma/site-4.png'
import site5 from '../assets/figma/site-5.png'
import site6 from '../assets/figma/site-6.png'
import site7 from '../assets/figma/site-7.png'
import site8 from '../assets/figma/site-8.png'

const descriptions = [
  'Site de librairie numérique pour découvrir des livres, chercher et se renseigner sur les auteurs et leurs œuvres.',
  'Portfolio personnel conçu pour présenter mon parcours, mes projets et mon univers.',
  'Application de recettes créée pour rassembler, partager et gérer les recettes de mes amis.',
  'Interface musicale personnalisée reliée à Spotify ; certaines fonctionnalités restent à explorer en raison des limites d’accès.',
  'Site hommage à ITZY, inspiré par leur univers et leurs messages autour de la confiance et de l’acceptation de soi.',
  'Recréation animée de la Gazette du Sorcier, inspirée de l’univers Harry Potter.',
  'Wiki Stardew Valley à l’interface inspirée du jeu, conçu pour réunir guides et informations dans une navigation claire.',
  'Site conçu pour accompagner l’ouverture d’une école, présenter ses formations et respecter la direction artistique du client.'
]

const technologies = [
  ['ReactJS', 'TypeScript', 'Figma'],
  ['ReactJS', 'TypeScript', 'Figma'],
  ['ReactJS', 'JSON', 'Figma'],
  ['ReactJS', 'Spotify API', 'Figma'],
  ['ReactJS', 'TypeScript', 'Figma'],
  ['WordPress', 'CSS', 'Figma'],
  ['HTML brut', 'SCSS', 'Figma'],
  ['PHP', 'Tailwind CSS', 'Figma'],
]

const subtitles = [
  'Runelia Librairie',
  'Portfolio personnel',
  'Application de recettes',
  'Interface musicale',
  'Site hommage',
  'Recréation animée',
  'Wiki Stardew Valley',
  'Site pour école'
]

const links = [
  'https://library.runelia-tb.fr/',
  'https://runelia-tb.fr/',
  'https://lvcuisine.runelia-tb.fr/',
  'https://www.figma.com/design/42AvE7ke8Q4zIDLdaSoKDB/spotify?t=y6YeEzXVxikY3XHv-0',
  'http://itzy.runelia-tb.fr/',
  'https://www.figma.com/proto/C4XhpqlCGtqScOQbOaOOkC?node-id=0-1&t=D7vLQnZpQdSIFb10-6',
  'https://www.figma.com/design/8OIifsRsrTM5HFSLXzlq3f/Stardew-Valley?node-id=1-2&p=f&t=ryugmCSuD4NGGrUv-0',
  'https://www.figma.com/design/osLnoCP8NzjEbfRKxwuRxm/Ecologica?m=auto&t=D7vLQnZpQdSIFb10-6'
]

export function ProjectsPage() {
  const projects = [site1, site2, site3, site4, site5, site6, site7, site8]
  const titles = [
    'Runelia Librairie',
    'Mon portfolio',
    'Les Amicettes',
    'SpotiMe',
    'Itzy, mon groupe préféré',
    'La Gazette du Sorcier',
    'Stardew Valley Wiki',
    'Ecologica',
  ]

  return (
    <main className="projects-page">
      <Header />

      <section className="projects-hero">
        <div className="projects-hero-inner">
          <div className="projects-hero-copy">
            <p className="projects-eyebrow">My projects<span aria-hidden="true">✦</span></p>
            <p className="projects-hero-role">From imagination to creation.</p>
            <p className="projects-hero-description">
              Une collection de projets personnels, professionnels et d'expérimentations, à la croisée du développement, de la créativité et de l'innovation.
            </p>
            <ul className="projects-tags" aria-label="Technologies">
              <li>Full-stack</li>
              <li>UI Design</li>
              <li>Cloud & DevOps</li>
              <li>AI & Innovation</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="projects" id="projects">
        <div className="project-toolbar">
          <span>Selected work</span>

{/*           <label>
            Sort by
            <select
              value={sort}
              onChange={(event) => setSort(event.target.value)}
              aria-label="Sort projects"
            >
              <option>Recent</option>
              <option>Oldest</option>
              <option>Alphabetical</option>
            </select>
          </label> */}
        </div>

        <div className="project-list">
          {projects.map((image, index) => (
            <article className={`project ${index % 2 ? 'right' : 'left'}`} key={image}>
              <a
                className="project-media"
                href={links[index]}
                target="_blank"
                rel="noreferrer"
                aria-label={`Ouvrir le projet ${titles[index]}`}
              >
                <img className="site-shot" src={image} alt={`${titles[index]} project preview`} />
              </a>

              <div className="project-note">
                <p className="projects-eyebrow">{subtitles[index]}</p>
                <h2>{titles[index]}</h2>
                <p>{descriptions[index]}</p>
                <ul className="projects-tags" aria-label="Technologies">
                  {technologies[index].map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>
                <a
                  href={links[index]}
                  className="project-about-button home-button-secondary"
                  target="_blank"
                  rel="noreferrer"
                >
                  ▶ About this project
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="closing">
        <h3 className="projects-hero-role">Beyond personal projects</h3>
        <p>Mes études et mon expérience professionnelle m'ont également permis de travailler sur des projets plus techniques.</p>
        <ul className="closing-cards" aria-label="Domaines techniques">
          <li className="closing-card">
            <h4>Cloud &amp; DevOps</h4>
            <p>Infrastructure, automatisation et déploiement.</p>
          </li>
          <li className="closing-card">
            <h4>Backend &amp; Architecture</h4>
            <p>API, microservices et conception logicielle.</p>
          </li>
          <li className="closing-card">
            <h4>AI &amp; LLMOps</h4>
            <p>Agents IA, serveurs MCP et expérimentation.</p>
          </li>
        </ul>
      </section>

      <div className="footer-bar">
        <span>Be proud of yourself every time ✧</span>
      </div>

      <Footer />
    </main>
  )
}
