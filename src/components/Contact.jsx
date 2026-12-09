import { useState } from 'react'
import { ArrowUpRight, Mail, Phone } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './BrandIcons'
import { contactDetails } from '../data/socialLinks'
import Reveal from './Reveal'

const topics = ['ML System', 'LLM / RAG App', 'MLOps & Deployment', 'Data & Analytics', 'Collaboration', 'Other']

export default function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [selected, setSelected] = useState([])

  const toggleTopic = (topic) => {
    setSelected((current) =>
      current.includes(topic) ? current.filter((item) => item !== topic) : [...current, topic],
    )
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const finalSubject = subject.trim() || 'Portfolio inquiry'
    const topicLine = selected.length ? `Topics: ${selected.join(', ')}` : ''
    const body = [`Name: ${name}`, `Email: ${email}`, topicLine, '', message]
      .filter(Boolean)
      .join('\n')
    const href = `mailto:${contactDetails.email}?subject=${encodeURIComponent(finalSubject)}&body=${encodeURIComponent(body)}`
    window.location.href = href
  }

  return (
    <section className="contact-section section-shell section-light" id="contact" aria-labelledby="contact-heading">
      <div className="container">
        <div className="contact-layout">
          <Reveal className="contact-intro">
            <p className="eyebrow">Contact</p>
            <h2 id="contact-heading" className="contact-intro__title">
              Let&apos;s build
              <br />
              something
              <br />
              <span className="contact-intro__muted">intelligent.</span>
            </h2>
            <p className="contact-intro__lede">
              Have an ML project, an LLM application, or an AI engineering challenge? I&apos;m open to
              remote Machine Learning Engineer opportunities and collaborations.
            </p>

            <div className="contact-direct">
              <a className="contact-direct__item" href={`mailto:${contactDetails.email}`}>
                <span className="contact-direct__icon" aria-hidden="true">
                  <Mail size={18} strokeWidth={1.7} />
                </span>
                <span>
                  <span className="contact-direct__label">Email</span>
                  <span className="contact-direct__value">{contactDetails.email}</span>
                </span>
              </a>
              <a
                className="contact-direct__item"
                href="https://wa.me/923433052023"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Contact Aniq Ramzan on WhatsApp"
              >
                <span className="contact-direct__icon" aria-hidden="true">
                  <Phone size={18} strokeWidth={1.7} />
                </span>
                <span>
                  <span className="contact-direct__label">WhatsApp / Phone</span>
                  <span className="contact-direct__value">{contactDetails.phone}</span>
                </span>
              </a>
            </div>

            <div className="contact-socials">
              <a href="https://github.com/aniq63" target="_blank" rel="noopener noreferrer" className="contact-social" aria-label="Aniq Ramzan on GitHub">
                <GithubIcon size={18} />
                <span>GitHub</span>
                <ArrowUpRight size={14} strokeWidth={1.7} aria-hidden="true" />
              </a>
              <a
                href="https://www.linkedin.com/in/aniq-ramzan-ai-learner/"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-social"
                aria-label="Aniq Ramzan on LinkedIn"
              >
                <LinkedinIcon size={18} />
                <span>LinkedIn</span>
                <ArrowUpRight size={14} strokeWidth={1.7} aria-hidden="true" />
              </a>
            </div>
          </Reveal>

          <Reveal className="contact-form-wrap" delay={120}>
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-field">
                <label htmlFor="name">Name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Your name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  required
                />
              </div>
              <div className="form-field">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  required
                />
              </div>
              <div className="form-field form-field--full">
                <label htmlFor="subject">Subject</label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  placeholder="What's this about?"
                  value={subject}
                  onChange={(event) => setSubject(event.target.value)}
                />
              </div>
              <div className="form-field form-field--full">
                <label htmlFor="message">Your message</label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="Tell me a bit about your project..."
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  required
                />
              </div>

              <div className="form-field form-field--full">
                <p className="form-label">What do you need?</p>
                <div className="topic-pills">
                  {topics.map((topic) => {
                    const active = selected.includes(topic)
                    return (
                      <button
                        key={topic}
                        type="button"
                        className={`topic-pill ${active ? 'is-active' : ''}`}
                        aria-pressed={active}
                        onClick={() => toggleTopic(topic)}
                      >
                        {topic}
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="form-actions form-field--full">
                <button type="submit" className="btn btn--primary">
                  Send Message
                  <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden="true" />
                </button>
                <p className="form-note">This will open your mail app with the details pre-filled.</p>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
