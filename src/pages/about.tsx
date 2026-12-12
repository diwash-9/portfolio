import { Link } from "react-router-dom"
import { CopyEmail } from "@/components/copy-email"
import { PageHeader } from "@/components/page-header"
import { Portrait } from "@/components/portrait"
import { Seo } from "@/components/seo"
import {
  education,
  experience,
  expertise,
  facts,
  researchInterests,
  site,
  socials,
} from "@/data/site"

const languages = "Nepali, English, Spanish (intermediate), Japanese (basic)"

export default function About() {
  return (
    <div className="container-editorial page">
      <Seo
        title={`About — ${site.name}`}
        description="Devraj Khatiwada is a B.Sc. CSIT student at Tribhuvan University, a full-stack developer, and the founder of Digital Nomad Academy."
        path="/about"
        ogImage="/og/about.png"
        ogType="profile"
      />

      <PageHeader
        title="A student of computer science, in public."
        lede="I am interested in the point where software, teaching, and research meet."
      />

      <div className="page-content grid gap-12 lg:grid-cols-12">
        <div className="prose-editorial lg:col-span-7">
          <p>
            I am completing a B.Sc. CSIT at Samriddhi College, Tribhuvan
            University. My coursework has covered programming, data structures,
            networking, operating systems, compilers, databases, and software
            engineering. The parts I enjoy most are the ones where an abstract
            idea becomes a working system.
          </p>
          <p>
            Outside class, I build web applications. Bidhan turns the
            Constitution of Nepal into a lesson path with quizzes; Matchday
            handles tournament operations from registration to certificates;
            CheckAnything converts units and treats Nepali land measures as
            first-class citizens. I also maintain utilities for the Omarchy
            Linux desktop. These projects are how I test what I am learning: a
            small, complete product teaches more than a folder of exercises.
          </p>
          <p>
            Teaching has been part of my work since 2024, when I started Digital
            Nomad Academy. The channel publishes lectures for CSIT, BCA, BIM,
            and engineering students, with an emphasis on numerical methods,
            computer networks, and data analysis. I have also served in the
            Samriddhi IT Club and helped run the Hult Prize on campus.
          </p>
          <p>
            I am still early in my career. I am interested in software
            engineering, AI and machine learning, and computer science
            education, and I am looking for work and collaborations where I can
            learn from people who have done more of it.
          </p>
        </div>

        <div className="lg:col-span-4 lg:col-start-9">
          <Portrait className="mb-8" />
          <dl className="fact-list">
            {facts.map((fact) => (
              <div className="fact-row" key={fact.label}>
                <dt className="fact-label">{fact.label}</dt>
                <dd className="fact-value">{fact.value}</dd>
              </div>
            ))}
            <div className="fact-row">
              <dt className="fact-label">Languages</dt>
              <dd className="fact-value">{languages}</dd>
            </div>
          </dl>
          <a
            href={site.resume}
            download="Devraj-Khatiwada-CV.pdf"
            className="btn btn-outline mt-6 w-fit"
          >
            Download CV
          </a>
        </div>
      </div>

      <section className="mt-16 border-t border-border pt-10">
        <h2 className="section-title">Education</h2>
        <div className="education-grid mt-8">
          <div>
            <h3 className="text-lg font-semibold tracking-tight">B.Sc. CSIT</h3>
            <p className="mt-4 text-sm text-muted-foreground">
              Samriddhi College
              <br />
              Tribhuvan University
            </p>
            <p className="meta mt-4">2023 — 2027 (expected)</p>
          </div>
          <div className="education-entry">
            {education.map((entry) => (
              <div key={entry.degree}>
                <p className="text-base">{entry.note}</p>
                <ul className="coursework-list mt-5">
                  {entry.coursework.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-16 border-t border-border pt-10">
        <h2 className="section-title">Work, teaching, and campus.</h2>
        <div className="experience-list mt-8">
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
      </section>

      <section className="mt-16 border-t border-border pt-10">
        <h2 className="section-title">Tools and foundations.</h2>
        <div className="expertise-grid mt-8">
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
      </section>

      <section className="mt-16 border-t border-border pt-10">
        <h2 className="section-title">Questions I keep returning to.</h2>
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <p className="max-w-sm text-sm text-muted-foreground lg:col-span-4">
            I do not have publications yet. These are the areas I am reading
            about and building toward.
          </p>
          <div className="research-list lg:col-span-7 lg:col-start-6">
            {researchInterests.map((interest) => (
              <article className="research-item" key={interest.title}>
                <h3 className="research-title">{interest.title}</h3>
                <p className="research-note">{interest.note}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-16 border-t border-foreground pt-10">
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="section-title">Keep in touch.</h2>
            <p className="mt-4 max-w-xl text-base text-muted-foreground">
              {site.availability}
            </p>
            <div className="mt-6">
              <CopyEmail />
            </div>
            <Link to="/#contact" className="text-link mt-6">
              Contact details
            </Link>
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
                  <span className="contact-social-handle">{social.handle}</span>
                </a>
              ))}
            </div>
            <a href={`mailto:${site.email}`} className="text-link mt-6">
              {site.email}
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
