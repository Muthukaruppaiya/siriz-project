import { useEffect, useRef, useState } from "react"
import { Link, useLocation, useNavigate } from "react-router-dom"
import { projects } from "../data/site"
import { easeOutExpo, getLenis, useScrollFrame, useSmooth } from "../scroll"

// In the order they appear on the page.
const pages = [
  { id: "home", label: "Home", note: "The walkthrough", image: "/walk-mobile/frame-001.jpg" },
  { id: "works", label: "Our Works", note: "Five finished homes", image: projects[0].cover },
  { id: "before-after", label: "Before & After", note: "Every room, reimagined", image: "/before%20after/transform-living-after.png" },
  { id: "why", label: "Why Siriz", note: "Materials, made to last", image: projects[2].images[1].src },
  { id: "process", label: "Work Process", note: "From first call to move-in", image: projects[1].images[2].src },
  { id: "meet", label: "Meet a Designer", note: "A free consultation", image: "/meet-designer.jpg" },
  { id: "clients", label: "What clients say", note: "Notes from finished homes", image: "/before%20after/transform-kitchen-after.png" },
  { id: "recognition", label: "Recognition", note: "Four honours", image: "/awards/award-1.jpg" },
  { id: "brands", label: "Brands", note: "Partners and materials", image: projects[3].cover },
  { id: "instagram", label: "Instagram", note: "Reels from our sites", image: projects[4].images[3].src },
  { id: "contact", label: "Contact", note: "Call, write, or visit", image: "/before%20after/transform-living-after.png" },
  // Pages of their own, after the home sections.
  { id: "guides", label: "Guides", note: "Home interior guides", image: "/guides/guides3.jpg", to: "/guides" },

]

// Shown right in the bar on wide screens, one click away.
const quick = ["works", "why", "process", "meet", "contact"].map((id) => pages.find((page) => page.id === id))

/** The page section the visitor is looking at right now. */
function sectionInView() {
  const mid = window.scrollY + window.innerHeight * 0.4
  let current = "home"
  pages.forEach((page) => {
    const node = document.getElementById(page.id)
    if (node && node.offsetTop <= mid) current = page.id
  })
  return current
}

