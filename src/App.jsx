import { useEffect, useState } from 'react'
import Splash from './Splash.jsx'
import { company, services, steps, stack, clients } from './content.js'

const links = [
  ['clients', 'Clients'],
  ['services', 'Services'],
  ['process', 'How we work'],
  ['about', 'About'],
  ['contact', 'Contact'],
]

const isPlaceholder = (value) => value.startsWith('[')

const icons = {
  code: <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />,
  network: <path d="M12 3v6M12 15v6M5 12h14M12 9a3 3 0 100 6 3 3 0 000-6zM4 12a1 1 0 100 .01M20 12a1 1 0 100 .01" />,
  cloud: <path d="M7 18a4 4 0 01-.5-7.97A6 6 0 0118 9.5 4.25 4.25 0 0117.5 18H7z" />,
}

function Icon({ name }) {
  if (!icons[name]) return <span className="icon emoji" aria-hidden="true">{name}</span>
  return (
    <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {icons[name]}
    </svg>
  )
}

// Fades sections in as they scroll into view.
function useReveal() {
  useEffect(() => {
    const items = document.querySelectorAll('.reveal')
    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('in'))
      return
    }
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in')
          observer.unobserve(e.target)
        }
      }),
      { threshold: 0.15 },
    )
    items.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}

function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="header">
      <div className="wrap bar">
        <a className="logo" href="#top">
          <img src="./logo-mark.png" alt="" width="36" height="36" />
          {company.name}
        </a>
        <button className="menu" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
          Menu
        </button>
        <nav id="nav" className={open ? 'nav open' : 'nav'}>
          {links.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>
          ))}
          <a className="button small" href={company.whatsapp} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>Get a quote</a>
        </nav>
      </div>
    </header>
  )
}

// Decorative code window; the snippet is illustrative only.
function CodeWindow() {
  return (
    <div className="code" aria-hidden="true">
      <div className="dots"><i /><i /><i /></div>
      <pre>
        <span className="k">const</span> <span className="v">techlify</span> = {'{'}{'\n'}
        {'  '}build: [<span className="s">'web'</span>, <span className="s">'apps'</span>],{'\n'}
        {'  '}support: <span className="s">'networks'</span>,{'\n'}
        {'  '}cloud: <span className="k">true</span>,{'\n'}
        {'  '}automate: <span className="k">true</span>,{'\n'}
        {'}'}
      </pre>
    </div>
  )
}

// Sends the enquiry to company.email through Web3Forms (https://web3forms.com).
function ContactForm() {
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const [error, setError] = useState('')
  const sending = status === 'sending'

  function fail(message) {
    setError(message)
    setStatus('error')
  }

  async function submit(event) {
    event.preventDefault()
    if (sending) return
    const form = event.target
    const data = Object.fromEntries(new FormData(form))

    // Honeypot: people never see this box, so only a bot would tick it.
    if (data.botcheck) {
      form.reset()
      setStatus('sent')
      return
    }

    const name = data.name.trim()
    const email = data.email.trim()
    const message = data.message.trim()
    // `required` lets spaces through, so check the trimmed values too.
    if (!name || !email || !message) return fail('Please fill in your name, email and message.')

    const unavailable = 'Sorry, your message could not be sent.'
    if (isPlaceholder(company.web3formsKey)) return fail(unavailable)

    setStatus('sending')
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: company.web3formsKey,
          subject: `Website enquiry from ${name}`,
          from_name: `${company.name} website`,
          name,
          email,
          phone: data.phone.trim() || '-',
          service: data.service,
          message,
        }),
        signal: AbortSignal.timeout(15000),
      })
      const result = await response.json()
      if (!response.ok || !result.success) return fail(unavailable)
      form.reset()
      setStatus('sent')
    } catch {
      fail(unavailable)
    }
  }

  return (
    <form className="form glass" onSubmit={submit}>
      <h3>Send us an enquiry</h3>
      <div className="row">
        <label>Name<input name="name" required maxLength="100" autoComplete="name" placeholder="Your name" /></label>
        <label><span>Phone <small>(optional)</small></span><input name="phone" type="tel" maxLength="30" autoComplete="tel" placeholder="+60 12-345 6789" /></label>
      </div>
      <label>Email<input name="email" type="email" required maxLength="200" pattern=".+@.+\..+" title="Enter an email address like you@company.com" autoComplete="email" placeholder="you@company.com" /></label>
      <label>
        What do you need?
        <select name="service" defaultValue="Not sure yet">
          <option>Not sure yet</option>
          {services.map((service) => <option key={service.title}>{service.title}</option>)}
        </select>
      </label>
      <label>Tell us about your project<textarea name="message" rows="5" required maxLength="5000" placeholder="A few lines about what you want to build or fix" /></label>
      <input type="checkbox" name="botcheck" className="honeypot" tabIndex="-1" autoComplete="off" aria-hidden="true" />
      <button type="submit" className="button" disabled={sending} aria-busy={sending}>
        {sending && <span className="spinner" aria-hidden="true" />}
        {sending ? 'Sending...' : 'Send'}
      </button>
      {status === 'sent' && (
        <p className="sent" role="status">Thank you. Your message has been sent and we will get back to you.</p>
      )}
      {status === 'error' && (
        <p className="sent failed" role="alert">
          {error} You can also email us at <a href={`mailto:${company.email}`}>{company.email}</a> or <a href={company.whatsapp} target="_blank" rel="noopener noreferrer">message us on WhatsApp</a>.
        </p>
      )}
    </form>
  )
}

