import About from './components/About'
import Certifications from './components/Certifications'
import Contact from './components/Contact'
import Experience from './components/Experience'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import Navbar from './components/Navbar'
import Projects from './components/Projects'
import Services from './components/Services'
import Skills from './components/Skills'
import { useActiveSection } from './hooks/useActiveSection'

const SECTION_IDS = ['home', 'about', 'services', 'experience', 'projects', 'research', 'contact']

export default function App() {
  const activeId = useActiveSection(SECTION_IDS)

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Navbar activeId={activeId} />

      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Services />
        <Experience />
        <Projects />
        <Certifications />
        <Contact />
        <Marquee />
      </main>

      <Footer />
    </>
  )
}
