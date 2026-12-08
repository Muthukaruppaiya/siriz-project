import { useEffect } from "react"
import { Navigate, Route, Routes, useLocation } from "react-router-dom"

if ("scrollRestoration" in history) history.scrollRestoration = "manual"
import CornerBot from "./components/CornerBot"
import Footer from "./components/Footer"
import Header from "./components/Header"
// Door opening intro. Uncomment this import, the introOn state, and the <Intro> block below to bring the cupboard doors back.
// import Intro from "./components/Intro"
import { ParallaxLayers } from "./components/Parallax"
import { Progress } from "./components/Progress"
import ContactUs from "./pages/ContactUs"
import Guides from "./pages/Guides"
import Home from "./pages/Home"
import MeetDesigner from "./pages/MeetDesigner"
import { SmoothScroll, restoringScroll, useSmooth } from "./scroll"

export default function App() {
  const { pathname } = useLocation()

  return (
    <SmoothScroll>
      <a className="skip" href="#content">
        Skip to content
      </a>
      <Progress />
      {/* Door opening intro — cupboard doors. Uncomment to play them again on open.
      {introOn && (
        <Intro
          onDone={() => {
            setIntroOn(false)
            window.scrollTo(0, 0)
          }}
        />
      )}
      */}
      <Header />
      <ParallaxLayers />
      <ScrollReset />
      <main id="content" className="view" key={pathname}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/meet-a-designer" element={<MeetDesigner />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="/guides" element={<Guides />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
      <CornerBot />
    </SmoothScroll>
  )
}

function ScrollReset() {
  const { pathname } = useLocation()
  const api = useSmooth()
  useEffect(() => {
    // A reload restores the visitor's place instead (see scroll.jsx).
    if (restoringScroll.pending) return undefined
    api.scrollTo(0, { immediate: true })
    window.scrollTo(0, 0)
    // Coming from another page to a home section (menu → "/#clients"): wait until
    // the pinned sections have set their heights, then land on the section.
    const id = pathname === "/" ? decodeURIComponent(window.location.hash.slice(1)) : ""
    if (!id || id === "home") return undefined
    const root = document.documentElement
    root.classList.add("is-restoring")
    let timer = 0
    let last = -1
    let still = 0
    const started = performance.now()
    const settle = () => {
      const node = document.getElementById(id)
      const top = node ? node.offsetTop : -1
      still = top === last ? still + 1 : 0
      last = top
      if (node && (still >= 3 || performance.now() - started > 1800)) {
        api.scrollTo(top, { immediate: true })
        window.scrollTo(0, top)
        root.classList.remove("is-restoring")
        root.classList.add("is-restored")
        return
      }
      if (performance.now() - started > 2600) {
        root.classList.remove("is-restoring")
        return
      }
      timer = window.setTimeout(settle, 120)
    }
    timer = window.setTimeout(settle, 120)
    return () => {
      window.clearTimeout(timer)
      root.classList.remove("is-restoring")
    }
  }, [pathname, api])
  return null
}
