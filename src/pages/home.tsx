import { Link } from "react-router-dom"
import { CopyEmail } from "@/components/copy-email"
import { Portrait } from "@/components/portrait"
import { ProjectRow } from "@/components/project-row"
import { Seo } from "@/components/seo"
import { credentials } from "@/data/credentials"
import { projects } from "@/data/projects"
import {
  education,
  experience,
  expertise,
  facts,
  researchInterests,
  site,
  socials,
  writing,
} from "@/data/site"
import { academy, playlists, teachingStats } from "@/data/teaching"
import { formatDate } from "@/lib/format"

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  image: `${site.url}/devraj.jpg`,
  email: `mailto:${site.email}`,
  jobTitle: "Computer Science Student",
  description:
    "B.Sc. CSIT student at Tribhuvan University, builder of Bidhan, Matchday, and CheckAnything, and founder of Digital Nomad Academy.",
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Samriddhi College, Tribhuvan University",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Kathmandu",
    addressCountry: "NP",
  },
  sameAs: [site.github, site.linkedin, site.medium, site.youtube],
  knowsAbout: [
    "Software engineering",
    "Artificial intelligence",
    "Computer science education",
  ],
}

const threads = [
  {
    label: "Web applications",
    value: "Bidhan, Matchday, CheckAnything",
  },
  {
    label: "Linux tools",
    value: "Omarchy utilities",
  },
  {
    label: "Teaching",
    value: "Digital Nomad Academy",
  },
  {
    label: "Community",
    value: "Samriddhi IT Club, Hult Prize",
  },
]

const selectedCredentials = credentials.filter((entry) => entry.selected)

