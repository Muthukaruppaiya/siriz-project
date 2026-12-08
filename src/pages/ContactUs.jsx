import { useState } from "react"
import { studio } from "../data/site"
import { sendEnquiry } from "../lib/enquiries"
import { useTitle } from "../useTitle"

const initial = {
  name: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
  company: "",
}

// What a visitor can tap to fill the subject in one go.
const PLANS = ["Full home", "Kitchen", "Bedroom", "Living room", "Pooja room", "Office"]

const stats = [
  { value: `${studio.completed}+`, label: "Homes completed" },
  { value: `${studio.clients}+`, label: "Happy clients" },
  { value: "11", label: "Years of craft" },
]

const socials = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/SirizInteriorsPvtLtd",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M14.2 8.5V6.8c0-.7.5-1 1.1-1h1.5V3h-2.4C11.6 3 10 4.6 10 7.1v1.4H8v2.8h2V21h3.2v-9.7h2.2l.4-2.8h-2.6z" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: studio.youtube,
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M9 7.2v9.6l8.2-4.8L9 7.2z" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: studio.instagram,
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="4" y="4" width="16" height="16" rx="4" />
        <circle cx="12" cy="12" r="3.4" />
        <circle cx="16.6" cy="7.4" r="0.8" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: "WhatsApp",
    href: studio.whatsapp,
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 4.2a7.6 7.6 0 0 0-6.5 11.4L4.6 19.4l3.9-.9A7.6 7.6 0 1 0 12 4.2z" />
        <path d="M9.2 9.3c.2-.4.4-.4.6-.4h.4c.1 0 .3 0 .4.3.2.4.6 1.4.6 1.5.1.1.1.2 0 .3l-.3.4c-.1.1-.2.2 0 .4.2.4.8 1.2 1.6 1.6.3.2.5.2.6.1l.4-.4c.1-.1.3-.1.4 0l1.1.5c.2.1.3.2.2.4-.1.4-.7.8-1 .9-.3.1-.6.1-1.4-.2-1.1-.4-2.5-1.6-3.1-3-.4-.8-.5-1.5-.3-1.9.1-.2.3-.4.4-.5z" />
      </svg>
    ),
  },
]

export default function ContactUs() {
  useTitle("Contact")
  return (
    <section className="cu-page" data-header="light" data-tone="light">
      <ContactBlock heading="h1" />
    </section>
  )
}

