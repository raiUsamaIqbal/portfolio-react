import {
  BriefcaseBusiness,
  ChevronDown,
  GraduationCap,
  MapPin,
  SquareTerminal,
} from 'lucide-react'
import claude from 'devicon/icons/claude/claude-original.svg'
import lovable from 'devicon/icons/lovable/lovable-original.svg'

import cursor from '@/assets/cursor.svg'
import codex from '@/assets/openai.svg'
import { profile } from '@/profile'
import './About.css'

const aiTools = [
  { name: 'Cursor', icon: cursor },
  { name: 'Claude', icon: claude },
  { name: 'Codex', icon: codex, className: 'codex-icon' },
  { name: 'Lovable', icon: lovable },
]

const background = [
  { icon: BriefcaseBusiness, label: 'Current role', value: 'Web Developer at GreeLogix' },
  { icon: MapPin, label: 'Based in', value: profile.location },
  { icon: GraduationCap, label: 'Education', value: 'BS Information Technology' },
]

function AiExperience() {
  return (
    <div className="ai-experience">
      <h3>
        <SquareTerminal /> AI &amp; prompt engineering
      </h3>
      <p>
        I use AI for prototyping, code review, and testing. My prompts pair relevant code
        with clear requirements, expected results, and edge cases.
      </p>
      <ul className="ai-tools" aria-label="AI tools I’ve worked with">
        {aiTools.map(({ name, icon, className }) => (
          <li key={name}>
            <img className={className} src={icon} alt="" width="30" height="30" />
            {name}
          </li>
        ))}
      </ul>
      <details>
        <summary>
          Example prompt <ChevronDown size={18} />
        </summary>
        <blockquote>
          Add a “Not marked” filter to a React attendance table backed by Laravel. Include
          only students with no attendance record for the selected date. Keep the existing
          class filter and add a test that excludes students marked absent.
        </blockquote>
      </details>
    </div>
  )
}

export function About() {
  return (
    <section id="about" className="container about" aria-labelledby="about-title">
      <div className="about-intro">
        <p className="eyebrow">Full-stack developer</p>
        <h2 id="about-title">
          About <span>me.</span>
        </h2>
        <p>
          I’m {profile.name}, a full-stack developer specializing in{' '}
          <strong>Laravel</strong> and <strong>React</strong>. I build responsive
          interfaces, integrate third-party APIs, and optimize MySQL queries for education
          and e-commerce platforms.
        </p>
      </div>
      <AiExperience />
      <ul className="about-facts">
        {background.map(({ icon: Icon, label, value }) => (
          <li key={label}>
            <Icon />
            <span>
              <small>{label}</small>
              {value}
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}
