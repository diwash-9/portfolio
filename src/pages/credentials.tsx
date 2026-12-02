import { useMemo, useState } from "react"
import { Maximize2 } from "lucide-react"
import { FilterTabs } from "@/components/filter-tabs"
import { PageHeader } from "@/components/page-header"
import { Picture } from "@/components/picture"
import { Seo } from "@/components/seo"
import { Lightbox } from "@/components/lightbox"
import {
  credentialFilters,
  credentials,
  kindLabels,
  type CredentialFilter,
} from "@/data/credentials"
import { site } from "@/data/site"

const schema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: `Credentials — ${site.name}`,
  url: `${site.url}/credentials`,
  description:
    "Certifications, hackathons, workshops, and recognitions earned by Devraj Khatiwada.",
  hasPart: credentials.map((entry) => ({
    "@type": "CreativeWork",
    name: entry.title,
    description: entry.note,
    creator: entry.issuer,
  })),
}

export default function Credentials() {
  const [filter, setFilter] = useState<CredentialFilter>("all")
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const visible = useMemo(
    () =>
      filter === "all"
        ? credentials
        : credentials.filter((entry) => entry.kind === filter),
    [filter]
  )

  const lightboxItems = visible.map((entry) => {
    const meta = [entry.issuer, entry.date].filter(Boolean).join(", ")
    return {
      image: entry.image,
      title: entry.title,
      note: meta || kindLabels[entry.kind],
    }
  })

  return (
    <div className="container-editorial page">
      <Seo
        title={`Credentials — ${site.name}`}
        description="Certificates, hackathons, workshops, and recognitions earned by Devraj Khatiwada, with the originals to view."
        path="/credentials"
        ogImage="/og/credentials.png"
        jsonLd={schema}
      />

      <PageHeader
        title="Certificates, hackathons, and recognition."
        lede="A record of courses, competitions, workshops, and campus contributions. Open any item to view the original."
      />

      <div className="page-content">
        <h2 className="sr-only">Credentials collection</h2>
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <FilterTabs
              label="Filter credentials by type"
              value={filter}
              options={credentialFilters}
              onChange={setFilter}
              panelId="credentials-results"
              idPrefix="credentials-filter"
            />

            <p className="meta" role="status">
              {visible.length === credentials.length
                ? `${credentials.length} credentials`
                : `${visible.length} of ${credentials.length} credentials`}
            </p>
          </div>

          <div
            id="credentials-results"
            role="tabpanel"
            aria-labelledby={`credentials-filter-${filter}`}
          >
            <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {visible.map((entry, index) => (
                <li key={entry.id}>
                  <button
                    type="button"
                    onClick={() => setOpenIndex(index)}
                    aria-label={`${entry.title} certificate`}
                    className="group flex h-full w-full flex-col text-left"
                  >
                    <span className="relative block aspect-[4/3] w-full overflow-hidden border border-border bg-surface p-3 transition-colors group-hover:border-foreground">
                      <Picture
                        src={entry.thumb}
                        alt={`${entry.title} certificate`}
                        className="size-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                      />
                      <span className="absolute right-3 bottom-3 grid size-8 place-items-center border border-border bg-background text-foreground opacity-0 transition-opacity group-hover:opacity-100">
                        <Maximize2 className="size-3.5" aria-hidden="true" />
                      </span>
                    </span>
                    <span className="mt-4 flex flex-1 flex-col gap-1">
                      <span className="font-display text-xl leading-tight">
                        {entry.title}
                      </span>
                      {entry.issuer || entry.date ? (
                        <span className="text-xs text-muted-foreground">
                          {[entry.issuer, entry.date]
                            .filter(Boolean)
                            .join(", ")}
                        </span>
                      ) : null}
                      <span className="meta mt-auto pt-2">
                        {kindLabels[entry.kind]}
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 border-t border-border pt-8">
          <h2 className="section-title">About the originals.</h2>
          <p className="mt-4 max-w-2xl text-sm text-muted-foreground">
            Dates are shown where they are available on the original document.
            The certificates are kept as scans; use the viewer for a closer
            look.
          </p>
        </div>
      </div>

      {openIndex !== null ? (
        <Lightbox
          items={lightboxItems}
          index={openIndex}
          onClose={() => setOpenIndex(null)}
          onIndexChange={setOpenIndex}
        />
      ) : null}
    </div>
  )
}
