import { Link } from "react-router-dom"
import type { Project } from "@/data/projects"

export function ProjectRow({
  project,
  level = 3,
}: {
  project: Project
  level?: 2 | 3
}) {
  const Heading = level === 2 ? "h2" : "h3"
  const stack = project.specs.find((spec) => spec.label === "Stack")?.value
  const external = project.links.filter((link) => link.label !== "Repository")

  return (
    <article className="project-row">
      <div>
        <p className="meta">
          {project.kind}, {project.status}
        </p>
        <Heading className="project-row-title mt-3">
          <Link to={`/projects/${project.slug}`}>
            {project.title}
            {project.nativeTitle ? (
              <>
                {" "}
                <span
                  className="ml-3 align-middle text-[0.62em] text-muted-foreground"
                  lang="ne"
                >
                  {project.nativeTitle}
                </span>
              </>
            ) : null}
          </Link>
        </Heading>
        <p className="project-row-tagline">{project.tagline}</p>
        <p className="project-row-summary">{project.summary}</p>
        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
          <Link to={`/projects/${project.slug}`} className="text-link">
            Read the case study
          </Link>
          {external.slice(0, 1).map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link text-muted-foreground hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>

      <div className="project-row-meta">
        {stack ? (
          <dl className="meta-list">
            <div className="meta-row">
              <dt className="meta-label">Stack</dt>
              <dd className="meta-value">{stack}</dd>
            </div>
            <div className="meta-row">
              <dt className="meta-label">Status</dt>
              <dd className="meta-value">{project.status}</dd>
            </div>
          </dl>
        ) : null}
      </div>
    </article>
  )
}
