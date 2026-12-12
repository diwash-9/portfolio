import { Link } from "react-router-dom"
import { PageHeader } from "@/components/page-header"
import { ProjectRow } from "@/components/project-row"
import { Seo } from "@/components/seo"
import { projects } from "@/data/projects"
import { site } from "@/data/site"

export default function Projects() {
  return (
    <div className="container-editorial page">
      <Seo
        title={`Projects — ${site.name}`}
        description="Bidhan, Matchday, and CheckAnything: web applications Devraj Khatiwada has carried from idea to something people use."
        path="/projects"
        ogImage="/og/projects.png"
      />

      <PageHeader
        title="Software built end to end."
        lede="Three applications carried from an idea to something people use, with the decisions, trade-offs, and stack behind each one."
      />

      <div className="page-content">
        <div className="project-list">
          {projects.map((project) => (
            <ProjectRow key={project.id} project={project} level={2} />
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-lg text-sm text-muted-foreground">
            Smaller experiments, coursework, and Linux utilities live in the
            archive.
          </p>
          <Link to="/archive" className="text-link">
            Browse the archive
          </Link>
        </div>
      </div>
    </div>
  )
}
