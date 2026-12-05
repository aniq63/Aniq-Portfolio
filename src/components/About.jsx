import Reveal from './Reveal'

const metrics = [
  { value: '5+', label: 'End-to-end AI projects shipped' },
  { value: '11+', label: 'Certifications & programs completed' },
  { value: '4', label: 'Articles published on ML & LLMs' },
]

export default function About() {
  return (
    <section className="about-section section-shell section-light" id="about">
      <div className="container">
        <div className="about-intro">
          <Reveal className="about-intro__heading">
            <p className="eyebrow">About</p>
            <h2 className="about-intro__title">
              Building intelligent systems that hold up in the real world.
            </h2>
          </Reveal>

          <Reveal className="about-intro__copy" delay={100}>
            <p>
              I&apos;m Aniq Ramzan, a Computer Science undergraduate at Riphah International University
              and a Machine Learning Engineer focused on practical ML systems, LLM applications, and
              production-minded software.
            </p>
            <p>
              I work across the full lifecycle&mdash;from data and modeling to APIs, evaluation,
              deployment, and monitoring&mdash;turning experiments into tools people can actually use.
            </p>
            <a className="text-link" href="#contact">
              <span>Let&apos;s work together</span>
              <span aria-hidden="true">↗</span>
            </a>
          </Reveal>
        </div>

        <Reveal className="about-statement" delay={60}>
          <p className="about-statement__eyebrow">The engineering mind</p>
          <h3 className="about-statement__title">
            <span>THAT BUILDS</span>
            <span className="about-statement__muted">INTELLIGENCE</span>
            <span>WITH PURPOSE.</span>
          </h3>
        </Reveal>

        <div className="about-proof">
          <Reveal className="about-metrics">
            {metrics.map((metric) => (
              <div className="metric" key={metric.label}>
                <div className="metric__value">{metric.value}</div>
                <p className="metric__label">{metric.label}</p>
              </div>
            ))}
          </Reveal>

          <Reveal className="about-showcase" delay={120}>
            <div className="showcase-card">
              <div className="showcase-card__top">
                <span className="showcase-card__label">What I build</span>
                <span className="showcase-card__index">AR / 01</span>
              </div>

              <div className="showcase-card__screen">
                <div className="showcase-card__window">
                  <div className="showcase-card__dots" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </div>
                  <div className="showcase-card__content">
                    <div className="showcase-card__code">
                      <p><span className="sc-dim"># production ML pipeline</span></p>
                      <p><span className="sc-accent">model</span> = train(data, features)</p>
                      <p><span className="sc-accent">insights</span> = evaluate(model, holdout)</p>
                      <p><span className="sc-accent">serve</span> = FastAPI(model)</p>
                      <p><span className="sc-dim">→ deployed, monitored, useful</span></p>
                    </div>
                    <div className="showcase-card__bars" aria-hidden="true">
                      <span style={{ width: '88%' }} />
                      <span style={{ width: '72%' }} />
                      <span style={{ width: '94%' }} />
                    </div>
                  </div>
                </div>
              </div>

              <div className="showcase-card__footer">
                <span>From raw data</span>
                <span className="showcase-card__line" aria-hidden="true" />
                <span>to deployed intelligence</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
