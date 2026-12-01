import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { ArrowUpRight, ArrowRight, ArrowLeft, Phone, Plus, Minus, X, Maximize2 } from 'lucide-react'
import { brand, brandLogo, contacts, content, defaultLanguage, formatPrice, heroImage, languages, projects, wardrobePrice, type Language } from '../data/content'
import { initializeAnalytics, trackPhoneClick } from '../lib/analytics'

export const Route = createFileRoute('/')({ component: Home })

const serviceIds = ['wardrobe', 'kitchen', 'table', 'other'] as const
const languagePreference = 'tk-furniture-language'

function isLanguage(value: string | null): value is Language {
  return value !== null && Object.hasOwn(languages, value)
}

function imageUrl(src: string, width: number, format: 'webp' | 'png' = 'webp') {
  return `/.netlify/images?url=${encodeURIComponent(src)}&w=${width}&fm=${format}`
}

function Call({ children, className = '', placement }: { children: ReactNode; className?: string; placement: string }) {
  return <a href={contacts.phoneHref} className={`call ${className}`} onClick={() => trackPhoneClick(placement)}>{children}<ArrowUpRight size={19} aria-hidden="true" /></a>
}

function Gallery({ language }: { language: Language }) {
  const { gallery, prices } = content[language]
  const dialog = useRef<HTMLDialogElement>(null)
  const opener = useRef<HTMLButtonElement>(null)
  const [selected, setSelected] = useState<number | null>(null)
  const project = selected === null ? undefined : projects[selected]

  function step(direction: number) {
    setSelected(current => current === null ? null : (current + direction + projects.length) % projects.length)
  }

  function projectPrice(price: number | null) {
    return price === null ? prices.custom : formatPrice(price, language)
  }

  return (
    <section id="works" className="works section">
      <div className="wrap">
        <h2 className="section-heading">{gallery.title}</h2>
        {projects.length === 0 && <p>{gallery.empty}</p>}
        <div className="gallery-grid">
          {projects.map((item, index) => (
            <article className="gallery-card" key={item.src}>
              <button type="button" className="gallery-image" aria-label={`${gallery.open}: ${item.text[language].title}`} onClick={event => {
                opener.current = event.currentTarget
                setSelected(index)
                dialog.current?.showModal()
              }}>
                <img src={imageUrl(item.src, 800)} alt={item.text[language].alt} loading="lazy" />
                {item.placeholder && <span className="placeholder-label">{gallery.placeholder}</span>}
                <span className="enlarge-icon"><Maximize2 size={16} aria-hidden="true" /></span>
              </button>
              <div className="gallery-copy"><h3>{item.text[language].title}</h3><p className="project-price">{projectPrice(item.price)}</p></div>
            </article>
          ))}
        </div>
      </div>
      <dialog ref={dialog} className="lightbox" aria-label={gallery.viewer}
        onClose={() => {
          setSelected(null)
          opener.current?.focus({ preventScroll: true })
        }}
        onClick={event => { if (event.target === event.currentTarget) dialog.current?.close() }}
        onKeyDown={event => {
          if (projects.length < 2 || (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight')) return
          event.preventDefault()
          step(event.key === 'ArrowLeft' ? -1 : 1)
        }}>
        <div className="lightbox-inner">
          <div className="lightbox-toolbar">
            <button type="button" autoFocus aria-label={gallery.close} onClick={() => dialog.current?.close()}><X aria-hidden="true" /></button>
          </div>
          {project && selected !== null && <>
            <img className="lightbox-photo" src={imageUrl(project.src, 1600)} alt={project.text[language].alt} loading="lazy" />
            <div className="lightbox-details">
              <div aria-live="polite">
                <strong>{project.text[language].title}</strong>
                <p className="project-price">{projectPrice(project.price)}</p>
                <p>{project.placeholder && <>{gallery.placeholder} · </>}{selected + 1} / {projects.length}</p>
              </div>
              {projects.length > 1 && <div className="lightbox-arrows">
                <button type="button" aria-label={gallery.previous} onClick={() => step(-1)}><ArrowLeft aria-hidden="true" /></button>
                <button type="button" aria-label={gallery.next} onClick={() => step(1)}><ArrowRight aria-hidden="true" /></button>
              </div>}
            </div>
          </>}
        </div>
      </dialog>
    </section>
  )
}

function Home() {
  const [language, setLanguage] = useState<Language>(defaultLanguage)
  const [opened, setOpened] = useState<number | null>(null)
  const [consent, setConsent] = useState<string | null>('pending')
  const { header, hero, prices, gallery, faq, contact, consent: consentCopy, metadata } = content[language]

  useEffect(() => {
    try {
      const saved = localStorage.getItem(languagePreference)
      if (isLanguage(saved)) setLanguage(saved)
    } catch {}
  }, [])

  useEffect(() => {
    document.documentElement.lang = language
    document.title = metadata.title
  }, [language, metadata.title])

  useEffect(() => {
    let saved = null
    try { saved = localStorage.getItem('artur-analytics-consent') } catch {}
    setConsent(saved)
    if (saved === 'accepted') initializeAnalytics()
  }, [])

  function chooseConsent(value: string) {
    try { localStorage.setItem('artur-analytics-consent', value) } catch {}
    setConsent(value)
    if (value === 'accepted') initializeAnalytics()
    else window.gtag?.('consent', 'update', { analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' })
  }

  return <>
    <a className="skip" href="#main">{header.skip}</a>
    <header className="header wrap">
      <a href="#" className="brand" lang="en">
        <img src={imageUrl(brandLogo, 160, 'png')}
          srcSet={`${imageUrl(brandLogo, 160, 'png')} 1x, ${imageUrl(brandLogo, 320, 'png')} 2x, ${imageUrl(brandLogo, 480, 'png')} 3x`}
          width={640} height={640} alt={brand} />
      </a>
      <nav className="nav" aria-label={header.nav}>
        <a href="#prices">{prices.label}</a>
        <a href="#works">{gallery.title}</a>
      </nav>
      <a className="header-phone" href={contacts.phoneHref} onClick={() => trackPhoneClick('header')}><Phone size={16} aria-hidden="true" />{contacts.phone}</a>
      <select className="language-picker" aria-label={header.language} value={language} onChange={event => {
        const value = event.currentTarget.value
        if (!isLanguage(value)) return
        setLanguage(value)
        try { localStorage.setItem(languagePreference, value) } catch {}
      }}>
        {Object.entries(languages).map(([code, label]) => <option key={code} value={code} lang={code}>{label}</option>)}
      </select>
    </header>
    <main id="main">
      <section className="hero wrap">
        <div className="hero-top">
          <h1>{hero.title}</h1>
          <Call className="button dark" placement="hero">{hero.call}</Call>
        </div>
        <div className="hero-image">
          <img src={imageUrl(heroImage, 1400)}
            srcSet={`${imageUrl(heroImage, 760)} 760w, ${imageUrl(heroImage, 1400)} 1400w, ${imageUrl(heroImage, 1800)} 1800w`}
            sizes="(max-width: 760px) 100vw, (max-width: 1552px) calc(100vw - 112px), 1440px"
            alt={hero.alt} loading="lazy" />
          <p className="hero-slogan">{hero.slogan}</p>
          {hero.caption && <span className="illustration-note">{hero.caption}</span>}
        </div>
      </section>

      <section id="prices" className="section wrap">
        <div className="section-heading">
          <p className="eyebrow">{prices.label}</p>
          <h2>{prices.title}</h2>
        </div>
        <div className="price-list">
          {serviceIds.map(id => (
            <a key={id} className="price-row" href={contacts.phoneHref} onClick={() => trackPhoneClick(`price_${id}`)}>
              <h3>{prices.services[id]}</h3>
              <div className="row-price">
                <strong>{id === 'wardrobe' ? `${prices.from} ${formatPrice(wardrobePrice, language)}` : prices.custom}</strong>
                {id === 'wardrobe' && <span>{prices.unit}</span>}
              </div>
              <span className="circle-arrow"><ArrowUpRight size={22} aria-hidden="true" /></span>
            </a>
          ))}
        </div>
      </section>

      <Gallery language={language} />

      <section className="faq wrap section">
        <h2>{faq.title}</h2>
        <div className="faq-list">
          {faq.items.map(({ question, answer }, index) => <div className="faq-item" key={question}>
            <button onClick={() => setOpened(opened === index ? null : index)} aria-expanded={opened === index} aria-controls={`answer-${index}`}>
              {question}{opened === index ? <Minus size={18} aria-hidden="true" /> : <Plus size={18} aria-hidden="true" />}
            </button>
            <p id={`answer-${index}`} hidden={opened !== index}>{answer}</p>
          </div>)}
        </div>
      </section>

      <section id="contact" className="contact">
        <div className="wrap">
          <h2>{contact.title}</h2>
          <p>{contact.description}</p>
          <Call className="contact-number" placement="contact">{contacts.phone}</Call>
          {(contacts.email || contacts.address || contacts.socials.length > 0) && <ul className="contact-links">
            {contacts.email && <li><a href={`mailto:${contacts.email}`}>{contacts.email}</a></li>}
            {contacts.address && <li>{contacts.address}</li>}
            {contacts.socials.map(({ label, href }) => <li key={href}><a href={href}>{label}</a></li>)}
          </ul>}
        </div>
      </section>
    </main>

    <footer className="wrap footer">
      <button onClick={() => setConsent(null)}>{consentCopy.title}</button>
    </footer>
    <Call className="mobile-call button dark" placement="mobile_sticky"><Phone size={17} aria-hidden="true" />{contact.call}</Call>
    {consent === null && <div className="consent" role="region" aria-label={consentCopy.label}>
      <div><strong>{consentCopy.title}</strong><p>{consentCopy.description}</p></div>
      <div className="consent-actions">
        <button onClick={() => chooseConsent('declined')}>{consentCopy.decline}</button>
        <button className="accept" onClick={() => chooseConsent('accepted')}>{consentCopy.accept}</button>
      </div>
    </div>}
  </>
}
