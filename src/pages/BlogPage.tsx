import '../styles/BlogPage.css'
import { Footer } from '../components/Footer'
import { Header } from '../components/Header'
import blogHero from '../assets/figma/blog-hero.png'
import bookImage from '../assets/figma/book.jpg'
import esportImage from '../assets/figma/esport.jpg'
import gamesImage from '../assets/figma/games.jpg'
import listenImage from '../assets/figma/listen.jpg'
import musicImage from '../assets/figma/music.jpg'
import playImage from '../assets/figma/play.jpg'
import readingImage from '../assets/figma/reading.jpg'
import sticker1 from '../assets/figma/sticker-1.png'
import sticker2 from '../assets/figma/sticker-2.png'
import sticker3 from '../assets/figma/sticker-3.png'
import sticker4 from '../assets/figma/sticker-4.png'
import sticker5 from '../assets/figma/sticker-5.png'
import sticker6 from '../assets/figma/sticker-6.png'
import sticker7 from '../assets/figma/sticker-7.png'
import sticker8 from '../assets/figma/sticker-8.png'

const hobbies = [
  { image: musicImage, title: 'Musique', description: 'Rock, K-pop et playlists sans fin.' },
  { image: gamesImage, title: 'Jeux vidéo', description: 'Entre expériences cozy et jeux compétitifs.' },
  { image: readingImage, title: 'Lecture', description: 'Dystopie, fantasy et science-fiction.' },
  { image: esportImage, title: 'Esport', description: 'Compétition, stratégie et esprit d’équipe.' },
]

// Modifier les images et les textes ici pour actualiser la section Currently.
const current = [
  { image: listenImage, category: 'Listening to', title: 'WyKiiiKiii', description: 'KiiiKiii' },
  { image: playImage, category: 'Playing', title: 'ReStory', description: 'Chill Electronics Repairs' },
  { image: bookImage, category: 'Reading', title: 'Alchemised', description: 'SenLinYu' },
]

const facts = [
  'Toujours de la musique quand je travaille.',
  'Grande fan de dystopie, fantastique et post-apo.',
  'Beaucoup trop d’heures sur des jeux compétitifs.',
  'Probablement une boisson chaude à côté.',
  'J’adore créer, même sans raison précise.',
  'Mon univers : pastel, cozy et un peu kawaii.',
]

const stickerPairs = [
  { paper: sticker1, illustration: sticker2 },
  { paper: sticker7, illustration: sticker8 },
  { paper: sticker5, illustration: sticker6 },
  { paper: sticker3, illustration: sticker4 },
]

export function BlogPage() {
  return (
    <main className="blog-page">
      <Header />

      <section className="personal-hero" id="blog-page" aria-labelledby="personal-title">
        <div className="personal-section personal-hero-inner">
          <div className="personal-introduction">
            <p className="personal-eyebrow">Hello, moi c’est Théa !</p>
            <h1 id="personal-title">A little more about me</h1>
            <p>
              Développeuse full-stack, passionnée par le backend, le cloud et tout
              ce qui me permet de donner vie à des idées.
            </p>
            <p>
              Curieuse et créative, j’aime expérimenter, apprendre et explorer de
              nouveaux univers. Quand je ne code pas, je suis probablement
              plongée dans un livre, en train d’écouter de la musique ou de jouer
              à un jeu vidéo.
            </p>
            <p>Ce sont d’ailleurs ces passions qui inspirent beaucoup de mes projets.</p>
          </div>

          <figure className="personal-polaroid">
            <span className="personal-tape" aria-hidden="true" />
            <div className="personal-portrait">
              <img src={blogHero} alt="Portrait illustré de Théa" width="334" height="441" />
            </div>
            <figcaption>That's me!</figcaption>
          </figure>
        </div>
      </section>

      <p className="personal-motto">Somewhere between code, books, music &amp; video games</p>

      <section className="personal-section" aria-labelledby="hobbies-title">
        <h2 className="personal-heading" id="hobbies-title">Things I love</h2>
        <div className="personal-hobbies">
          {hobbies.map(({ image, title, description }) => (
            <article className="personal-hobby" key={title}>
              <img src={image} alt="" loading="lazy" decoding="async" />
              <div className="personal-hobby-copy">
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="personal-currently" aria-labelledby="currently-title">
        <div className="personal-section">
          <h2 className="personal-heading" id="currently-title">Currently</h2>
          <div className="personal-current-grid">
            {current.map(({ image, category, title, description }) => (
              <article className="personal-current-card" key={category}>
                <img src={image} alt="" loading="lazy" decoding="async" />
                <div className="personal-current-copy">
                  <p className="personal-current-label">{category}</p>
                  <h3>{title}</h3>
                  <p className="personal-current-description">{description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="personal-section personal-facts" aria-labelledby="facts-title">
        <div className="personal-note">
          <h2 className="personal-heading" id="facts-title">Little things about me</h2>
          <ul>
            {facts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
        </div>

        <div className="personal-stickers" aria-hidden="true">
          {stickerPairs.map(({ paper, illustration }) => (
            <div className="personal-sticker" key={paper}>
              <img className="personal-sticker-paper" src={paper} alt="" loading="lazy" />
              <img className="personal-sticker-illustration" src={illustration} alt="" loading="lazy" />
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  )
}
