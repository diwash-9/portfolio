import { Link } from "react-router-dom"
import { navItems, site, socials } from "@/data/site"

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container-editorial">
        <div className="footer-grid">
          <div>
            <Link to="/" className="wordmark">
              <span className="wordmark-name">{site.name}</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm text-muted-foreground">
              Computer science, software, and teaching. Still learning, still
              building.
            </p>
            <a
              href={`mailto:${site.email}`}
              className="mt-5 inline-flex items-center gap-1.5 text-sm text-foreground no-underline hover:text-accent"
            >
              {site.email}
            </a>
          </div>

          <nav aria-label="Footer navigation">
            <p className="meta">Navigate</p>
            <ul className="mt-4 flex flex-col gap-2">
              {navItems.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-sm text-muted-foreground no-underline hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/tools"
                  className="text-sm text-muted-foreground no-underline hover:text-foreground"
                >
                  Tools
                </Link>
              </li>
              <li>
                <Link
                  to="/credentials"
                  className="text-sm text-muted-foreground no-underline hover:text-foreground"
                >
                  Credentials
                </Link>
              </li>
              <li>
                <Link
                  to="/archive"
                  className="text-sm text-muted-foreground no-underline hover:text-foreground"
                >
                  Archive
                </Link>
              </li>
            </ul>
          </nav>

          <div>
            <p className="meta">Elsewhere</p>
            <ul className="mt-4 flex flex-col gap-2">
              {socials.map((social) => (
                <li key={social.href}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm text-muted-foreground no-underline hover:text-foreground"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={site.resume}
                  download="Devraj-Khatiwada-CV.pdf"
                  className="inline-flex items-center gap-1.5 text-sm text-muted-foreground no-underline hover:text-foreground"
                >
                  CV
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} {site.name}
          </p>
          <p>Designed and built in Kathmandu.</p>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 text-inherit no-underline hover:text-foreground"
          >
            Back to top
          </a>
        </div>
      </div>
    </footer>
  )
}
