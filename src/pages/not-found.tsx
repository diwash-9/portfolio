import { Link } from "react-router-dom"
import { Seo } from "@/components/seo"
import { site } from "@/data/site"

export default function NotFound() {
  return (
    <div className="container-editorial page">
      <Seo
        title={`Page not found — ${site.name}`}
        description="This page does not exist. Head back to the start."
        path="/404"
        noindex
      />

      <div className="not-found">
        <h1 className="not-found-title">This page does not exist.</h1>
        <p className="mt-5 max-w-md text-base text-muted-foreground">
          The link may be old or mistyped. The work, the writing, and the rest
          of the site are still where you left them.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/" className="btn btn-primary">
            Back home
          </Link>
          <Link to="/projects" className="btn btn-outline">
            Selected work
          </Link>
        </div>
      </div>
    </div>
  )
}
