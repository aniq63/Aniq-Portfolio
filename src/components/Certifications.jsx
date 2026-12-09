import { ArrowUpRight, BookOpen, GraduationCap } from 'lucide-react'
import { articles } from '../data/articles'
import { certifications } from '../data/certifications'
import Reveal from './Reveal'

const education = [
  {
    school: 'Riphah International University',
    degree: 'BS Computer Science',
    note: 'Undergraduate, focused on Machine Learning & Artificial Intelligence',
    period: 'In progress',
  },
  {
    school: 'Kips College',
    degree: 'Intermediate Pre-Engineering',
    note: 'Major in Mathematics & Physics',
    period: 'Completed',
  },
  {
    school: 'Blessing Home High School',
    degree: 'Matriculation',
    note: 'Major in Mathematics & Computer Science',
    period: 'Completed',
  },
]

const certPreview = certifications.slice(0, 6)

export default function Certifications() {
  return (
    <section className="research-section section-shell section-light" id="research" aria-labelledby="research-heading">
      <div className="container">
        <div className="research-header">
          <Reveal className="research-header__left">
            <p className="eyebrow">Research &amp; Learning</p>
            <h2 id="research-heading" className="research-header__title">
              Always learning,
              <br />
              always building.
            </h2>
          </Reveal>
          <Reveal className="research-header__right" delay={100}>
            <p>
              Writing, certifications, and formal study that sharpen how I design and ship machine
              learning and AI engineering systems.
            </p>
          </Reveal>
        </div>

        <div className="research-block">
          <Reveal className="research-block__label">
            <span className="research-block__index">01</span>
            <h3>Writing</h3>
          </Reveal>
          <div className="writing-list">
            {articles.map((article, index) => (
              <Reveal key={article.id} delay={index * 40}>
                <a className="writing-row" href={article.href} target="_blank" rel="noopener noreferrer" aria-label={`Read article: ${article.title}`}>
                  <div className="writing-row__main">
                    <p className="writing-row__source">
                      <BookOpen size={14} strokeWidth={1.7} aria-hidden="true" />
                      {article.source}
                    </p>
                    <h4 className="writing-row__title">{article.title}</h4>
                    <p className="writing-row__excerpt">{article.excerpt}</p>
                  </div>
                  <span className="writing-row__action" aria-hidden="true">
                    <ArrowUpRight size={18} strokeWidth={1.7} />
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="research-split">
          <div className="research-block">
            <Reveal className="research-block__label">
              <span className="research-block__index">02</span>
              <h3>Education</h3>
            </Reveal>
            <div className="education-list">
              {education.map((item) => (
                <Reveal key={item.school} className="education-card">
                  <div className="education-card__icon" aria-hidden="true">
                    <GraduationCap size={22} strokeWidth={1.6} />
                  </div>
                  <div>
                    <p className="education-card__period">{item.period}</p>
                    <h4 className="education-card__degree">{item.degree}</h4>
                    <p className="education-card__school">{item.school}</p>
                    <p className="education-card__note">{item.note}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="research-block">
            <Reveal className="research-block__label">
              <span className="research-block__index">03</span>
              <h3>Certifications</h3>
            </Reveal>
            <div className="cert-list">
              {certPreview.map((cert, index) => {
                const Tag = cert.credential ? 'a' : 'div'
                const linkProps = cert.credential
                  ? { href: cert.credential, target: '_blank', rel: 'noreferrer noopener' }
                  : {}
                return (
                  <Reveal key={cert.id} delay={index * 30}>
                    <Tag className={`cert-row ${cert.credential ? 'is-linked' : ''}`} {...linkProps}>
                      <div className="cert-row__main">
                        <span className="cert-row__provider">{cert.provider}</span>
                        <span className="cert-row__title">{cert.title}</span>
                      </div>
                      {cert.credential ? (
                        <ArrowUpRight size={16} strokeWidth={1.7} className="cert-row__arrow" aria-hidden="true" />
                      ) : null}
                    </Tag>
                  </Reveal>
                )
              })}
              <Reveal delay={180}>
                <a
                  className="cert-more"
                  href="https://www.linkedin.com/in/aniq-ramzan-ai-learner/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>View all on LinkedIn</span>
                  <ArrowUpRight size={15} strokeWidth={1.7} aria-hidden="true" />
                </a>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
