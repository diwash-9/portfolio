import { Link } from "react-router-dom"
import { CopyCommand } from "@/components/copy-command"
import { PageHeader } from "@/components/page-header"
import { Seo } from "@/components/seo"
import { site } from "@/data/site"
import { tools } from "@/data/tools"

export default function Tools() {
  return (
    <div className="container-editorial page">
      <Seo
        title={`Tools — ${site.name}`}
        description="Small, dependency-light utilities for the Omarchy Linux desktop: bsdate, minimize, and ytmp3."
        path="/tools"
        ogImage="/og/tools.png"
      />

      <PageHeader
        title="Utilities for the Omarchy Linux desktop."
        lede="Small, dependency-light scripts I use every day and keep maintained. Each one solves a narrow problem and stays out of the way."
      />

      <div className="page-content">
        <div className="tool-list">
          {tools.map((tool) => (
            <article className="tool-item" key={tool.id}>
              <div>
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h2 className="tool-name">{tool.name}</h2>
                  {tool.alias ? (
                    <span className="meta">({tool.alias})</span>
                  ) : null}
                </div>
                <p className="mt-3 max-w-2xl text-sm text-muted-foreground">
                  {tool.description}
                </p>
                <p className="meta mt-4">{tool.stack}</p>

                {tool.command ? (
                  <div className="mt-5 max-w-xl">
                    <CopyCommand command={tool.command} />
                  </div>
                ) : null}
              </div>

              <div className="tool-meta">
                <p className="meta">{tool.status}</p>
                <a
                  href={tool.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link"
                >
                  Repository
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-16 border-t border-border pt-8">
          <div className="mt-4 grid gap-8 lg:grid-cols-12">
            <p className="max-w-2xl text-sm text-muted-foreground lg:col-span-7">
              Omarchy is an Arch-based Linux desktop built on Hyprland. These
              tools began as personal fixes: a Nepali date in the bar, a way to
              minimise windows without a daemon, and a quick downloader. They
              are published because other people found them useful too.
            </p>
            <div className="lg:col-span-4 lg:col-start-9">
              <Link to="/archive" className="text-link">
                More experiments
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
