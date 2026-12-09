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
          <div className="hero__visual-wrap">
            <div className="hero__backword" aria-hidden="true">
              <span>ANIQ</span>
              <span>RAMZAN</span>
            </div>

            <div className="hero__panel" aria-label="Machine learning system overview">
              <div className="hero__panel-frame">
                <div className="hero__panel-top">
                  <span className="hero__panel-label">Production AI System</span>
                  <span className="hero__panel-status">From data to deployment</span>
                </div>

                <div className="hero__panel-screen">
                  <div className="hero__panel-window">
                    <div className="hero__panel-dots" aria-hidden="true">
                      <span />
                      <span />
                      <span />
                    </div>
                    <div className="hero__panel-flow" aria-hidden="true">
                      <svg className="hero__flow-svg" viewBox="0 0 520 260" role="presentation">
                        <defs>
                          <linearGradient id="flowLine" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#d4542a" stopOpacity="0.9" />
                            <stop offset="100%" stopColor="#f09a7a" stopOpacity="0.5" />
                          </linearGradient>
                        </defs>
                        <path d="M70 150 L170 150 L210 95 L310 95 L350 150 L450 150" fill="none" stroke="url(#flowLine)" strokeWidth="2.2" />
                        <path d="M170 150 L210 205 L310 205 L350 150" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" />
                        <g fill="#141416" stroke="#d4542a" strokeWidth="1.6">
                          <circle cx="70" cy="150" r="18" />
                          <circle cx="170" cy="150" r="18" />
                          <circle cx="260" cy="95" r="20" />
                          <circle cx="260" cy="205" r="18" />
                          <circle cx="350" cy="150" r="18" />
                          <circle cx="450" cy="150" r="20" />
                        </g>
                        <g fill="#f09a7a" fontSize="8" fontFamily="DM Sans, sans-serif" fontWeight="700" textAnchor="middle">
                          <text x="70" y="153">DATA</text>
                          <text x="170" y="153">FEAT</text>
                          <text x="260" y="98">MODEL</text>
                          <text x="260" y="208">EVAL</text>
                          <text x="350" y="153">API</text>
                          <text x="450" y="153">SHIP</text>
                        </g>
                        <g fill="#8f8f8b" fontSize="7.5" fontFamily="DM Sans, sans-serif" textAnchor="middle">
                          <text x="70" y="185">ingest</text>
                          <text x="170" y="185">engineer</text>
                          <text x="260" y="130">train / tune</text>
                          <text x="260" y="240">measure</text>
                          <text x="350" y="185">serve</text>
                          <text x="450" y="185">monitor</text>
                        </g>
                      </svg>
                      <div className="hero__panel-code">
                        <p><span className="sc-dim"># production ML pipeline</span></p>
                        <p><span className="sc-accent">model</span> = train(features, labels)</p>
                        <p><span className="sc-accent">app</span> = FastAPI(model).serve()</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="hero__panel-tags">
                  <span>LLM Apps</span>
                  <span>RAG</span>
                  <span>Agentic AI</span>
                  <span>MLOps</span>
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