export default function Home() {
  return (
    <>
      <Seo
        title={`${site.name} — Computer Science, Software, Teaching`}
        description="Devraj Khatiwada is a B.Sc. CSIT student at Tribhuvan University, builder of Bidhan, Matchday, and CheckAnything, and founder of Digital Nomad Academy."
        path="/"
        jsonLd={personSchema}
      />

      <section className="hero">
        <div className="container-editorial">
          <div className="hero-grid">
            <div>
              <h1 className="hero-title" aria-label={site.name}>
                <span className="block">{site.firstName}</span>
                <span className="block">{site.lastName}</span>
              </h1>
              <p className="hero-lede mt-8">{site.intro}</p>
              <p className="mt-4 max-w-xl text-base text-muted-foreground">
                {site.lede}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/projects" className="btn btn-primary">
                  Selected work
                </Link>
                <a
                  href={site.resume}
                  download="Devraj-Khatiwada-CV.pdf"
                  className="btn btn-outline"
                >
                  Download CV
                </a>
              </div>

              <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2">
                {socials.map((social) => (
                  <a
                    key={social.href}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-link text-muted-foreground"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            </div>

            <div>
              <Portrait loading="eager" className="mb-7" />
              <dl className="fact-list">
                {facts.map((fact) => (
                  <div className="fact-row" key={fact.label}>
                    <dt className="fact-label">{fact.label}</dt>
                    <dd className="fact-value">{fact.value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-5 text-sm text-muted-foreground">
                {site.currently}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="work">
        <div className="container-editorial">
          <div className="section-head">
            <div className="section-head-row">
              <h2 className="section-title">Software built end to end.</h2>
              <Link to="/projects" className="text-link">
                All projects
              </Link>
            </div>
          </div>

          <div className="project-list">
            {projects.map((project) => (
              <ProjectRow key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="about">
        <div className="container-editorial">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="section-title max-w-[17ch]">
                I learn by building, then teach what I learn.
              </h2>
              <div className="prose-editorial mt-8">
                <p>
                  I am a B.Sc. CSIT student at Samriddhi College, affiliated
                  with Tribhuvan University. My interest in computer science
                  started with wanting to understand how the software I used
                  every day actually worked. It has since turned into a habit of
                  building small systems, taking them apart, and writing down
                  what I find.
                </p>
                <p>
                  Most of my work is full-stack web development. I built Bidhan,
                  a study platform for the Constitution of Nepal; Matchday, a
                  tournament operations tool; and CheckAnything, a unit
                  converter built around Nepali land measures. Alongside that, I
                  maintain a few utilities for the Omarchy Linux desktop, where
                  the constraint is usually the same: make something small,
                  dependable, and easy to understand.
                </p>
                <p>
                  Teaching is the other half. Through Digital Nomad Academy, I
                  produce video lectures and study material for CSIT, BCA, BIM,
                  and engineering students. I have also helped run the Samriddhi
                  IT Club and the Hult Prize on campus. The thread through all
                  of it is simple: I like making technical ideas easier to
                  reach.
                </p>
              </div>
              <Link to="/about" className="text-link mt-2">
                More about me
              </Link>
            </div>

            <div className="lg:col-span-4 lg:col-start-9">
              <dl className="fact-list">
                {threads.map((thread) => (
                  <div className="fact-row" key={thread.label}>
                    <dt className="fact-label">{thread.label}</dt>
                    <dd className="fact-value">{thread.value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-5 text-sm text-muted-foreground">
                Based in Kathmandu. Studying, shipping, and teaching in
                parallel.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="education">
        <div className="container-editorial">
          <div className="education-grid">
            <div>
              <h2 className="section-title">B.Sc. CSIT</h2>
              <p className="mt-4 text-sm text-muted-foreground">
                Samriddhi College
                <br />
                Tribhuvan University
              </p>
              <p className="meta mt-4">2023 — 2027 (expected)</p>
            </div>

            <div>
              {education.map((entry) => (
                <div className="education-entry" key={entry.degree}>
                  <p className="text-base">{entry.note}</p>
                  <div className="mt-8 grid gap-6 sm:grid-cols-2">
                    <div>
                      <p className="meta">Coursework</p>
                      <ul className="coursework-list mt-3">
                        {entry.coursework.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="meta">Independent study</p>
                      <ul className="coursework-list mt-3">
                        <li>AI lab notebooks</li>
                        <li>Genetic algorithms</li>
                        <li>Linux desktop tooling</li>
                        <li>Full-stack web development</li>
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="technical">
        <div className="container-editorial">
          <div className="section-head">
            <div className="section-head-row">
              <h2 className="section-title">Tools and foundations.</h2>
              <p className="max-w-sm text-sm text-muted-foreground">
                A working toolkit, not a scoreboard. These are the languages,
                frameworks, and fundamentals I use in coursework and projects.
              </p>
            </div>
          </div>

          <div className="expertise-grid">
            {expertise.map((group) => (
              <div className="expertise-group" key={group.label}>
                <h3 className="expertise-label">{group.label}</h3>
                <ul className="expertise-items">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="experience">
        <div className="container-editorial">
          <div className="section-head">
            <div className="section-head-row">
              <h2 className="section-title">Work, teaching, and campus.</h2>
              <a
                href={site.resume}
                download="Devraj-Khatiwada-CV.pdf"
                className="text-link"
              >
                Full CV
              </a>
            </div>
          </div>

          <div className="experience-list">
            {experience.map((entry) => (
              <article className="experience-item" key={entry.role}>
                <p className="experience-period">{entry.period}</p>
                <div>
                  <h3 className="experience-role">{entry.role}</h3>
                  <p className="experience-org">
                    {entry.org}, {entry.location}
                  </p>
                  <ul className="experience-points">
                    {entry.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="feature-band section" id="teaching">
        <div className="container-editorial">
          <div className="section-head">
            <h2 className="section-title">Teaching is part of the work.</h2>
          </div>

          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="max-w-md text-sm text-feature-muted">
                {academy.description}
              </p>
              <p className="mt-4 max-w-md text-sm text-feature-muted">
                {academy.reach}
              </p>
              <Link to="/teaching" className="btn btn-feature mt-7">
                Explore teaching
              </Link>
            </div>

            <div className="lg:col-span-6 lg:col-start-7">
              <div className="grid grid-cols-3 gap-4 border-y border-feature-border py-5">
                {teachingStats.map((stat) => (
                  <div key={stat.label}>
                    <p className="font-display text-4xl leading-none text-feature-foreground">
                      {stat.value}
                    </p>
                    <p className="mt-2 text-xs leading-snug text-feature-muted">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="playlist-list mt-8">
                {playlists.map((playlist) => (
                  <a
                    key={playlist.id}
                    href={playlist.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="playlist-row"
                  >
                    <span>
                      <span className="playlist-title">{playlist.title}</span>
                      <span className="playlist-meta mt-1 block">
                        {playlist.videos} videos, {playlist.channel}
                      </span>
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="research">
        <div className="container-editorial">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="section-title">Questions I keep returning to.</h2>
              <p className="mt-5 max-w-sm text-sm text-muted-foreground">
                I do not have publications yet. These are areas I am reading
                about, building toward, and testing in small projects.
              </p>
            </div>

            <div className="lg:col-span-7 lg:col-start-6">
              <div className="research-list">
                {researchInterests.map((interest) => (
                  <article className="research-item" key={interest.title}>
                    <h3 className="research-title">{interest.title}</h3>
                    <p className="research-note">{interest.note}</p>
                  </article>
                ))}
              </div>
              <p className="mt-6 text-sm text-muted-foreground">
                A recent exploration:{" "}
                <a
                  href={writing[1].href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link"
                >
                  testing Benford's Law against Nepal's 2021 census data
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="writing">
        <div className="container-editorial">
          <div className="section-head">
            <div className="section-head-row">
              <h2 className="section-title">Notes from the work.</h2>
              <Link to="/writing" className="text-link">
                All writing
              </Link>
            </div>
          </div>

          <div className="writing-list">
            {writing.map((entry) => (
              <a
                key={entry.href}
                href={entry.href}
                target="_blank"
                rel="noopener noreferrer"
                className="writing-row"
              >
                <p className="writing-date">
                  {formatDate(entry.date)}, {entry.publication}
                </p>
                <div>
                  <h3 className="writing-title">{entry.title}</h3>
                  <p className="writing-subtitle">{entry.subtitle}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="credentials">
        <div className="container-editorial">
          <div className="section-head">
            <div className="section-head-row">
              <h2 className="section-title">
                Certificates, hackathons, and recognition.
              </h2>
              <Link to="/credentials" className="text-link">
                View all credentials
              </Link>
            </div>
          </div>

          <div className="credential-preview-list">
            {selectedCredentials.map((entry) => (
              <div className="credential-preview-row" key={entry.id}>
                <p className="font-display text-xl leading-tight">
                  {entry.title}
                </p>
                <p className="text-sm text-muted-foreground">
                  {entry.issuer ?? "Independent"}
                </p>
                <p className="meta md:text-right">{entry.kind}</p>
              </div>
            ))}
          </div>

          <p className="mt-5 text-sm text-muted-foreground">
            Originals and the full list live in the{" "}
            <Link to="/credentials" className="link">
              credentials archive
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="section" id="contact">
        <div className="container-editorial">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="contact-email-wrap lg:col-span-7">
              <h2 className="section-title">
                Have a problem worth working on?
              </h2>
              <p className="mt-5 max-w-xl text-base text-muted-foreground">
                {site.availability}
              </p>
              <a href={`mailto:${site.email}`} className="contact-email mt-8">
                {site.email}
              </a>
              <div className="mt-5">
                <CopyEmail />
              </div>
            </div>

            <div className="lg:col-span-4 lg:col-start-9">
              <div className="contact-social-list">
                {socials.map((social) => (
                  <a
                    key={social.href}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-social-row"
                  >
                    <span className="contact-social-label">{social.label}</span>
                    <span className="contact-social-handle">
                      {social.handle}
                    </span>
                  </a>
                ))}
              </div>
              <a
                href={site.resume}
                download="Devraj-Khatiwada-CV.pdf"
                className="btn btn-outline mt-6 w-fit"
              >
                Download CV
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
