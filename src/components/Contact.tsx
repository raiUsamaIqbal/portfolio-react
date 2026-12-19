import { useEffect, useState } from 'react'
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react'
import linkedin from 'devicon/icons/linkedin/linkedin-plain.svg'

import { navigation, profile } from '@/profile'
import { ContactForm } from './ContactForm'
import './Contact.css'

const emailLink = 'mailto:' + profile.email
const connections = [
  { label: 'Email', icon: <Mail />, href: emailLink, text: profile.email },
  {
    label: 'Phone',
    icon: <Phone />,
    href: 'tel:' + profile.phone.replaceAll(' ', ''),
    text: profile.phone,
  },
  {
    label: 'LinkedIn',
    icon: <img src={linkedin} alt="" />,
    href: profile.linkedin,
    text: 'Connect on LinkedIn',
    target: '_blank',
  },
]

function CopyEmail() {
  const [message, setMessage] = useState('')

  useEffect(() => {
    if (!message) return
    const timer = window.setTimeout(() => setMessage(''), 2600)
    return () => window.clearTimeout(timer)
  }, [message])

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setMessage('Email copied')
    } catch {
      setMessage('Select the email to copy it')
    }
  }

  return (
    <div className="copy-email">
      <button
        type="button"
        aria-label="Copy email address"
        title="Copy email address"
        onClick={copyEmail}
      >
        {message === 'Email copied' ? <Check /> : <Copy />}
      </button>
      <span role="status">{message}</span>
    </div>
  )
}

export function Contact() {
  return (
    <section
      id="contact"
      className="light-panel contact-banner"
      aria-labelledby="contact-title"
    >
      <div className="contact-copy">
        <p className="eyebrow">Get in touch</p>
        <h2 id="contact-title">
          Let’s <span>Talk.</span>
        </h2>
        <p>
          Hiring for your team or planning a project? I’d love to hear what you’re
          building.
        </p>
      </div>
      <ContactForm />
      <div className="contact-links">
        <ul className="contact-details">
          {connections.map(({ label, icon, href, text, target }) => (
            <li key={label}>
              <a href={href} target={target} rel="noreferrer">
                <span className="contact-icon" aria-hidden="true">
                  {label === 'LinkedIn' ? 'in' : icon}
                </span>
                {text}
                {target && <ArrowUpRight size={17} />}
              </a>
              {href === emailLink && <CopyEmail />}
            </li>
          ))}
        </ul>
        <a className="button" href={profile.cv} download>
          <Download /> Download CV
        </a>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-profile">
            <a className="brand" href="#home">
              <img src="/mark.svg" width="32" height="32" alt="" />
              {profile.name}
            </a>
            <p>Full-Stack Laravel &amp; React Developer</p>
          </div>
          <nav aria-label="Footer">
            {navigation.map((label) => (
              <a key={label} href={'#' + label.toLowerCase()}>
                {label}
              </a>
            ))}
          </nav>
          <div className="socials">
            {connections.map(({ label, icon, href, target }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target={target}
                rel="noreferrer"
              >
                {icon}
              </a>
            ))}
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </span>
          <span className="footer-location">
            <MapPin size={16} /> {profile.location}
          </span>
          <a href="#home">
            Back to top <ArrowUp size={17} />
          </a>
        </div>
      </div>
    </footer>
  )
}
