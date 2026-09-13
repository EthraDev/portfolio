import '../styles/HomePage.css'
import homeBadge from '../assets/figma/home-badge.png'
import homeFlower from '../assets/figma/home-flower.png'
import homePortrait from '../assets/figma/home-portrait.png'
import homeTextureBottom from '../assets/figma/home-texture-bottom.png'
import homeTextureLeft from '../assets/figma/home-texture-left.png'
import homeTextureTop from '../assets/figma/home-texture-top.png'

export function HomePage() {
  return (
    <main className="home-page">
      <div className="home-block home-block-left">
        <img src={homeTextureLeft} alt="" />
      </div>
      <div className="home-block home-block-top">
        <img src={homeTextureTop} alt="" />
      </div>
      <div className="home-block home-block-bottom">
        <img src={homeTextureBottom} alt="" />
      </div>
      <div className="home-block home-block-flower">
        <img src={homeFlower} alt="" />
      </div>

      <img className="home-portrait" src={homePortrait} alt="Portrait de Théa Blachon" />
      <img className="home-badge" src={homeBadge} alt="" />

      <h1>
        Théa Blachon
        <br />
        <span>Portfolio</span>
      </h1>

      <p className="home-tagline">
        Fueled by
        <br />
        curiosity, creativity
        <br />
        and cozy vibes. ⭐
      </p>
    </main>
  )
}
