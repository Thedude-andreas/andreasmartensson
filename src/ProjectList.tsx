import { Icon } from './Icon'
import type { Destination, Project } from './projects'

function ProjectLink({
  link,
  project,
  login = false,
}: {
  link: Destination
  project: string
  login?: boolean
}) {
  return (
    <a
      className="action"
      href={link.href}
      aria-label={link.label + ' · ' + project}
      target="_blank"
      rel="noopener noreferrer"
    >
      {login && <Icon name="lock" />}
      {link.label} <Icon name="external" />
    </a>
  )
}

function ProjectRow({ project }: { project: Project }) {
  const info = (
    <>
      <span className="project-name">
        <Icon name={project.icon} />
        {project.name}
      </span>
      <span className="summary">{project.summary}</span>
    </>
  )

  if (project.kind === 'description') {
    return (
      <>
        <details>
          <summary className="project-row">
            {info}
            <span className="action">
              <span className="expand">Details</span>
              <span className="collapse">Close</span>
              <span className="toggle" aria-hidden="true" />
            </span>
          </summary>
          <p className="description">{project.text}</p>
        </details>
        {project.link && <ProjectLink link={project.link} project={project.name} />}
      </>
    )
  }

  return (
    <div className="project-row">
      {info}
      {project.kind === 'direct' && <ProjectLink link={project.link} project={project.name} />}
      {project.kind === 'login' && (
        <ProjectLink link={{ label: 'Sign in', href: project.href }} project={project.name} login />
      )}
      {project.kind === 'restricted' && (
        <span className="action restricted">
          <Icon name="lock" />
          Account required
        </span>
      )}
    </div>
  )
}

export function ProjectList({ projects }: { projects: Project[] }) {
  return (
    <ul className="projects">
      {projects.map((project) => (
        <li key={project.name}>
          <ProjectRow project={project} />
        </li>
      ))}
    </ul>
  )
}
