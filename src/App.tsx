import { lazy, useEffect } from "react"
import { Route, Routes, useLocation } from "react-router-dom"
import { Layout } from "@/components/layout"

const Home = lazy(() => import("@/pages/home"))
const Projects = lazy(() => import("@/pages/projects"))
const ProjectDetail = lazy(() => import("@/pages/project"))
const Tools = lazy(() => import("@/pages/tools"))
const Archive = lazy(() => import("@/pages/archive"))
const Teaching = lazy(() => import("@/pages/teaching"))
const Writing = lazy(() => import("@/pages/writing"))
const Credentials = lazy(() => import("@/pages/credentials"))
const About = lazy(() => import("@/pages/about"))
const NotFound = lazy(() => import("@/pages/not-found"))

function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: "instant" })
      return
    }

    const id = decodeURIComponent(hash.slice(1))
    let cancelled = false
    let attempts = 0
    let timer: number | undefined

    function tryScroll() {
      if (cancelled) return
      const target = document.getElementById(id)
      if (target) {
        const reduce = window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches
        target.scrollIntoView({
          behavior: reduce ? "auto" : "smooth",
          block: "start",
        })
        return
      }
      if (attempts < 30) {
        attempts += 1
        timer = window.setTimeout(tryScroll, 50)
      }
    }

    tryScroll()

    return () => {
      cancelled = true
      if (timer) window.clearTimeout(timer)
    }
  }, [pathname, hash])

  return null
}

export default function App() {
  return (
    <>
      <ScrollManager />
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="projects" element={<Projects />} />
          <Route path="projects/:slug" element={<ProjectDetail />} />
          <Route path="tools" element={<Tools />} />
          <Route path="archive" element={<Archive />} />
          <Route path="writing" element={<Writing />} />
          <Route path="teaching" element={<Teaching />} />
          <Route path="credentials" element={<Credentials />} />
          <Route path="about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  )
}
