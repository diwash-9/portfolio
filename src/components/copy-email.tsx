import { useCallback, useState } from "react"
import { Check, Copy } from "lucide-react"
import { site } from "@/data/site"

export function CopyEmail() {
  const [copied, setCopied] = useState(false)

  const copy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(site.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${site.email}`
    }
  }, [])

  return (
    <div className="flex flex-wrap items-center gap-3">
      <a
        href={`mailto:${site.email}`}
        className="text-link"
        aria-label={`Email ${site.email}`}
      >
        Write an email
      </a>
      <span className="text-muted-foreground" aria-hidden="true">
        /
      </span>
      <button type="button" onClick={copy} className="text-link">
        {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
        {copied ? "Copied" : "Copy address"}
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? "Email address copied to clipboard" : ""}
      </span>
    </div>
  )
}
