import { useRef } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, BrainCircuit, Database, LineChart, Rocket, Workflow } from 'lucide-react'
import Reveal from './Reveal'

const services = [
  {
    id: 'ml-systems',
    icon: BrainCircuit,
    title: 'ML Systems',
    description:
      'End-to-end machine learning solutions, from data preparation and feature engineering to training, evaluation, and iteration.',
  },
  {
    id: 'llm-apps',
    icon: Workflow,
    title: 'LLM & RAG Apps',
    description:
      'Intelligent applications powered by large language models, retrieval pipelines, and grounded document understanding.',
  },
  {
    id: 'backend-apis',
    icon: Database,
    title: 'Backend & APIs',
    description:
      'Fast, reliable inference services and data backends that connect models to real products and workflows.',
  },
  {
    id: 'mlops',
    icon: Rocket,
    title: 'MLOps & Deployment',
    description:
      'Containerized, tracked, and monitored ML workflows that move experiments safely into production.',
  },
  {
    id: 'analytics',
    icon: LineChart,
    title: 'Data & Analytics',
    description:
      'Turning raw datasets into clear signals, forecasts, and decision-ready insights through rigorous analysis.',
  },
]

export default function Services() {
  const trackRef = useRef(null)

  const scrollTrack = (direction) => {
    const node = trackRef.current
    if (!node) return
    const amount = Math.min(node.clientWidth * 0.82, 420)
    node.scrollBy({ left: direction * amount, behavior: 'smooth' })
  }

  return (
    <section className="services-section section-shell section-dark" id="services" aria-labelledby="services-heading">
      <div className="container">
        <div className="services-header">
          <Reveal className="services-header__left">
            <p className="eyebrow">Services</p>
            <h2 id="services-heading" className="services-header__title">
              Machine learning engineering
              <br />
              services.
            </h2>
          </Reveal>
          <Reveal className="services-header__right" delay={100}>
            <p>
              Practical AI engineering across the ML lifecycle&mdash;from model development to
              deployment&mdash;built to solve real product problems.
            </p>
            <a className="btn btn--outline" href="#contact">
              Discuss a project
            </a>
          </Reveal>
        </div>

        <div className="services-layout">
          <div className="services-rail" aria-hidden="true">
            <span className="services-rail__label">SCROLL</span>
            <span className="services-rail__line" />
            <span className="services-rail__label">01 / 05</span>
          </div>

          <div className="services-track-wrap">
            <div className="services-track" ref={trackRef} tabIndex={0} aria-label="Services">
              {services.map((service, index) => {
                const Icon = service.icon
                return (
                  <article className="service-card" key={service.id}>
                    <div className="service-card__top">
                      <span className="service-card__icon">
                        <Icon size={22} strokeWidth={1.7} aria-hidden="true" />
                      </span>
                      <span className="service-card__arrow" aria-hidden="true">
                        <ArrowUpRight size={18} strokeWidth={1.7} />
                      </span>
                    </div>
                    <div className="service-card__body">
                      <p className="service-card__index">0{index + 1}</p>
                      <h3 className="service-card__title">{service.title}</h3>
                      <p className="service-card__description">{service.description}</p>
                    </div>
                  </article>
                )
              })}
            </div>

            <div className="services-controls">
              <button type="button" className="services-control" onClick={() => scrollTrack(-1)} aria-label="Scroll services left">
                <ArrowLeft size={18} strokeWidth={1.8} />
              </button>
              <button type="button" className="services-control" onClick={() => scrollTrack(1)} aria-label="Scroll services right">
                <ArrowRight size={18} strokeWidth={1.8} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
