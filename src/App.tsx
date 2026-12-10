import { useEffect, useRef, useState } from 'react'
import type { PointerEvent, ReactNode } from 'react'
import { portfolio as p } from './portfolio'

const marks: Record<string, ReactNode> = {
  arrow: <><path d="M5 12h14m-6-6 6 6-6 6"/></>,
  diagonal: <path d="M6 18 18 6M8 6h10v10"/>,
  download: <><path d="M12 3v12m-5-5 5 5 5-5M5 16v5h14v-5"/></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></>,
  palette: <><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 0 0 18Z" fill="currentColor"/></>,
  spark: <path d="M12 2c0 6-4 10-10 10 6 0 10 4 10 10 0-6 4-10 10-10-6 0-10-4-10-10Z"/>,
  video: <><rect x="3" y="5" width="13" height="14" rx="2"/><path d="m16 10 5-3v10l-5-3"/></>,
  code: <path d="m8 6-6 6 6 6m8-12 6 6-6 6M14 4l-4 16"/>,
  menu: <path d="M4 6h16M4 12h16M4 18h16"/>,
  play: <path d="m9 5 11 7-11 7Z"/>,
  down: <path d="M12 4v16m-6-6 6 6 6-6"/>,
  copy: <><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></>,
  phone: <path d="M8 3H5a2 2 0 0 0-2 2c0 9 7 16 16 16a2 2 0 0 0 2-2v-3l-5-2-2 2a13 13 0 0 1-6-6l2-2-2-5Z"/>,
}
function Icon({ name, size = 18 }: { name: string; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{marks[name]}</svg>
}

const videoActions = { instagram: 'Watch Reel on Instagram', youtube: 'Watch on YouTube', drive: 'Watch on Google Drive' }

const navigation = [
  ['about', 'About'], ['skills', 'Skills'], ['projects', 'Projects'], ['videos', 'Videos'],
  ['internship', 'Internship'], ['education', 'Education'], ['certifications', 'Certifications'], ['contact', 'Contact'],
]
const themes = [['studio', 'Studio'], ['dusk', 'Dusk'], ['citrus', 'Citrus']] as const
type Theme = typeof themes[number][0]

function Sticker({ className, label, children }: { className: string; label: string; children: ReactNode }) {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const drag = useRef<{ x: number; y: number; startX: number; startY: number } | null>(null)
  const move = (x: number, y: number) => setPosition({ x: Math.max(-34, Math.min(34, x)), y: Math.max(-27, Math.min(27, y)) })
  function start(event: PointerEvent<HTMLButtonElement>) {
    if (event.button !== 0) return
    drag.current = { x: event.clientX, y: event.clientY, startX: position.x, startY: position.y }
    event.currentTarget.setPointerCapture(event.pointerId)
  }
  return <button type="button" className={`sticker ${className}`} style={{ translate: `${position.x}px ${position.y}px` }}
    aria-label={`${label} sticker. Use arrow keys to move, Enter to reset.`}
    onPointerDown={start} onPointerMove={e => { const d = drag.current; if (d) move(d.startX + e.clientX - d.x, d.startY + e.clientY - d.y) }}
    onLostPointerCapture={() => { drag.current = null }}
    onKeyDown={e => {
      const step: Record<string, number[]> = { ArrowLeft: [-6, 0], ArrowRight: [6, 0], ArrowUp: [0, -6], ArrowDown: [0, 6] }
      if (step[e.key]) { e.preventDefault(); move(position.x + step[e.key][0], position.y + step[e.key][1]) }
    }} onClick={e => { if (e.detail === 0) move(0, 0) }}>{children}</button>
}

function Camera() {
  return <svg className="camera" viewBox="0 0 390 265" fill="none" aria-hidden="true">
    <g transform="rotate(-8 194 136)" strokeLinejoin="round">
      <path d="M55 95H97l18-30h87l21 30h109a18 18 0 0 1 18 18v102a17 17 0 0 1-17 17H57a19 19 0 0 1-19-19v-99a19 19 0 0 1 17-19Z" fill="#201e1a" transform="translate(9 9)"/>
      <path d="M55 87H97l18-30h87l21 30h109a18 18 0 0 1 18 18v102a17 17 0 0 1-17 17H57a19 19 0 0 1-19-19v-99a19 19 0 0 1 17-19Z" fill="#f9f4e7" stroke="#211f1b" strokeWidth="4"/>
      <path d="M40 129h308v76a18 18 0 0 1-18 18H59a19 19 0 0 1-19-19z" fill="#253d33" stroke="#211f1b" strokeWidth="3.5"/>
      <path d="M46 143h68m-68 10h68m-68 10h68m-68 10h68m-68 10h68m-68 10h68m-68 10h68" stroke="#728677" strokeWidth="1" opacity=".75"/>
      <path d="M304 131h18a14 14 0 0 1 14 14v60a9 9 0 0 1-9 9h-23Z" fill="#182a23"/>
      <path d="M313 149h13m-13 10h13m-13 10h13m-13 10h13m-13 10h13" stroke="#728677" strokeWidth="1.2"/>
      <path d="M58 86v-9h31v9m179 0V74h38v12" fill="#253d33" stroke="#211f1b" strokeWidth="3.5"/>
      <rect x="65" y="101" width="36" height="14" rx="3" fill="#f4cabd" stroke="#211f1b" strokeWidth="2.5"/>
      <path d="M129 73h60m-53 7h45" stroke="#211f1b" strokeWidth="2" strokeLinecap="round"/>
      <circle cx="313" cy="108" r="6" fill="#e87e70" stroke="#211f1b" strokeWidth="2"/>
      <circle cx="197" cy="150" r="80" fill="#1d211e" stroke="#211f1b" strokeWidth="3"/>
      <circle cx="197" cy="150" r="70" fill="#f6efde" stroke="#211f1b" strokeWidth="3"/>
      <circle cx="197" cy="150" r="62" fill="#344c40" stroke="#211f1b" strokeWidth="3"/>
      <circle cx="197" cy="150" r="53" stroke="#a6b4a0" strokeWidth="1.4" strokeDasharray="2 4"/>
      <circle cx="197" cy="150" r="45" fill="#172d28" stroke="#121f1a" strokeWidth="2.5"/>
      <circle cx="197" cy="150" r="34" fill="#244841" stroke="#748b78" strokeWidth="1.5"/>
      <circle cx="197" cy="150" r="21" fill="#132a29"/>
      <path d="M169 143a30 30 0 0 1 31-21" stroke="#a4c2a5" strokeWidth="4" strokeLinecap="round"/>
      <path d="M212 174a29 29 0 0 0 11-12" stroke="#eeaa9d" strokeWidth="3" strokeLinecap="round"/>
      <circle cx="184" cy="137" r="6" fill="#d7e3bd"/>
    </g>
  </svg>
}

function StudioBoard() {
  return <div className="studio-board" aria-label="Illustrated studio board with movable stickers">
    <div className="board-tape" aria-hidden="true"/>
    <div className="board-paper">
      <div className="board-label"><span className="rec-dot"/> THE STUDIO DESK</div>
      <span className="board-index" aria-hidden="true">FIG. 01</span>
      <svg className="board-doodles" viewBox="0 0 470 385" preserveAspectRatio="none" fill="none" aria-hidden="true">
        <path d="M25 204v-22m-11 11h22M412 101v-29m-14 14h28M439 129v-14m-7 7h14M91 325v-17m-8 8h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
        <path d="M60 124c-15 4-19 12-16 28m-6-8 6 9 7-7m337 131c14-4 24-16 26-28m-7 8 7-9 4 10" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
      <Camera/>
      <Sticker className="sticker-star" label="Star">
        <svg viewBox="0 0 112 112" aria-hidden="true"><path d="m56 4 9 21 20-12 1 24 23 1-13 19 13 19-24 1v24L65 89l-9 20-10-20-20 12V77L3 76l13-19L3 38l23-1 1-24 19 12Z" fill="#e5edaa" stroke="#26251e" strokeWidth="1.6"/><path d="M56 28c0 17-10 28-27 28 17 0 27 11 27 28 0-17 11-28 28-28-17 0-28-11-28-28Z" fill="none" stroke="#26251e" strokeWidth="1.8"/></svg>
      </Sticker>
      <Sticker className="sticker-note" label="Make it meaningful"><span>make it<br/>meaningful.</span><i aria-hidden="true"/></Sticker>
      <div className="board-caption" aria-hidden="true">FOCUS <span>◆</span> FRAME <span>◆</span> CREATE</div>
    </div>
  </div>
}

function Section({ id, number, title, children, extra = '' }: { id: string; number: string; title: string; children: ReactNode; extra?: string }) {
  return <section id={id} className={`section-block ${extra}`} aria-labelledby={`${id}-title`}>
    <div className="page-width reveal">
      <p className="section-kicker"><span>{number}</span> / {id === 'videos' ? 'Behind the lens' : id}</p>
      <h2 id={`${id}-title`} className="section-title">{title}</h2>
      {children}
    </div>
  </section>
}
function Placeholder({ children }: { children: ReactNode }) {
  return <p className="placeholder"><span>Placeholder</span>{children}</p>
}
function Action({ label, icon, href, variant = '', download = false, onClick }: {
  label: string; icon: string; href?: string; variant?: string; download?: boolean; onClick?: () => void
}) {
  const body = <>{label}<Icon name={icon}/></>
  return href
    ? <a className={`action ${variant}`} href={href} download={download || undefined}>{body}</a>
    : <button className={`action ${variant}`} type="button" disabled={!onClick} onClick={onClick} title={!onClick ? 'Not provided yet' : undefined}>{body}</button>
}
const asset = (path: string) => !path || /^(?:https?:\/\/|\/)/i.test(path) ? path : `${import.meta.env.BASE_URL}${path}`

export default function App() {
  const [theme, setTheme] = useState<Theme>('studio')
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const [copyStatus, setCopyStatus] = useState('')
  const menuButton = useRef<HTMLButtonElement>(null)
  const { email, github, resume } = p.contact
  const emailLink = email ? `mailto:${email}` : undefined

  useEffect(() => {
    const sections = navigation.map(([id]) => document.getElementById(id)).filter(Boolean)
    const update = () => {
      const line = Math.min(190, window.innerHeight * .32)
      const current = sections.filter(section => section!.getBoundingClientRect().top <= line).at(-1)
      const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 3
      setActive(bottom ? 'contact' : current?.id ?? '')
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target) }
    }), { threshold: .12 })
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el))
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      observer.disconnect()
    }
  }, [])

  async function copyEmail() {
    try { await navigator.clipboard.writeText(email); setCopyStatus('Email copied.') }
    catch { setCopyStatus(`Couldn’t copy. Email: ${email}`) }
  }

  return <div className="portfolio" data-theme={theme}>
    <a href="#main" className="skip-link">Skip to content</a>
    <header className="site-header" onKeyDown={e => { if (e.key === 'Escape' && open) { setOpen(false); menuButton.current?.focus() } }}>
      <div className="page-width header-inner">
        <a href="#top" className="brand" aria-label={`${p.name}, home`} onClick={() => setOpen(false)}><span>{p.initials}<b>.</b></span></a>
        <nav id="section-menu" aria-label="Portfolio sections" className={`site-nav ${open ? 'is-open' : ''}`}>
          {navigation.map(([id, label]) => <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined} onClick={() => setOpen(false)}>{label}</a>)}
        </nav>
        <div className="header-actions">
          <label className="theme-picker"><Icon name="palette" size={16}/><select aria-label="Color theme" value={theme} onChange={e => setTheme(e.target.value as Theme)}>{themes.map(([value, label]) => <option value={value} key={value}>{label}</option>)}</select></label>
          <button ref={menuButton} type="button" className="nav-toggle" aria-label={open ? 'Close section menu' : 'Open section menu'} aria-expanded={open} aria-controls="section-menu" onClick={() => setOpen(!open)}><Icon name="menu"/></button>
        </div>
      </div>
    </header>

    <main id="main" tabIndex={-1}>
      <section className="page-width hero" id="top" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="availability"><span/> OPEN TO DIGITAL MARKETING ROLES</p>
          <p className="hero-intro">Hey, I’m</p>
          <h1 id="hero-title">{p.name}<span>.</span></h1>
          <p className="hero-roles">{p.headline} <i/> MERN development</p>
          <p className="hero-description">{p.intro}</p>
          <div className="flex flex-wrap gap-3">
            <a className="action primary" href="#projects">Explore my work <Icon name="diagonal"/></a>
            <Action label="Resume PDF" icon="download" href={asset(resume)} download variant="resume"/>
          </div>
          {!resume && <p className="hero-note">Resume PDF not attached yet.</p>}
        </div>
        <StudioBoard/>
      </section>
      <div className="desk-strip">
        <div className="page-width strip-inner">
          <span><Icon name="spark"/> DIGITAL MARKETING</span><i>✳</i>
          <span><Icon name="video"/> VIDEO EDITING</span><i>✳</i>
          <span><Icon name="code"/> MERN DEVELOPMENT</span><i>✳</i>
          <span><Icon name="spark"/> {p.degree.toUpperCase()}</span>
        </div>
      </div>

      <Section id="about" number="01" title="A little about me." extra="about-section">
        <div className="grid gap-6 md:grid-cols-[1.35fr_1fr]">
          <p className="about-copy">{p.about}</p>
          <aside className="desk-note"><span>ON THE DESK</span><p>Marketing, video editing, and coding.</p></aside>
        </div>
      </Section>
      <Section id="skills" number="02" title="My toolkit.">
        <div className="card-grid">
          {p.skills.map(({ title, icon, items, note }) => <article key={title} className="desk-card">
            <div className="card-icon"><Icon name={icon} size={24}/></div>
            <h3>{title}</h3><ul className="tags">{items.map(item => <li key={item}>{item}</li>)}</ul>
            {note && <Placeholder>{note}</Placeholder>}
          </article>)}
        </div>
      </Section>
      <Section id="projects" number="03" title="Selected projects." extra="tinted-section">
        <div className="card-grid">
          {p.projects.length ? p.projects.map(project => <article className="desk-card" key={project.title}>
            <div className="card-icon"><Icon name="code" size={24}/></div><h3>{project.title}</h3>
            {project.context && <p><strong>{project.context}</strong></p>}
            <p>{project.description}</p>
            {project.tools?.length ? <ul className="tags mt-4">{project.tools.map(tool => <li key={tool}>{tool}</li>)}</ul> : null}
            {project.url && <a className="action" href={project.url}>View project <Icon name="diagonal"/></a>}
          </article>) : <article className="desk-card empty-card"><div className="card-icon"><Icon name="code" size={24}/></div><Placeholder>Add verified project titles, descriptions, and links.</Placeholder></article>}
        </div>
      </Section>
      <Section id="videos" number="04" title="The video shelf.">
        <div className="card-grid">
          {p.videos.length ? p.videos.map(video => <article className="desk-card video-card" key={video.title}>
            {video.source?.kind === 'file'
              ? <video controls preload="none" playsInline className="video-frame" aria-label={video.title} src={asset(video.source.url)} onError={e => { e.currentTarget.hidden = true; e.currentTarget.nextElementSibling?.removeAttribute('hidden') }}>{video.captions && <track kind="captions" src={asset(video.captions)} srcLang="en" label="English"/>}</video>
              : <div className="video-frame"><Icon name="play" size={30}/></div>}
            <p hidden>Video unavailable. {video.source?.kind === 'file' && <a href={asset(video.source.url)}>Open video file</a>}</p>
            <h3>{video.title}</h3><p>
              {/* <strong>Role:</strong>  */}
            {/* {video.role || 'Not provided'}</p><p><strong>Tools:</strong> {video.tools?.join(', ') || 'Not provided'} */}
            </p>
            {video.source && video.source.kind !== 'file' && <a className="action" href={video.source.url} target="_blank" rel="noreferrer" aria-label={`${videoActions[video.source.kind]}: ${video.title} (opens in a new tab)`}>{videoActions[video.source.kind]} <Icon name="diagonal"/></a>}
            {!video.source && <Placeholder>Add a video file or link.</Placeholder>}
          </article>) : <article className="desk-card video-card empty-card"><div className="video-frame"><Icon name="play" size={30}/></div><Placeholder>Instagram Reels have not been added yet.</Placeholder></article>}
        </div>
      </Section>
      {([
        ['internship', '05', 'Internship.', p.internship, 'Add verified internship details from the resume.'],
        ['education', '06', 'Education.', p.education, 'Add education details from the resume.'],
        ['certifications', '07', 'Certifications.', p.certifications, 'Add verified certification names and issuers.'],
      ] as const).map(([id, number, title, entries, missing]) => <Section key={id} id={id} number={number} title={title} extra={id === 'education' ? '' : 'tinted-section'}>
        {entries.length ? <div className="card-grid">{entries.map(entry => <article key={entry.title} className="desk-card">
          <h3>{entry.title}</h3>
          {(entry.organization || entry.dates || entry.details) && <p>{[entry.organization, entry.dates, entry.details].filter(Boolean).join(' · ')}</p>}
          {entry.highlights?.length ? <ul className="mt-4 list-disc space-y-2 pl-5">{entry.highlights.map(highlight => <li key={highlight}>{highlight}</li>)}</ul> : null}
          {/* {id === 'internship' && !entry.organization && <Placeholder>Internship provider not named in the resume.</Placeholder>} */}
        </article>)}</div> : <Placeholder>{missing}</Placeholder>}
      </Section>)}
      <Section id="contact" number="08" title="Let’s talk." extra="contact-section">
        <p>Based in {p.location}. I’m looking for a digital marketing role.</p>
        <div className="flex flex-wrap gap-3 mt-6">
          <Action label="Email me" icon="mail" href={emailLink} variant="primary"/>
          <Action label="Copy email" icon="copy" onClick={email ? copyEmail : undefined}/>
          {/* <Action label="Call" icon="phone" href={phone ? `tel:${phone}` : undefined}/> */}
          <Action label="GitHub" icon="diagonal" href={github || undefined}/>
          <Action label="Resume PDF" icon="download" href={asset(resume)} download/>
        </div>
        <p role="status">{copyStatus}</p>
        {(!email  || !github || !resume) && <Placeholder>{[!email && 'email', !github && 'GitHub link', !resume && 'resume PDF'].filter(Boolean).join(', ')} — not provided yet.</Placeholder>}
      </Section>
    </main>
    <footer><div className="page-width footer-inner flex-wrap"><span>{p.name}</span>
      <a href="#top">Back to top <Icon name="down"/></a>
    </div></footer>
  </div>
}
