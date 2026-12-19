import {
  ArrowRight,
  Braces,
  BriefcaseBusiness,
  CalendarDays,
  CircleCheck,
  LayoutDashboard,
  MessageSquareCode,
  MonitorSmartphone,
  ServerCog,
  WandSparkles,
  Workflow,
} from 'lucide-react'

import { skills } from '@/profile'
import { SectionTitle } from './SectionTitle'

export function Skills() {
  return (
    <section id="skills" className="skills-section" aria-labelledby="skills-title">
      <div className="skills-layout">
        <div className="skills-intro">
          <SectionTitle id="skills-title" accent="Skills">
            Technical
          </SectionTitle>
          <p>
            A practical toolkit I use to build modern, scalable, and reliable web
            solutions.
          </p>
          <a className="button" href="#projects">
            View My Work <ArrowRight aria-hidden="true" />
          </a>
        </div>
        <ul className="skills">
          {Object.entries(skills).map(([name, icon]) => (
            <li key={name}>
              <span className="skill-icon" aria-hidden="true" data-skill={name}>
                {icon ? <img src={icon} alt="" width="32" height="32" /> : <Braces />}
              </span>
              {name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

const responsibilities = [
  'Build and maintain Laravel and React web applications.',
  'Optimize MySQL queries and improve performance across devices.',
  'Collaborate with cross-functional teams and review code.',
]

export function Experience() {
  return (
    <section
      id="experience"
      className="container light-panel experience"
      aria-labelledby="experience-title"
    >
      <SectionTitle id="experience-title" accent="Experience">
        Work
      </SectionTitle>
      <article className="job">
        <div className="job-heading">
          <BriefcaseBusiness className="job-icon" aria-hidden="true" />
          <div>
            <h3>Web Developer</h3>
            <p>
              <strong>GreeLogix</strong> · On-site, Pakistan
            </p>
          </div>
          <p className="job-period">
            <CalendarDays aria-hidden="true" />
            <span>
              <time dateTime="2024-02">Feb 2024</time> – Present
            </span>
          </p>
        </div>
        <ul>
          {responsibilities.map((item) => (
            <li key={item}>
              <CircleCheck aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
      </article>
    </section>
  )
}

const services = [
  {
    title: 'Custom Web Applications',
    description: 'Dashboards and client portals',
    icon: LayoutDashboard,
  },
  {
    title: 'Laravel Development',
    description: 'User roles and database design',
    icon: ServerCog,
  },
  {
    title: 'React UI Development',
    description: 'Responsive pages and forms',
    icon: MonitorSmartphone,
  },
  {
    title: 'API Development & Integration',
    description: 'REST APIs and payment gateways',
    icon: Workflow,
  },
  {
    title: 'AI-Assisted Prototyping',
    description: 'Interactive demos with Lovable',
    icon: WandSparkles,
  },
  {
    title: 'Prompt Engineering',
    description: 'Prompts for code reviews and tests',
    icon: MessageSquareCode,
  },
]

export function Services() {
  return (
    <section
      id="services"
      className="container light-panel services"
      aria-labelledby="services-title"
    >
      <div className="services-intro">
        <SectionTitle id="services-title">Services</SectionTitle>
        <p>
          A range of development services to turn your ideas into scalable, modern
          solutions.
        </p>
        <a className="button services-cta" href="#contact">
          Get in Touch <ArrowRight aria-hidden="true" />
        </a>
      </div>
      <ul className="services-grid">
        {services.map(({ title, description, icon: Icon }) => (
          <li key={title}>
            <span className="service-icon" aria-hidden="true">
              <Icon />
            </span>
            <div>
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
