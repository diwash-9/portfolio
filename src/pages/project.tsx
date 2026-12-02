import { Link, useParams } from "react-router-dom"
import { PageHeader } from "@/components/page-header"
import { Seo } from "@/components/seo"
import { projects } from "@/data/projects"
import { site } from "@/data/site"

export default function ProjectDetail() {
  const { slug } = useParams()
  const index = projects.findIndex((project) => project.slug === slug)
  const project = index >= 0 ? projects[index] : undefined

  if (!project) {
    return (
      <div className="container-editorial page">
        <Seo
          title={`Project not found — ${site.name}`}
          description="No project lives at this address."
          path="/projects"
        />
        <div className="flex max-w-xl flex-col items-start gap-5">
          <h1 className="page-title">No project here.</h1>
          <p className="text-muted-foreground">
            That one either moved or never existed.
          </p>
          <Link to="/projects" className="btn btn-outline">
            Back to projects
          </Link>
        </div>
      </div>
    )
  }

  const prev = projects[(index - 1 + projects.length) % projects.length]
  const next = projects[(index + 1) % projects.length]

  const schema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.summary,
    url: `${site.url}/projects/${project.slug}`,
    creator: {
      "@type": "Person",
      name: site.name,
      url: site.url,
    },
    sameAs: project.links.map((link) => link.href),
    keywords: project.specs.map((spec) => spec.value).join(", "),
  }

  return (
    <div className="container-editorial page">
      <Seo
        title={`${project.title} — ${site.name}`}
        description={project.tagline}
        path={`/projects/${project.slug}`}
        ogImage={`/og/${project.id}.png`}
        ogType="article"
        jsonLd={schema}
      />

      <Link
        to="/projects"
        className="text-link mb-8 text-muted-foreground hover:text-foreground"
      >
        All projects
      </Link>

      <PageHeader title={project.title} lede={project.tagline}>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <span className="meta">{project.kind}</span>
          <span className="text-border-strong" aria-hidden="true">
            /
          </span>
          <span className="meta">{project.status}</span>
          {project.nativeTitle ? (
            <span className="font-display text-2xl" lang="ne">
              {project.nativeTitle}
            </span>
          ) : null}
        </div>
      </PageHeader>

      <div className="page-content grid gap-12 lg:grid-cols-12">
        <div className="flex min-w-0 flex-col gap-12 lg:col-span-7">
          <p className="lead">{project.summary}</p>

          <section className="flex flex-col gap-4">
            <h2 className="text-xl font-semibold tracking-tight">
              The problem
            </h2>
            <p className="max-w-2xl text-muted-foreground">{project.problem}</p>
          </section>

          <section className="flex flex-col gap-4">
            <h2 className="text-xl font-semibold tracking-tight">
              What it does
            </h2>
            <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {project.features.map((feature) => (
                <li
                  key={feature}
                  className="border-t border-border pt-2 text-sm"
                >
                  {feature}
                </li>
              ))}
            </ul>
          </section>

          {project.diagram ? (
            <section className="flex flex-col gap-4">
              <h2 className="text-xl font-semibold tracking-tight">
                Unlock path
              </h2>
              <pre className="w-full min-w-0 overflow-x-auto border border-border bg-surface p-4 font-mono text-xs leading-relaxed">
                <code>{project.diagram}</code>
              </pre>
            </section>
          ) : null}
        </div>

        <div className="min-w-0 lg:col-span-4 lg:col-start-9">
          <dl className="meta-list border-t border-foreground">
            <div className="meta-row">
              <dt className="meta-label">Role</dt>
              <dd className="meta-value">{project.role}</dd>
            </div>
            <div className="meta-row">
              <dt className="meta-label">Status</dt>
              <dd className="meta-value">{project.status}</dd>
            </div>
            {project.specs.map((spec) => (
              <div className="meta-row" key={spec.label}>
                <dt className="meta-label">{spec.label}</dt>
                <dd className="meta-value">{spec.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-7 flex flex-col gap-2">
            {project.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline justify-between"
              >
                {link.label}
              </a>
            ))}
            {project.note ? (
              <p className="mt-2 text-xs text-muted-foreground">
                {project.note}
              </p>
            ) : null}
          </div>
        </div>
      </div>

      <nav
        aria-label="Other projects"
        className="mt-16 grid gap-px border-t border-border pt-8 sm:grid-cols-2"
      >
        <Link
          to={`/projects/${prev.slug}`}
          className="group flex flex-col gap-2 border-b border-border py-5 sm:border-r sm:border-b-0 sm:pr-8"
        >
          <span className="meta">Previous</span>
          <span className="font-display text-3xl leading-none transition-colors group-hover:text-accent">
            {prev.title}
          </span>
        </Link>
        <Link
          to={`/projects/${next.slug}`}
          className="group flex flex-col gap-2 py-5 sm:items-end sm:pl-8"
        >
          <span className="meta">Next</span>
          <span className="font-display text-3xl leading-none transition-colors group-hover:text-accent">
            {next.title}
          </span>
        </Link>
      </nav>
    </div>
  )
}
