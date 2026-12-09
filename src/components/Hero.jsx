import { ArrowDownRight, Download } from 'lucide-react'
import Reveal from './Reveal'

export default function Hero() {
  return (
    <section className="hero section-dark" id="home" aria-label="Aniq Ramzan - Machine Learning Engineer">
      <div className="hero__inner container">
        <Reveal className="hero__copy">
          <p className="eyebrow">Machine Learning Engineer &middot; AI Engineer &middot; Pakistan</p>
          <h1 className="hero__title">
            <span className="hero__title-main">Aniq Ramzan</span>
            <span className="hero__title-sub">Machine Learning Engineer building scalable AI-powered products.</span>
          </h1>
          <p className="hero__lede">
            I design and ship production-oriented machine learning systems, LLM applications, agentic
            AI workflows, and RAG pipelines that move from experimentation to real-world deployment.
          </p>

          <div className="hero__actions">
            <a href="/cv/Aniq_Ramzan_CV.pdf" className="btn btn--primary" download="Aniq_Ramzan_CV.pdf">
              <Download size={16} strokeWidth={1.8} aria-hidden="true" />
              <span>Download CV</span>
            </a>
            <a href="#projects" className="hero__secondary">
              <span>Explore AI/ML projects</span>
              <ArrowDownRight size={16} strokeWidth={1.8} aria-hidden="true" />
            </a>
          </div>

          <div className="hero__meta">
            <span>Pakistan</span>
            <span className="hero__meta-dot" aria-hidden="true" />
            <span>Open to remote Machine Learning Engineer roles</span>
          </div>
        </Reveal>

        <Reveal className="hero__visual" delay={120}>
          <div className="hero__portrait-wrap">
            <div className="hero__backword" aria-hidden="true">
              <span>ANIQ</span>
              <span>RAMZAN</span>
            </div>

            <div className="hero__portrait" role="img" aria-label="Portrait placeholder representing Aniq Ramzan, Machine Learning Engineer">
              <div className="hero__portrait-frame">
                <div className="hero__portrait-silhouette" aria-hidden="true">
                  <svg viewBox="0 0 420 560" role="presentation">
                    <defs>
                      <linearGradient id="portraitFill" x1="0" x2="0" y1="0" y2="1">
                        <stop offset="0%" stopColor="#2b2b2f" />
                        <stop offset="100%" stopColor="#141416" />
                      </linearGradient>
                    </defs>
                    <ellipse cx="210" cy="168" rx="84" ry="96" fill="url(#portraitFill)" />
                    <path d="M72 560V372c0-84 62-136 138-136s138 52 138 136v188z" fill="url(#portraitFill)" />
                    <path
                      d="M128 206c14 52 48 84 82 84s68-32 82-84"
                      fill="none"
                      stroke="rgba(255,255,255,0.08)"
                      strokeWidth="3"
                    />
                  </svg>
                </div>
                <div className="hero__portrait-tag">
                  <span>ML / LLM / MLOps</span>
                </div>
              </div>
            </div>

            <div className="hero__badge">
              <span className="hero__badge-value">5+</span>
              <span className="hero__badge-label">end-to-end AI builds</span>
            </div>
          </div>
        </Reveal>
      </div>

      <div className="hero__bottom container" aria-hidden="true">
        <span>Based in Pakistan</span>
        <span className="hero__bottom-line" />
        <span>Scroll</span>
      </div>
    </section>
  )
}
