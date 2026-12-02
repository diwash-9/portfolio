import { PageHeader } from "@/components/page-header"
import { Seo } from "@/components/seo"
import { site, writing } from "@/data/site"
import { formatDate } from "@/lib/format"

const schema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: `Writing — ${site.name}`,
  url: `${site.url}/writing`,
  description:
    "Notes and experiments on software, data, and computer science education.",
  hasPart: writing.map((entry) => ({
    "@type": "Article",
    headline: entry.title,
    description: entry.excerpt,
    datePublished: entry.date,
    url: entry.href,
    author: {
      "@type": "Person",
      name: site.name,
      url: site.url,
    },
  })),
}

export default function Writing() {
  return (
    <div className="container-editorial page">
      <Seo
        title={`Writing — ${site.name}`}
        description="Notes and experiments on software, data, and computer science education by Devraj Khatiwada."
        path="/writing"
        ogImage="/og/writing.png"
        jsonLd={schema}
      />

      <PageHeader
        title="Notes on software, data, and teaching."
        lede="Longer pieces published on Medium: what I built, what I tested, and what I learned along the way."
      />

      <div className="page-content">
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
                <h2 className="writing-title">{entry.title}</h2>
                <p className="writing-subtitle">{entry.subtitle}</p>
                <p className="mt-3 max-w-2xl text-sm text-muted-foreground">
                  {entry.excerpt}
                </p>
              </div>
            </a>
          ))}
        </div>

        <div className="mt-16 grid gap-8 border-t border-border pt-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="section-title">The full archive is on Medium.</h2>
            <p className="mt-4 max-w-xl text-base text-muted-foreground">
              I publish longer technical notes and experiments there. These are
              the pieces published so far.
            </p>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <a
              href={site.medium}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline w-fit"
            >
              Read on Medium
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
