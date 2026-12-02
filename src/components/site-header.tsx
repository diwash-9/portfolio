import { useEffect, useRef, useState } from "react"
import { Link, NavLink, useLocation } from "react-router-dom"
import { Menu } from "lucide-react"
import { MobileNav } from "@/components/mobile-nav"
import { ThemeToggle } from "@/components/theme-toggle"
import { navItems, site } from "@/data/site"

function isActivePath(pathname: string, to: string) {
  if (to === "/projects") return pathname.startsWith("/projects")
  return pathname === to
}

export function SiteHeader() {
  const { pathname } = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  function closeMenu() {
    setMenuOpen(false)
    menuButtonRef.current?.focus()
  }

  return (
    <>
      <header className="site-header">
        <div className="container-editorial">
          <div className="site-header-inner">
            <Link to="/" className="wordmark" aria-label={`${site.name} home`}>
              <span className="wordmark-name">{site.name}</span>
            </Link>

            <nav className="desktop-nav" aria-label="Primary">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className="nav-link"
                  aria-current={
                    isActivePath(pathname, item.to) ? "page" : undefined
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <Link to="/#contact" className="nav-link">
                Contact
              </Link>
            </nav>

            <div className="header-actions">
              <ThemeToggle />
              <a
                href={site.resume}
                download="Devraj-Khatiwada-CV.pdf"
                className="cv-link"
                aria-label="Download CV as a PDF"
              >
                CV
              </a>
              <button
                ref={menuButtonRef}
                type="button"
                className="mobile-menu-button"
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                aria-label="Open menu"
                onClick={() => setMenuOpen(true)}
              >
                <Menu size={20} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {menuOpen ? <MobileNav onClose={closeMenu} /> : null}
    </>
  )
}
