import { useState } from 'react'
import { ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react'

import { projects, type Project } from '@/projects'
import { SectionTitle } from './SectionTitle'
import './Projects.css'

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project">
      <div className={'project-cover ' + project.cover} aria-hidden="true">
        {project.screenshot && <img src={project.screenshot} alt="" loading="lazy" />}
      </div>
      <div className="project-info">
        <h3>
          <a href={project.href} target="_blank" rel="noreferrer">
            {project.name}
            <ExternalLink aria-hidden="true" />
          </a>
        </h3>
        <p>{project.summary}</p>
        <ul className="tags" aria-label="Technologies">
          {project.stack.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </div>
    </article>
  )
}

export function Projects() {
  const [start, setStart] = useState(0)
  const ordered = [...projects.slice(start), ...projects.slice(0, start)]

  function move(direction: number) {
    setStart((index) => (index + direction + projects.length) % projects.length)
  }

  return (
    <section
      className="container projects"
      id="projects"
      aria-labelledby="projects-title"
      aria-roledescription="carousel"
    >
      <div className="projects-heading">
        <SectionTitle id="projects-title">Featured Projects</SectionTitle>
        <div className="project-controls">
          <span className="project-count">{projects.length} projects</span>
          <button
            type="button"
            onClick={() => move(-1)}
            aria-label="Previous project"
            aria-controls="project-grid"
          >
            <ChevronLeft />
          </button>
          <button
            type="button"
            onClick={() => move(1)}
            aria-label="Next project"
            aria-controls="project-grid"
          >
            <ChevronRight />
          </button>
        </div>
      </div>
      <span role="status" className="visually-hidden">
        {ordered[0].name}, project {start + 1} of {projects.length}
      </span>
      <div className="project-grid" id="project-grid">
        {ordered.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </div>
    </section>
  )
}
