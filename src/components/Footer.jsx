import { ArrowUpRight } from 'lucide-react'
import { contactDetails } from '../data/socialLinks'

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

const profileLinks = [
  { label: 'GitHub', href: 'https://github.com/aniq63' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/aniq-ramzan-ai-learner/' },
  { label: 'Medium', href: 'https://medium.com/@aniqramzan5758' },
  { label: 'Kaggle', href: 'https://www.kaggle.com/aniqramzan' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer section-dark">
      <div className="container">
        <div className="footer-cta">
          <div>
            <p className="footer-cta__eyebrow">Ready to build?</p>
            <h2 className="footer-cta__title">
              Let&apos;s make something
              <br />
              <span className="footer-cta__muted">worth shipping.</span>
            </h2>
          </div>
          <a className="btn btn--primary footer-cta__button" href={`mailto:${contactDetails.email}`}>
            Start a conversation
            <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden="true" />
          </a>
        </div>

        <div className="footer-main">
          <div className="footer-brand">
            <div className="footer-brand__mark" aria-hidden="true">AR</div>
            <p className="footer-brand__name">Aniq Ramzan</p>
            <p className="footer-brand__role">Machine Learning Engineer &middot; AI Engineer</p>
          </div>

          <div className="footer-col">
            <p className="footer-col__label">Quick links</p>
            <ul className="footer-links">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <p className="footer-col__label">Profiles</p>
            <ul className="footer-links">
              {profileLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} target="_blank" rel="noopener noreferrer">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <p className="footer-col__label">Location</p>
            <p className="footer-col__text">Pakistan</p>
            <p className="footer-col__text footer-col__text--muted">Available for remote work worldwide</p>
          </div>

          <div className="footer-col">
            <p className="footer-col__label">Contact</p>
            <a className="footer-col__link" href={`mailto:${contactDetails.email}`}>{contactDetails.email}</a>
            <a className="footer-col__link" href={contactDetails.phoneHref}>{contactDetails.phone}</a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {year} Aniq Ramzan. All rights reserved.</p>
          <p className="footer-bottom__note">Machine Learning Engineer portfolio built with care &amp; curiosity.</p>
        </div>
      </div>
    </footer>
  )
}
