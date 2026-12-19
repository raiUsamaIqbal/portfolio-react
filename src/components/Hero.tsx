import { ArrowRight, Download } from 'lucide-react'

import laptop from '@/assets/laptop.webp'
import { coreSkills, profile, skills } from '@/profile'
import './Hero.css'

export function Hero() {
  return (
    <section id="home" aria-labelledby="intro">
      <div className="hero">
        <img
          className="hero-art"
          src={laptop}
          alt=""
          width="1747"
          height="900"
          fetchPriority="high"
        />
        <div className="container hero-copy">
          <p className="eyebrow">Web development</p>
          <h1 id="intro">
            Full-Stack <span>Laravel &amp; React</span> Developer.
          </h1>
          <p className="intro-copy">
            I build scalable, secure, and high-performance web applications with modern
            technologies.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">
              View Projects <ArrowRight />
            </a>
            <a className="button button-secondary" href={profile.cv} download>
              Download CV <Download />
            </a>
          </div>
        </div>
      </div>
      <ul className="container stack" aria-label="Core technologies">
        {coreSkills.map((name) => (
          <li key={name}>
            <img src={skills[name] ?? undefined} width="32" height="32" alt="" />
            {name}
          </li>
        ))}
      </ul>
    </section>
  )
}
