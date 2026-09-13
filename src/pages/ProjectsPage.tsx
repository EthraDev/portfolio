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

const descriptions = [
  'Un projet personnel imaginé pour présenter mon parcours, mes projets et mon univers autrement qu’à travers un simple CV. J’ai conçu l’ensemble de la direction artistique et des maquettes sur Figma, avant de les intégrer et de développer le site avec React et TypeScript. L’objectif était de créer un portfolio qui me ressemble, à la fois professionnel, créatif et personnel.',
  'Un projet personnel né d’une envie simple : regrouper au même endroit les recettes que mes amis et moi aimons préparer. L’application est développée avec Vue.js et dispose d’un backend en Python connecté à une base de données SQL, permettant notamment d’ajouter et de gérer facilement les différentes recettes.',
  'Projet personnel imaginé pour créer une interface musicale qui me ressemble, tout en étant liée à mon compte Spotify. J’ai entièrement conçu l’interface et développé la partie frontend avec React, en revisitant l’expérience visuelle selon mes goûts. La partie backend est encore en cours d’exploration, certaines fonctionnalités souhaitées étant limitées par les possibilités et les conditions d’accès de l’API Spotify.',
  'Un projet personnel consacré à ITZY, un groupe de K-pop qui occupe une place particulière pour moi. À travers leurs musiques, leurs paroles et leur univers visuel, elles transmettent des messages autour de la confiance en soi, de l’acceptation de soi et du regard des autres. Leur univers m’a beaucoup accompagnée et inspirée à une période où j’avais besoin de retrouver confiance en moi. J’ai donc voulu créer un site qui leur ressemble, tout en retranscrivant ce qu’elles représentent à mes yeux.',
  'Un projet inspiré de l’univers d’Harry Potter, imaginé pour reproduire le plus fidèlement possible l’apparence de la Gazette du Sorcier. La maquette a d’abord été entièrement réalisée sur Figma, puis intégrée sur le web afin de lui donner vie grâce à différentes animations, notamment sur les sorts de Voldemort ou encore la carte du Maraudeur. L’objectif était de retrouver le côté vivant et magique du journal tout en travaillant sur une interface volontairement très différente d’un site web traditionnel.',
  'Un wiki consacré à Stardew Valley, l’un de mes jeux préférés, créé pour regrouper différentes informations et guides utiles aux joueurs. J’ai voulu reprendre directement l’univers graphique du jeu afin de proposer une interface familière, colorée et cohérente avec son identité. Ce projet m’a permis de travailler sur l’organisation d’une quantité importante d’informations tout en conservant une navigation simple et agréable.',
  'Projet réalisé au début de mes études pour une entreprise préparant l’ouverture de sa propre école. L’objectif était de concevoir et développer un site permettant de présenter l’établissement, ses formations et son univers afin d’accompagner son lancement. Réalisé entièrement from scratch en HTML, CSS et JavaScript, le site devait respecter la direction artistique fournie par le client tout en proposant une interface claire et adaptée à ses besoins.'
]

export function ProjectsPage() {
  const projects = [site1, site2, site3, site4, site5, site6, site7]
  const titles = [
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

      <section className="intro">
        <div className="intro-content">
          <h1>My projects</h1>

          <div className="intro-copy">
            Created by myself
            <br />
            Mock-up on Figma
            <br />
            Repository on GitHub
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
              <div className="project-media">
                <img className="site-shot" src={image} alt={`${titles[index]} project preview`} />
              </div>

              <div className="project-note">
                <h2>{titles[index]}</h2>
                <p>{descriptions[index]}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="closing">
        <h2>And every job and school projects...</h2>
      </section>

      <div className="footer-bar">
        <span>Be proud of yourself every time</span>
        <span aria-hidden="true"> ★</span>
      </div>

      <Footer />
    </main>
  )
}
