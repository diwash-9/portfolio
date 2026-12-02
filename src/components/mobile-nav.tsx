import { useEffect, useRef } from "react"
import { Link } from "react-router-dom"
import { X } from "lucide-react"
import { navItems, site, socials } from "@/data/site"

export function MobileNav({ onClose }: { onClose: () => void }) {
  const panelRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    closeRef.current?.focus()

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault()
        onClose()
        return
      }

      if (event.key !== "Tab" || !panelRef.current) return

      const focusable = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      )
      if (focusable.length === 0) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener("keydown", onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener("keydown", onKeyDown)
    }
  }, [onClose])

  return (
    <div
      id="mobile-menu"
      ref={panelRef}
      className="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
    >
      <div className="container-editorial mobile-menu-inner">
        <div className="mobile-menu-head">
          <Link to="/" className="wordmark" onClick={onClose}>
            <span className="wordmark-name">{site.name}</span>
          </Link>
          <button
            ref={closeRef}
            type="button"
            className="icon-button"
            onClick={onClose}
            aria-label="Close menu"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <nav className="mobile-menu-list" aria-label="Mobile">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="mobile-menu-link"
              onClick={onClose}
            >
              <span>
                <span className="mobile-menu-label">{item.label}</span>
                <span className="mobile-menu-blurb">{item.blurb}</span>
              </span>
            </Link>
          ))}
          <Link to="/#contact" className="mobile-menu-link" onClick={onClose}>
            <span>
              <span className="mobile-menu-label">Contact</span>
              <span className="mobile-menu-blurb">
                Email, collaborations, and professional links.
              </span>
            </span>
          </Link>
        </nav>

        <div className="mobile-menu-foot">
          <a
            href={`mailto:${site.email}`}
            className="text-link"
            onClick={onClose}
          >
            {site.email}
          </a>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            {socials.map((social) => (
              <a
                key={social.href}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="meta hover:text-foreground"
              >
                {social.label}
              </a>
            ))}
            <a
              href={site.resume}
              download="Devraj-Khatiwada-CV.pdf"
              className="meta hover:text-foreground"
            >
              CV
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