function ContactCards() {
  const cards = [
    { icon: '💬', label: 'WhatsApp', value: 'Chat with us', href: company.whatsapp, external: true },
    { icon: '✉️', label: 'Email', value: company.email, href: `mailto:${company.email}` },
    { icon: '📞', label: 'Phone', value: company.phone, href: `tel:${company.phone}` }
  ]
  return (
    <ul className="contact-cards">
      {cards.map((card) => {
        const body = (
          <>
            <span className="icon emoji" aria-hidden="true">{card.icon}</span>
            <span>
              <small>{card.label}</small>
              <strong>{card.value}</strong>
            </span>
          </>
        )
        return (
          <li key={card.label}>
            {card.href ? (
              <a className="glass contact-card" href={card.href} {...(card.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{body}</a>
            ) : (
              <div className="glass contact-card">{body}</div>
            )}
          </li>
        )
      })}
    </ul>
  )
}

// Repeat the logos so the scrolling row is always wider than the screen.
const loopHalf = Array.from({ length: Math.max(1, Math.ceil(8 / clients.length)) }, () => clients).flat()
const loopClients = [...loopHalf, ...loopHalf]
// Everything after the first set of real clients is a copy used only to make the loop seamless.
const isCopy = (i) => i >= clients.length

export default function App() {
  useReveal()
  return (
    <>
      <Splash />
      <Header />
      <main id="top">
        <section className="hero">
          <div className="wrap hero-grid">
            <div>
              <p className="eyebrow">Software · IT · Cloud</p>
              <h1>Technology that keeps your <span className="grad">business moving</span></h1>
              <p className="sub">We build software, look after your IT and automate the busywork.</p>
              <div className="actions">
                <a className="button" href={company.whatsapp} target="_blank" rel="noopener noreferrer">Get a quotation</a>
                <a className="button ghost" href="#services">See our services</a>
              </div>
            </div>
            <CodeWindow />
          </div>
        </section>

        <section id="clients" className="section">
          <div className="wrap"><h2 className="reveal">Trusted by</h2><p className="section-sub reveal">Businesses we are proud to work with.</p></div>
          <div className="marquee clients-marquee" aria-label="Our clients">
            <div className="track">
              {loopClients.map((client, i) => (
                <div className={`client glass${client.logo ? ' has-logo' : ''}${isCopy(i) ? ' dup' : ''}`} key={i} aria-hidden={isCopy(i) || undefined}>
                  {client.logo ? (
                    <img src={client.logo} alt={isCopy(i) ? '' : client.name} loading="lazy" />
                  ) : (
                    <span className="placeholder">Client logo</span>
                  )}
                </div>
              ))}
            </div>
          </div>
          {clients.some((c) => !c.logo) && (
            <div className="wrap"><p className="note">[Placeholder logos. Add your clients in src/content.js.]</p></div>
          )}
        </section>

        <div className="marquee" aria-label="Technologies we work with">
          <div className="track">
            {[...stack, ...stack].map((name, i) => <span key={i} className={i >= stack.length ? 'dup' : undefined}>{name}</span>)}
          </div>
        </div>

        <section id="services" className="wrap section">
          <h2 className="reveal">Services</h2>
          <div className="grid">
            {services.map((service, i) => (
              <article className="card glass reveal" style={{ transitionDelay: `${(i % 3) * 90}ms` }} key={service.title}>
                <Icon name={service.icon} />
                <h3>{service.title}</h3>
                <p>{service.text}</p>
                {service.items && <ul>{service.items.map((item) => <li key={item}>{item}</li>)}</ul>}
              </article>
            ))}
          </div>
        </section>

        <section id="process" className="wrap section">
          <h2 className="reveal">How we work</h2>
          <ol className="grid steps">
            {steps.map((step, i) => (
              <li className="reveal" style={{ transitionDelay: `${i * 90}ms` }} key={step.title}>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="about" className="wrap section">
          <h2 className="reveal">About us</h2>
          <div className="about-text">
            <p className="lead reveal">
              {company.name} is a software development and digital product company based in Selangor,
              Malaysia. We build software for businesses, and we help them work out what's worth
              building in the first place.
            </p>
            <div className="about-body">
              <p className="reveal">
                Most projects don't start with a neat list of requirements. They start with a problem:
                a process that takes too long, a spreadsheet that has outgrown itself, or an idea that
                hasn't taken shape yet. That's a good place for us to begin. We listen first, ask plenty
                of questions, and then suggest what makes sense for your business and your budget.
              </p>
              <p className="reveal">
                Our work covers software development, digital products and consulting. Whether you need
                something built from the ground up or just a second opinion before you commit, we'll
                explain your options in plain language, without the jargon.
              </p>
              <p className="reveal">
                We care about software that people find easy to use and that still does its job long
                after launch. If that sounds like what you're looking for, we'd love to hear from you.
              </p>
              <a className="button reveal" href={company.whatsapp} target="_blank" rel="noopener noreferrer">Get in touch</a>
            </div>
          </div>
        </section>

        <section id="contact" className="wrap section">
          <h2 className="reveal">Contact us</h2>
          <p className="lead reveal">Have a project in mind? Reach us the way that suits you, or send an enquiry and we will get back to you with a free quotation.</p>
          <div className="split">
            <div className="reveal"><ContactCards /></div>
            <div className="reveal"><ContactForm /></div>
          </div>
        </section>
      </main>
      <footer className="wrap footer">© {new Date().getFullYear()} {company.name}</footer>
    </>
  )
}
