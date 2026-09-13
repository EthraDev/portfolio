import '../styles/AboutPage.css'
import { Footer } from '../components/Footer'
import { Header } from '../components/Header'
import aboutAngular from '../assets/figma/about-angular.png'
import aboutArt from '../assets/figma/about-art.png'
import aboutJs from '../assets/figma/about-js.png'
import aboutNode from '../assets/figma/about-node.png'
import aboutPython from '../assets/figma/about-python.png'
import aboutReact from '../assets/figma/about-react.png'
import aboutVue from '../assets/figma/about-vue.png'
import phone1 from '../assets/figma/phone-1.png'
import phone2 from '../assets/figma/phone-2.png'
import phone3 from '../assets/figma/phone-3.png'

export function AboutPage() {
  const phones = [phone1, phone2, phone3]
  const skills = [aboutPython, aboutReact, aboutAngular, aboutVue, aboutNode, aboutJs]

  return (
    <main className="about-page">
      <Header />

      <section className="phone-showcase" aria-label="Mobile project previews">
        {phones.map((phone, index) => (
          <div className="phone" key={phone}>
            <img
              src={phone}
              alt={`Mobile project ${index + 1}`}
            />
          </div>
        ))}
      </section>

      <section className="about-intro" id="about-page">
        <div className="about-notes">
          <article>
            <h1>✦ Creative by nature</h1>
            <p>La créativité a toujours eu une place importante dans ce que je fais. J’aime imaginer, expérimenter et partir d’une idée pour progressivement lui donner forme. Dans le développement comme dans mes projets personnels, j’accorde autant d’importance à la manière dont quelque chose fonctionne qu’à l’expérience que cela procure. J’aime particulièrement les projets qui me permettent de réfléchir, de proposer mes propres idées et d’apporter une vraie touche personnelle au résultat final.</p>
          </article>
          <article>
            <h1>✦ Curious about everything</h1>
            <p>Je suis naturellement très curieuse et j’aime découvrir de nouveaux domaines, comprendre comment les choses fonctionnent et apprendre en expérimentant. C’est aussi ce qui explique mon profil assez polyvalent : je préfère explorer différentes facettes du développement plutôt que de rester enfermée dans un seul domaine. Chaque nouveau projet est pour moi l’occasion d’apprendre quelque chose, de tester de nouvelles idées et d’élargir progressivement mes compétences.</p>
          </article>
        </div>

        <img className="about-art" src={aboutArt} alt="Illustration of creative digital work" />
      </section>

      <section className="skills">
        <h2>My principal technical skills</h2>
        <div className="skills-row">
          {skills.map((skill) => (
            <img key={skill} src={skill} alt="" />
          ))}
        </div>
      </section>

      <Footer />
    </main>
  )
}
