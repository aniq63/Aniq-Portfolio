import { ArrowUpRight } from 'lucide-react'
import Reveal from './Reveal'

const roles = [
  {
    index: '01',
    title: 'Machine Learning Engineering Intern',
    company: 'Pulse Energies',
    location: 'Remote',
    dates: 'July 2026 - September 2026',
    summary:
      'Worked on PulsePredict, an energy demand forecasting project, contributing across the ML lifecycle from data to deployment.',
    startup: {
      name: 'Pulse Energies',
      tagline: 'Energy forecasting & demand intelligence',
      href: 'https://pulseenergies.com/',
      image: '/1770150895970.jfif',
    },
    points: [
      'Built an end-to-end Python pipeline for energy demand forecasting (preprocessing, feature engineering, training, evaluation, inference) with Pandas and NumPy across PJM, MISO, ISNE, NYIS, and SWPP market datasets.',
      'Chose soft gating over hard switching to combine specialized forecasting models, so predictions blend across weather regimes instead of changing abruptly, improving held-out performance to 0.90 MAPE / 0.93 MAE.',
      'Built and integrated FastAPI REST inference endpoints to serve predictions, connecting trained models to a production-oriented workflow.',
      'Built model validation and monitoring tooling to track production metrics and catch regressions after each retrain.',
    ],
    stack: ['Python', 'Pandas', 'NumPy', 'FastAPI', 'Time-series forecasting'],
  },
]

export default function Experience() {
  return (
    <section className="experience-section section-shell section-light" id="experience" aria-labelledby="experience-heading">
      <div className="container">
        <div className="experience-header">
          <Reveal className="experience-header__left">
            <p className="eyebrow">Career Journey</p>
            <h2 id="experience-heading" className="experience-header__title">
              Machine learning experience
              <br />
              in real systems.
            </h2>
          </Reveal>
          <Reveal className="experience-header__right" delay={100}>
            <p>
              Hands-on ML engineering where models meet production&mdash;shipping work that has to be
              accurate, measurable, and useful.
            </p>
          </Reveal>
        </div>

        <div className="experience-list">
          {roles.map((role, idx) => (
            <Reveal className="experience-row" key={role.index} delay={idx * 80}>
              <div className="experience-row__index">{role.index}</div>

              <div className="experience-row__main">
                <div className="experience-row__top">
                  <div>
                    <p className="experience-row__company">
                      {role.company} <span>/ {role.location}</span>
                    </p>
                    <h3 className="experience-row__title">{role.title}</h3>
                  </div>
                  <p className="experience-row__dates">{role.dates}</p>
                </div>

                {role.startup ? (
                  <a
                    className="experience-startup"
                    href={role.startup.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={`Visit ${role.startup.name}`}
                  >
                    <span className="experience-startup__media">
                      <img
                        src={role.startup.image}
                        alt={`${role.startup.name} logo - energy forecasting and demand intelligence startup`}
                        width="200"
                        height="200"
                        loading="lazy"
                        decoding="async"
                      />
                    </span>
                    <span className="experience-startup__body">
                      <span className="experience-startup__label">Startup</span>
                      <span className="experience-startup__name">{role.startup.name}</span>
                      <span className="experience-startup__tagline">{role.startup.tagline}</span>
                    </span>
                    <span className="experience-startup__arrow" aria-hidden="true">
                      <ArrowUpRight size={18} strokeWidth={1.7} />
                    </span>
                  </a>
                ) : null}

                <p className="experience-row__summary">{role.summary}</p>

                <ul className="experience-row__points">
                  {role.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>

                <ul className="experience-row__stack" aria-label="Technologies">
                  {role.stack.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
