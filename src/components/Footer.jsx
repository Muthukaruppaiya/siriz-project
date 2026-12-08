import { useRef } from "react"
import { useLocation } from "react-router-dom"
import { studio } from "../data/site"
import { useReveal, useSmooth } from "../scroll"
import { IcoEmail, IcoInstagram, IcoPhone, IcoWhatsApp, IcoYouTube } from "./BrandIcons"

export default function Footer() {
  const year = new Date().getFullYear()
  // The home page ends on its own contact card, so the footer drops the repeat.
  const home = useLocation().pathname === "/"
  const api = useSmooth()
  const rootRef = useRef(null)
  useReveal(rootRef)

  const links = [
    { key: "phone", label: "Call", href: studio.phoneHref, Icon: IcoPhone },
    { key: "mail", label: "Email", href: `mailto:${studio.email}`, Icon: IcoEmail },
    { key: "whatsapp", label: "WhatsApp", href: studio.whatsapp, Icon: IcoWhatsApp, external: true },
    { key: "instagram", label: "Instagram", href: studio.instagram, Icon: IcoInstagram, external: true },
    { key: "youtube", label: "YouTube", href: studio.youtube, Icon: IcoYouTube, external: true },
  ]

  return (
    <footer className={`site-footer ${home ? "is-short" : ""}`} ref={rootRef} data-tone="light">
      <div className="footer-sheet">
        <p className="footer-kicker" data-reveal>Visit · Call · Write</p>
        <p className="footer-hello" data-reveal style={{ "--d": "0.06s" }}>
          Let's design your <em>dream home.</em>
        </p>
        {!home && (
          <>
            <p className="footer-lead" data-reveal style={{ "--d": "0.12s" }}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z" /><circle cx="12" cy="10" r="2.6" /></svg>
              <span>{studio.location}</span>
            </p>
            <div className="footer-cta" data-reveal style={{ "--d": "0.18s" }}>
              <a className="footer-btn is-solid" href={studio.phoneHref}>Call the studio</a>
              <a className="footer-btn" href={studio.whatsapp} target="_blank" rel="noreferrer">WhatsApp us</a>
            </div>
          </>
        )}
        <i className="footer-rule" data-reveal style={{ "--d": "0.22s" }} aria-hidden="true" />
        <ul className="footer-social" data-reveal style={{ "--d": "0.26s" }}>
          {links.map(({ key, label, href, Icon, external }) => (
            <li key={key}>
              <a
                className={`footer-logo is-${key}`}
                href={href}
                aria-label={label}
                data-label={label}
                {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
              >
                <Icon />
              </a>
            </li>
          ))}
        </ul>
      </div>
      <p className="footer-mark" aria-hidden="true">Siriz Interiors</p>
      <div className="footer-bottom">
        <span>© {year} Siriz Interiors · Medavakkam, Chennai</span>
        <button type="button" className="footer-top" onClick={() => api.scrollTo(0, { duration: 2.2 })}>
          Back to top
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6" /></svg>
        </button>
      </div>
    </footer>
  )
}
