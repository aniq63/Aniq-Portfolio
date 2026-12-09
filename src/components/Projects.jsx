import { useMemo, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { GithubIcon } from './BrandIcons'
import { projects } from '../data/projects'
import ProjectVisual from './ProjectVisual'
import Reveal from './Reveal'

const filters = ['All', 'Generative AI', 'MLOps', 'Predictive ML']

function matchesFilter(project, filter) {
  if (filter === 'All') return true
  return project.categories.includes(filter)
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [showAll, setShowAll] = useState(false)

  const filtered = useMemo(() => projects.filter((project) => matchesFilter(project, activeFilter)), [activeFilter])
  const visible = showAll ? filtered : filtered.slice(0, 4)

  const handleFilter = (filter) => {
    setActiveFilter(filter)
    setShowAll(false)
  }

  return (
    <section className="projects-section section-shell section-dark" id="projects" aria-labelledby="projects-heading">
      <div className="container">
        <div className="projects-header">
          <Reveal className="projects-header__left">
            <p className="eyebrow">Projects</p>
            <h2 id="projects-heading" className="projects-header__title">
              AI &amp; machine learning
              <br />
              projects.
            </h2>
          </Reveal>
          <Reveal className="projects-header__right" delay={100}>
            <p>
              Production-oriented LLM apps, RAG systems, agentic AI workflows, and predictive ML
              projects&mdash;built end to end from problem to deployment.
            </p>
          </Reveal>
        </div>

        <Reveal className="projects-filters" delay={60}>
          <div className="filter-pills" aria-label="Project filters">
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                className={`filter-pill ${activeFilter === filter ? 'is-active' : ''}`}
                onClick={() => handleFilter(filter)}
                aria-pressed={activeFilter === filter}
              >
                {filter}
              </button>
            ))}
          </div>
          <span className="projects-count">
            {String(filtered.length).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
          </span>
        </Reveal>

        <div className="projects-grid">
          {visible.map((project, index) => (
            <Reveal key={project.id} className="projects-grid__item" delay={(index % 2) * 80}>
              <article className="project-card" aria-label={`${project.name} project`}>
                <div className={`project-card__media project-card__media--${project.visual}`}>
                  <ProjectVisual variant={project.visual} label={`${project.name} - ${project.subtitle}`} />
                  <div className="project-card__badges">
                    <span className="project-badge">{project.badge}</span>
                    <span className="project-badge project-badge--muted">{project.categoryLabel}</span>
                  </div>
                </div>

                <div className="project-card__body">
                  <div className="project-card__top">
                    <p className="project-card__subtitle">{project.subtitle}</p>
                    <h3 className="project-card__title">{project.name}</h3>
                    <p className="project-card__description">{project.description}</p>
                  </div>

                  <ul className="project-card__stack" aria-label={`${project.name} stack`}>
                    {project.stack.slice(0, 4).map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>

                  <div className="project-card__footer">
                    <div className="project-card__links">
                      {project.github ? (
                        <a
                          href={project.github}
                          className="project-link"
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View ${project.name} source code on GitHub`}
                        >
                          <GithubIcon size={16} />
                          <span>Source code</span>
                        </a>
                      ) : null}
                      {project.demo ? (
                        <a
                          href={project.demo}
                          className="project-link"
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open ${project.name} live demo`}
                        >
                          <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden="true" />
                          <span>Live demo</span>
                        </a>
                      ) : null}
                      {!project.github && !project.demo ? (
                        <span className="project-link project-link--muted">Private / internal build</span>
                      ) : null}
                    </div>
                    <span className="project-card__index">{String(index + 1).padStart(2, '0')}</span>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {filtered.length > 4 ? (
          <Reveal className="projects-more" delay={40}>
            <button type="button" className="btn btn--outline" onClick={() => setShowAll((value) => !value)}>
              {showAll ? 'Show less' : 'View all projects'}
            </button>
          </Reveal>
        ) : null}
      </div>
    </section>
  )
}
