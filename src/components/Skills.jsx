import { ArrowUpRight } from 'lucide-react'
import { skillGroups } from '../data/skills'
import Reveal from './Reveal'
import TechLogo, { hasTechLogo } from './TechLogo'

const featured = ['Python', 'PyTorch', 'FastAPI', 'LangChain', 'PostgreSQL', 'Docker', 'MLflow', 'Hugging Face Transformers']
const featuredLogos = new Set(featured)

const toolItems = [
  ...featured.map((name) => ({ name, icon: name })),
  ...skillGroups
    .flatMap((group) => group.skills)
    .filter((name) => !featuredLogos.has(name))
    .map((name) => ({ name, icon: name })),
]
  .filter((item) => hasTechLogo(item.icon))
  .filter((item, index, list) => list.findIndex((entry) => entry.name === item.name) === index)

export default function Skills() {
  return (
    <section className="skills-section section-shell section-light" id="skills" aria-labelledby="skills-heading">
      <div className="container">
        <div className="skills-header">
          <Reveal className="skills-header__left">
            <p className="eyebrow">Tools &amp; Tech Stack</p>
            <h2 id="skills-heading" className="skills-header__title">
              Machine learning &amp; AI
              <br />
              engineering stack.
            </h2>
          </Reveal>
          <Reveal className="skills-header__right" delay={100}>
            <p>
              From data pipelines and model training to LLM apps, FastAPI backends, and
              deployment&mdash;these are the tools I use to build and ship reliable AI/ML products.
            </p>
            <a className="text-link" href="https://github.com/aniq63" target="_blank" rel="noopener noreferrer">
              <span>See projects on GitHub</span>
              <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" />
            </a>
          </Reveal>
        </div>

        <Reveal className="tools-grid" delay={60}>
          {toolItems.map((tool) => (
            <div className="tool-card" key={tool.name}>
              <span className="tool-card__icon">
                <TechLogo name={tool.icon} size={26} />
              </span>
              <span className="tool-card__name">{tool.name}</span>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
