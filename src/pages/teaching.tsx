import { Link } from "react-router-dom"
import { PageHeader } from "@/components/page-header"
import { Seo } from "@/components/seo"
import { site } from "@/data/site"
import {
  academy,
  playlists,
  teachingPrinciples,
  teachingStats,
} from "@/data/teaching"

export default function Teaching() {
  return (
    <div className="container-editorial page">
      <Seo
        title={`Teaching — ${site.name}`}
        description="Video lectures for CSIT, BCA, BIM, and engineering students through Digital Nomad Academy."
        path="/teaching"
        ogImage="/og/teaching.png"
      />

      <PageHeader
        title="Technical ideas, made easier to reach."
        lede="Through Digital Nomad Academy, I publish structured lectures and study material for students working through computer science syllabi in Nepal."
      />

      <div className="page-content">
        <section className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="section-title">Digital Nomad Academy</h2>
            <p className="mt-5 max-w-2xl text-base text-muted-foreground">
              {academy.description}
            </p>
            <p className="mt-4 max-w-2xl text-base text-muted-foreground">
              {academy.reach}
            </p>
            <a
              href={academy.href}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary mt-7"
            >
              Visit the channel
            </a>
          </div>

          <div className="lg:col-span-4 lg:col-start-9">
            <dl className="fact-list">
              {teachingStats.map((stat) => (
                <div className="fact-row" key={stat.label}>
                  <dt className="fact-label">{stat.label}</dt>
                  <dd className="fact-value font-display text-2xl leading-none">
                    {stat.value}
                  </dd>
                </div>
              ))}
              <div className="fact-row">
                <dt className="fact-label">Role</dt>
                <dd className="fact-value">{academy.role}</dd>
              </div>
            </dl>
          </div>
        </section>

        <section className="mt-16 border-t border-border pt-10">
          <div className="section-head">
            <div className="section-head-row">
              <h2 className="section-title">Selected lectures.</h2>
              <a
                href={academy.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link"
              >
                All videos
              </a>
            </div>
          </div>

          <div>
            {playlists.map((playlist) => (
              <a
                key={playlist.id}
                href={playlist.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid gap-4 border-t border-border py-6 no-underline last:border-b md:grid-cols-[1fr_12rem] md:gap-8"
              >
                <div>
                  <h3 className="writing-title">{playlist.title}</h3>
                  <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
                    {playlist.about}
                  </p>
                  <p className="mt-2 text-sm text-muted-foreground">
                    <span className="font-medium text-foreground">For:</span>{" "}
                    {playlist.for}
                  </p>
                </div>
                <div className="flex flex-col gap-2 md:items-end">
                  <span className="meta">{playlist.videos} videos</span>
                </div>
              </a>
            ))}
          </div>
        </section>

        <section className="mt-16 border-t border-border pt-10">
          <div className="section-head">
            <div className="section-head-row">
              <h2 className="section-title">How the lessons are built.</h2>
            </div>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {teachingPrinciples.map((principle) => (
              <div
                className="border-t border-foreground pt-4"
                key={principle.title}
              >
                <h3 className="font-display mt-3 text-2xl leading-tight">
                  {principle.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {principle.note}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-16 border-t border-foreground pt-10">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="section-title">
                Study material and collaboration.
              </h2>
              <p className="mt-4 max-w-xl text-base text-muted-foreground">
                I also contribute study material with HamroCSIT. If you teach a
                computer science course, run a study group, or need a technical
                explainer, I am open to collaborating.
              </p>
              <Link to="/#contact" className="text-link mt-6">
                Start a conversation
              </Link>
            </div>
            <div className="lg:col-span-4 lg:col-start-9">
              <a
                href={academy.href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline w-fit"
              >
                YouTube channel
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
