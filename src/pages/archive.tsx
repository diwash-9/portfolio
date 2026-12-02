import { useMemo, useRef, useState } from "react"
import { Search } from "lucide-react"
import { FilterTabs } from "@/components/filter-tabs"
import { PageHeader } from "@/components/page-header"
import { Seo } from "@/components/seo"
import { archive, archiveFilters, kindLabels } from "@/data/archive"
import { site } from "@/data/site"
import { filterArchive, type ArchiveFilter } from "@/lib/archive"

type Filter = ArchiveFilter

export default function Archive() {
  const [query, setQuery] = useState("")
  const [filter, setFilter] = useState<Filter>("all")
  const searchRef = useRef<HTMLInputElement>(null)

  const results = useMemo(
    () => filterArchive(archive, query, filter),
    [query, filter]
  )

  function reset() {
    setQuery("")
    setFilter("all")
    searchRef.current?.focus()
  }

  function onSearchKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Escape") {
      setQuery("")
      searchRef.current?.blur()
    }
  }

  return (
    <div className="container-editorial page">
      <Seo
        title={`Archive — ${site.name}`}
        description="Coursework, games, and utilities: everything else Devraj Khatiwada has built, searchable."
        path="/archive"
        ogImage="/og/archive.png"
      />

      <PageHeader
        title="Coursework, games, and utilities."
        lede="Everything else I have built, searchable. The two large projects live on the projects page."
      />

      <div className="page-content">
        <h2 className="sr-only">Archive entries</h2>
        <div className="archive-toolbar">
          <div className="archive-search">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-faint"
              aria-hidden="true"
            />
            <input
              ref={searchRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={onSearchKeyDown}
              placeholder="Search name, stack, or idea…"
              aria-label="Search the archive"
              className="filter-input"
            />
          </div>

          <FilterTabs
            label="Filter archive by type"
            value={filter}
            options={archiveFilters}
            onChange={setFilter}
            panelId="archive-results"
            idPrefix="archive-filter"
          />
        </div>

        <div
          id="archive-results"
          role="tabpanel"
          aria-labelledby={`archive-filter-${filter}`}
        >
          <p className="meta mt-6" role="status">
            {query || filter !== "all"
              ? `${results.length} of ${archive.length} entries`
              : `${archive.length} entries`}
          </p>

          {results.length === 0 ? (
            <div className="archive-empty">
              <p className="font-display text-3xl leading-tight">No matches.</p>
              <p className="mt-2 text-sm text-muted-foreground">
                Try a shorter term, or{" "}
                <button type="button" onClick={reset} className="link">
                  clear the search
                </button>
                .
              </p>
            </div>
          ) : (
            <ul className="archive-list mt-8">
              {results.map((entry) => (
                <li className="archive-row" key={entry.name}>
                  <div>
                    <a
                      href={entry.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="archive-name"
                    >
                      {entry.name}
                    </a>
                    <p className="archive-note">{entry.note}</p>
                  </div>
                  <span className="meta archive-kind">
                    {kindLabels[entry.kind]}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-lg text-sm text-muted-foreground">
            The two main case studies are documented in full.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a href="/projects" className="text-link">
              Selected work
            </a>
            <a
              href={site.githubRepos}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link text-muted-foreground hover:text-foreground"
            >
              All repositories
            </a>
          </div>
        </div>

        <div className="mt-16 border-t border-border pt-8">
          <p className="max-w-2xl text-sm text-muted-foreground">
            Some of these are classroom exercises kept public for reference.
            Others are utilities I use every day.
          </p>
        </div>
      </div>
    </div>
  )
}