/** The contact card, the message form and the studio map. Used on /contact and at the foot of the home page. */
export function ContactBlock({ heading = "h2" }) {
  const Title = heading
  const [form, setForm] = useState(initial)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState("idle")
  // The map ignores the wheel until clicked, so scrolling over it still turns the page.
  const [mapLive, setMapLive] = useState(false)

  function update(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  async function submit(event) {
    event.preventDefault()
    const next = {}
    if (form.name.trim().length < 2) next.name = "Please leave your name."
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = "Please leave a valid email."
    if (form.phone.replace(/\D/g, "").length < 10) next.phone = "Please leave a valid number."
    if (form.subject.trim().length < 2) next.subject = "Please add a subject."
    if (form.message.trim().length < 8) next.message = "Please leave a short message."
    setErrors(next)
    if (Object.keys(next).length) return
    if (form.company) {
      setStatus("sent")
      return
    }
    setStatus("sending")
    const result = await sendEnquiry({
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      location: studio.location,
      propertyType: form.subject.trim(),
      services: "Contact form",
      subject: form.subject.trim(),
      message: form.message.trim(),
    })
    setStatus(result.ok ? "sent" : "error")
  }

  const rows = [
    { key: "call", label: "Call the studio", value: studio.phone, href: studio.phoneHref, Icon: PhoneIcon },
    { key: "wa", label: "WhatsApp", value: "Message us any time", href: studio.whatsapp, Icon: ChatIcon, external: true },
    { key: "mail", label: "Email", value: studio.email, href: `mailto:${studio.email}`, Icon: MailIcon },
    { key: "pin", label: "Studio", value: "Pearl Flora Building, 5th main road, Sivagami street, Medavakkam, Chennai 600100", href: studio.map, Icon: PinIcon, external: true },
  ]

  return (
    <div className="cu-panel">
      <header className="cu-head">
        <div className="cu-head-copy">
          <p className="cu-kicker">
            <i aria-hidden="true" />
            Contact us
          </p>
          <Title className="cu-heading">
            Let&apos;s design your <em>dream home.</em>
          </Title>
          <p className="cu-lead">
            Call, write, or visit the studio in Medavakkam. Tell us about your home and a designer
            will take it from there.
          </p>
        </div>
        <ul className="cu-stats">
          {stats.map((item) => (
            <li key={item.label}>
              <b>{item.value}</b>
              <span>{item.label}</span>
            </li>
          ))}
        </ul>
      </header>
      <div className="cu-grid">
        <aside className="cu-card">
          <span className="cu-card-glow" aria-hidden="true" />
          <p className="cu-card-kicker">Reach the studio</p>
          <p className="cu-card-head">Siriz Interiors</p>
          <p className="cu-card-lead">
            A full range of planning and turnkey fit-out services, from the first sketch to the
            day you move in.
          </p>
          <ul className="cu-rows">
            {rows.map(({ key, label, value, href, Icon, external }) => (
              <li key={key}>
                <a className={`cu-row is-${key}`} href={href} {...(external ? { target: "_blank", rel: "noreferrer" } : {})}>
                  <span className="cu-row-ico">
                    <Icon />
                  </span>
                  <span className="cu-row-text">
                    <b>{label}</b>
                    <small>{value}</small>
                  </span>
                  <svg className="cu-row-go" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M9 6l6 6-6 6" />
                  </svg>
                </a>
              </li>
            ))}
          </ul>
          <div className="cu-card-foot">
            <span>Follow our sites</span>
            <div className="cu-social">
              {socials.map((item) => (
                <a key={item.label} href={item.href} target="_blank" rel="noreferrer" aria-label={item.label}>
                  {item.icon}
                </a>
              ))}
            </div>
          </div>
        </aside>

        {status === "sent" ? (
          <div className="cu-thanks">
            <h3>Thank you{form.name ? `, ${form.name.split(" ")[0]}` : ""}.</h3>
            <p>Your message is with the studio. You can also call {studio.phone} or write to {studio.email}.</p>
          </div>
        ) : (
          <form className="cu-form" onSubmit={submit} noValidate>
            <div className="cu-form-head">
              <p className="cu-form-kicker">Send us a message</p>
              <p className="cu-form-title">What are you planning?</p>
            </div>
            <div className="cu-chips" role="group" aria-label="What are you planning?">
              {PLANS.map((plan) => (
                <button
                  key={plan}
                  type="button"
                  className={form.subject === plan ? "is-on" : ""}
                  aria-pressed={form.subject === plan}
                  onClick={() => {
                    setForm((current) => ({ ...current, subject: current.subject === plan ? "" : plan }))
                    setErrors((current) => ({ ...current, subject: undefined }))
                  }}
                >
                  {plan}
                </button>
              ))}
            </div>
            <label className="honeypot">
              Company
              <input name="company" value={form.company} onChange={update} tabIndex={-1} autoComplete="off" />
            </label>
            <Line label="Your Name *" name="name" value={form.name} onChange={update} error={errors.name} autoComplete="name" />
            <div className="cu-split">
              <Line label="Your Email *" name="email" type="email" value={form.email} onChange={update} error={errors.email} autoComplete="email" />
              <Line label="Your Number *" name="phone" type="tel" value={form.phone} onChange={update} error={errors.phone} autoComplete="tel" />
            </div>
            <Line label="Subject *" name="subject" value={form.subject} onChange={update} error={errors.subject} />
            <label className={`cu-line is-area${errors.message ? " is-bad" : ""}`}>
              <textarea
                name="message"
                rows={4}
                value={form.message}
                onChange={update}
                placeholder=" "
                aria-invalid={Boolean(errors.message)}
              />
              <span className="cu-float">Tell us about your home *</span>
              {errors.message && <small>{errors.message}</small>}
            </label>
            {status === "error" && <p className="cu-form-error">The message could not be saved. Please call the studio.</p>}
            <button type="submit" disabled={status === "sending"}>
              <span>{status === "sending" ? "Sending" : "Send Message"}</span>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>
          </form>
        )}
      </div>

      <figure className={`cu-map${mapLive ? " is-live" : ""}`} onMouseLeave={() => setMapLive(false)}>
        {!mapLive && (
          <button type="button" className="cu-map-wake" onClick={() => setMapLive(true)}>
            <span>Click to move the map</span>
          </button>
        )}
        <iframe
          title="Siriz Interiors studio at Pearl Flora, Medavakkam, on Google Maps"
          src={studio.mapEmbed}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
        <figcaption>
          <span className="cu-map-pin">
            <PinIcon />
          </span>
          <span className="cu-map-text">
            <em>Find us</em>
            <strong>Visit the studio</strong>
            <small>Pearl Flora Building, 5th main road, Sivagami street, Medavakkam, Chennai 600100</small>
          </span>
          <span className="cu-map-links">
            <a href={studio.map} target="_blank" rel="noreferrer">Open in Maps</a>
            <a className="is-solid" href={studio.directions} target="_blank" rel="noreferrer">Get directions</a>
          </span>
        </figcaption>
      </figure>
    </div>
  )
}

function Line({ label, name, type = "text", value, onChange, error, autoComplete }) {
  return (
    <label className={`cu-line${error ? " is-bad" : ""}`}>
      <input
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder=" "
        aria-invalid={Boolean(error)}
        autoComplete={autoComplete}
      />
      <span className="cu-float">{label}</span>
      {error && <small>{error}</small>}
    </label>
  )
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M8 3.8h2.1l1.1 2.8-1.5.9a11.2 11.2 0 0 0 5.8 5.8l.9-1.5 2.8 1.1V16a1.8 1.8 0 0 1-2 1.8A13.4 13.4 0 0 1 6.2 5.8 1.8 1.8 0 0 1 8 3.8z" />
    </svg>
  )
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3.5" y="5.5" width="17" height="13" rx="1.5" />
      <path d="M4.5 7l7.5 6L19.5 7" />
    </svg>
  )
}

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 21s6.2-5.4 6.2-10a6.2 6.2 0 1 0-12.4 0C5.8 15.6 12 21 12 21z" />
      <circle cx="12" cy="11" r="2.1" />
    </svg>
  )
}

function ChatIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 4.2a7.6 7.6 0 0 0-6.5 11.4L4.6 19.4l3.9-.9A7.6 7.6 0 1 0 12 4.2z" />
      <path d="M9.4 9.6c.3 1.9 1.8 3.6 3.8 4.2l1-.9 1.4.7" />
    </svg>
  )
}
