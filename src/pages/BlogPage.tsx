import '../styles/BlogPage.css'
import { Footer } from '../components/Footer'
import { Header } from '../components/Header'
import blogHero from '../assets/figma/blog-hero.png'
import bookIcon from '../assets/figma/book-icon.png'
import bookImage from '../assets/figma/book.jpg'
import esportImage from '../assets/figma/esport.jpg'
import gamesImage from '../assets/figma/games.jpg'
import listenIcon from '../assets/figma/listen-icon.png'
import listenImage from '../assets/figma/listen.jpg'
import musicImage from '../assets/figma/music.jpg'
import noteImage from '../assets/figma/note.png'
import playIcon from '../assets/figma/play-icon.png'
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

export function BlogPage() {
  const categories = [
    { image: musicImage, title: 'Musique' },
    { image: gamesImage, title: 'Jeux vidéo' },
    { image: readingImage, title: 'Lecture' },
    { image: esportImage, title: 'Esport' },
  ]

  const current = [
    { image: listenImage, icon: listenIcon, title: 'Listening to', text: 'WyKiiiKiii - KiiiKiii' },
    { image: playImage, icon: playIcon, title: 'Playing', text: 'ReStory: Chill Electronics Repairs' },
    { image: bookImage, icon: bookIcon, title: 'Reading', text: 'Alchemised' },
  ]

  const stickerPairs = [
    { label: sticker1, icon: sticker2 },
    { label: sticker7, icon: sticker8 },
    { label: sticker5, icon: sticker6 },
    { label: sticker3, icon: sticker4 },
  ]

  return (
    <main className="blog-page">
      <Header />

      <section className="blog-hero" id="blog-page">
        <div className="blog-bio">
          <h1>About me</h1>
          <p>
            Hello, moi c'est Théa ! 👋 
            <br />
            Développeuse spécialisée en Full-stack, DevOps & Cloud, j'aime avant tout créer, expérimenter et donner vie à des idées — que ce soit à travers du code, un projet perso ou un design fait à 2h du matin parce qu'une idée m'est passée par la tête.
Curieuse et créative, j'aime toucher à différents univers et apprendre de nouvelles choses. Si mon cœur penche plutôt vers le Backend et le Cloud, j'aime aussi sortir de ma zone de confort avec du Frontend, de l'IA ou simplement une nouvelle techno que j'ai envie de découvrir.
Et quand je ne code pas, il y a de grandes chances que je sois plongée dans un livre, avec de la musique dans les oreilles ou sur un jeu vidéo. Ce sont d'ailleurs ces univers qui inspirent beaucoup les projets que je crée.
          </p>
        </div>

        <div className="blog-portrait">
          <img src={blogHero} alt="Portrait de Théa" />
        </div>
      </section>

      <p className="blog-motto">Somewhere between code, books, music &amp; video games ✨</p>

      <section className="category-strip">
        {categories.map((category) => (
          <article className="category" key={category.title}>
            <img src={category.image} alt={category.title} />
            <strong>{category.title}</strong>
          </article>
        ))}
      </section>

      <section className="currently">
        <h2>Currently ✨</h2>
        <div className="current-grid">
          {current.map((item) => (
            <article className="current-card" key={item.title}>
              <header>
                <img src={item.icon} alt="" />
                <span>{item.title}</span>
              </header>
              <img src={item.image} alt={item.title} />
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="blog-note">
        <div className="note-card">
          <img className="note-background" src={noteImage} alt="" />
          <p>
            🎵 Toujours de la musique quand je travaille
            <br />
            📖 Grande fan de dystopie, fantastique &amp; post-apo
            <br />
            🎮 Beaucoup trop d'heures sur des jeux compétitifs
            <br />
            ☕ Probablement une boisson chaude à côté
            <br />
            🎨 J'adore créer, même sans raison précise
            <br />
            ♡ Mon univers : pastel, cozy &amp; un peu kawaii
          </p>
        </div>

        <div className="stickers" aria-label="Stickers">
          {stickerPairs.map((pair, index) => (
            <div className="sticker-pair" key={pair.label}>
              <img className="sticker-label" src={pair.label} alt="" />
              <img className="sticker-icon" src={pair.icon} alt={`Illustration décorative ${index + 1}`} />
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  )
}