export default function Header() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const api = useSmooth()
  const [open, setOpen] = useState(false)
  const [light, setLight] = useState(false)
  const [current, setCurrent] = useState("home")
  const [preview, setPreview] = useState("home")
  const [here, setHere] = useState("home")
  const skipLock = useRef(true)
  const listRef = useRef(null)
  const pillRef = useRef(null)

  useScrollFrame(() => {
    const nodes = document.querySelectorAll("[data-header='light']")
    let over = false
    nodes.forEach((node) => {
      const rect = node.getBoundingClientRect()
      if (rect.top < 72 && rect.bottom > 72) over = true
    })
    setLight((value) => (value === over ? value : over))
    if (pathname === "/") {
      const section = sectionInView()
      setHere((value) => (value === section ? value : section))
    }
  })

  const jump = (event, page) => {
    event.preventDefault()
    if (pathname !== "/") {
      navigate(`/#${page.id}`)
      return
    }
    const node = document.getElementById(page.id)
    if (!node) return
    window.history.replaceState(null, "", `/#${page.id}`)
    const lenis = getLenis()
    if (lenis) lenis.scrollTo(node.offsetTop, { duration: 1.7, easing: easeOutExpo, force: true })
    else window.scrollTo({ top: node.offsetTop, behavior: "smooth" })
  }

  const toggle = () => {
    if (!open) {
      const here = pathname === "/" ? sectionInView() : pages.find((page) => page.to === pathname)?.id || ""
      setCurrent(here)
      setPreview(here || "home")
    }
    setOpen((value) => !value)
  }

  // Jump while the menu still covers the page, so it slides away onto the
  // chosen section instead of scrolling the whole house past the visitor.
  const goTo = (event, page) => {
    if (page.to) {
      setOpen(false)
      if (pathname !== page.to) navigate(page.to)
      event.preventDefault()
      return
    }
    event.preventDefault()
    const id = page.id
    if (pathname !== "/") {
      setOpen(false)
      navigate(`/#${id}`)
      return
    }
    const node = document.getElementById(id)
    const top = id === "home" || !node ? 0 : node.offsetTop
    document.body.dataset.scrollY = String(top)
    window.history.replaceState(null, "", `/#${id}`)
    setOpen(false)
  }

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    if (skipLock.current) {
      skipLock.current = false
      return
    }
    if (open) api.stop()
    else api.start()
  }, [open, api])

  useEffect(() => {
    if (!open) return undefined
    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open])

  // Slide the glass pill onto the item being pointed at (or the current page).
  useEffect(() => {
    const list = listRef.current
    const pill = pillRef.current
    if (!list || !pill) return undefined
    const item = list.querySelector(`[data-page="${preview}"]`)
    if (!item) return undefined
    const place = () => {
      pill.style.transform = `translateY(${item.offsetTop}px)`
      pill.style.height = `${item.offsetHeight}px`
    }
    place()
    window.addEventListener("resize", place)
    return () => window.removeEventListener("resize", place)
  }, [preview, open])

  const shown = pages.find((page) => page.id === preview) || pages[0]

  return (
    <>
      <header className={`site-header ${light && !open ? "is-light" : ""} ${open ? "is-open" : ""}`}>
        <Link to="/" className="brand" aria-label="Siriz Interiors, home">
          <img src="/logo.png" alt="Siriz Interiors" />
        </Link>
        <nav className="header-quick" aria-label="Sections">
          {quick.map((page) => (
            <a
              key={page.id}
              href={`/#${page.id}`}
              className={pathname === "/" && here === page.id ? "is-here" : ""}
              aria-current={pathname === "/" && here === page.id ? "location" : undefined}
              onClick={(event) => jump(event, page)}
            >
              {page.label}
            </a>
          ))}
        </nav>
        <button
          className={`nav-toggle ${open ? "is-open" : ""}`}
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={toggle}
        >
          <span className="nav-word" aria-hidden="true">{open ? "Close" : "Menu"}</span>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path className="nav-bar nav-bar-a" d="M5 9h14" />
            <path className="nav-bar nav-bar-b" d="M5 15h14" />
          </svg>
        </button>
      </header>
      <div
        className={`menu ${open ? "is-open" : ""}`}
        aria-hidden={!open}
        {...(!open ? { inert: "" } : {})}
      >
        <div className="menu-veil" aria-hidden="true" />
        <div className="menu-shell">
          <nav className="menu-nav menu-glass" aria-label="Pages">
            <p className="menu-kicker">Where should we begin?</p>
            <ol className="menu-list" ref={listRef} onMouseLeave={() => setPreview(current || "home")}>
              <li className="menu-pill" ref={pillRef} aria-hidden="true" role="presentation" />
              {pages.map((page, index) => (
                <li key={page.id} style={{ "--i": index }} data-page={page.id}>
                  <Link
                    to={page.to || `/#${page.id}`}
                    className={`menu-item ${current === page.id ? "is-current" : ""}`}
                    aria-current={current === page.id ? "location" : undefined}
                    onClick={(event) => goTo(event, page)}
                    onMouseEnter={() => setPreview(page.id)}
                    onFocus={() => setPreview(page.id)}
                  >
                    <span className="menu-no">{String(index + 1).padStart(2, "0")}</span>
                    <span className="menu-label">{page.label}</span>
                    <span className="menu-note">{page.note}</span>
                    <svg className="menu-go" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                  </Link>
                </li>
              ))}
            </ol>
          </nav>

          <aside className="menu-aside">
            <figure className="menu-preview menu-glass" aria-hidden="true">
              {pages.map((page) => (
                <img key={page.id} src={page.image} alt="" className={page.id === shown.id ? "is-shown" : ""} loading="lazy" />
              ))}
              <figcaption>
                <span>{shown.label}</span>
                <em>{shown.note}</em>
              </figcaption>
            </figure>

          </aside>
        </div>
      </div>
    </>
  )
}
