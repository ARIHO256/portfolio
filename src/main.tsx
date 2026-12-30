import { createRoot } from 'react-dom/client'
import { lazy, Suspense, useRef, useState } from 'react'
import { ArrowDown, ArrowUp, ArrowUpRight, Copy, FileText, Github, Minus, Plus, ZoomIn, Mail, Menu, Moon, Sun, X } from 'lucide-react'
import '@fontsource/ubuntu-mono/latin-400.css'
import '@fontsource/ubuntu-mono/latin-700.css'
import portrait from '../FB_IMG_1793426884001.jpg'
import formal from '../FB_IMG_1793426826793.jpg'
import outdoors from '../IMG-20250721-WA0006.jpg'
import { projects, skills, type Project } from './projects'
import './style.css'

const github = 'https://github.com/ARIHO256'
const email = 'nowamaaniariho@gmail.com'
const sections = ['About', 'Projects', 'Skills', 'Experience', 'Education', 'Contact']

const PdfPages = lazy(() => import('./PdfPages').catch(() => ({
  default: () => <p>Preview unavailable. Please refresh and try again.</p>,
})))

function CvViewer() {
  const dialog = useRef<HTMLDialogElement>(null)
  const [zoom, setZoom] = useState(100)
  const [visible, setVisible] = useState(false)

  return <>
    <button className="button" aria-haspopup="dialog" onClick={() => {
      dialog.current?.showModal()
      setZoom(100)
      setVisible(true)
    }}>View CV <FileText/></button>
    <dialog ref={dialog} aria-labelledby="cv-title" onClose={() => setVisible(false)}>
      <div className="cv-tools">
        <strong id="cv-title">My CV</strong>
        <button disabled={zoom === 100} aria-label="Zoom out" onClick={() => setZoom(zoom - 25)}><Minus/></button>
        <output aria-label="Zoom level">{zoom}%</output>
        <button disabled={zoom === 250} aria-label="Zoom in" onClick={() => setZoom(zoom + 25)}><Plus/></button>
        <button aria-label="Close CV" onClick={() => dialog.current?.close()}><X/></button>
      </div>
      {visible && <Suspense fallback={<p role="status">Loading CV…</p>}>
        <PdfPages zoom={zoom}/>
      </Suspense>}
    </dialog>
  </>
}

function Header() {
  const [open, setOpen] = useState(false)
  const menu = useRef<HTMLButtonElement>(null)
  const [light, setLight] = useState(document.documentElement.dataset.theme === 'light')

  function toggleTheme() {
    const theme = light ? 'dark' : 'light'
    document.documentElement.dataset.theme = theme
    setLight(!light)
    try { localStorage.setItem('theme', theme) } catch { /* Storage may be disabled. */ }
  }

  return <header onKeyDown={event => {
    if (event.key === 'Escape' && open) {
      setOpen(false)
      menu.current?.focus()
    }
  }} onBlur={event => {
    if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
  }}>
    <a className="logo" href="#home" aria-label="Ariho Nowamaani home" onClick={() => setOpen(false)}>
      <img src={portrait} alt="" width="44" height="44"/>
    </a>
    <button className="menu" ref={menu} aria-controls="navigation" aria-expanded={open} aria-label="Toggle navigation" onClick={() => setOpen(!open)}>
      {open ? <X/> : <Menu/>}
    </button>
    <nav id="navigation" className={open ? 'open' : ''}>
      {sections.map(label => <a key={label} href={'#' + label.toLowerCase()} onClick={() => setOpen(false)}>{label}</a>)}
    </nav>
    <button aria-label={'Switch to ' + (light ? 'dark' : 'light') + ' theme'} onClick={toggleTheme}>
      {light ? <Moon/> : <Sun/>}
    </button>
    <CvViewer/>
  </header>
}

function Hero() {
  return <section id="about" className="hero" aria-label="Introduction">
    <div>
      <div className="label">Full-Stack Software Engineer</div>
      <h1>Ariho Nowamaani</h1>
      <p>I’m based in Kampala, Uganda. At EVZone Group Africa, I built shopping interfaces in React and TypeScript and worked on backend services in Python and Django.</p>
      <div className="actions">
        <a className="button primary" href="#projects">View projects <ArrowDown/></a>

        <a href={github}><Github/> GitHub</a>
        <a href={'mailto:' + email}><Mail/> Email me</a>
      </div>
    </div>
    <figure>
      <img src={portrait} alt="Ariho Nowamaani" width="1080" height="1080" fetchPriority="high"/>
    </figure>
  </section>
}

function ItemList({items}: {items: string[]}) {
  return <p className="items">{items.join(', ')}</p>
}

function Skills() {
  return (
    <section id="skills" className="split">
      <h2>Technical skills</h2>
      <div>{skills.map(([title, ...items]) => <div className="skill" key={title}>
        <h3>{title}</h3><ItemList items={items}/>
      </div>)}</div>
    </section>
  )
}

function Screenshot({src, name}: {src: string, name: string}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [failed, setFailed] = useState(false)
  if (failed) return <small>Screenshot unavailable</small>
  return <>
    <button className="preview" aria-label={'Enlarge ' + name + ' screenshot'} onClick={() => dialog.current?.showModal()}>
      <img src={src} loading="lazy" width="1366" height="850" alt={name + ' homepage'} onError={() => setFailed(true)}/>
      <ZoomIn/>
    </button>
    <dialog ref={dialog} className="screenshot" aria-label={name + ' screenshot'}>
      <div className="cv-tools">
        <strong>{name}</strong>
        <button aria-label="Close screenshot" onClick={() => dialog.current?.close()}><X/></button>
      </div>
      <img src={src} alt={name + ' homepage with search and product categories'}/>
    </dialog>
  </>
}

function ProjectRow({project}: {project: Project}) {
  const {name, summary, stack, screenshot, links, detail, notes, source} = project
  return <article className="project">
    <div className="project-title">
      <h3>{name}</h3>
      <small>{stack.join(' · ')}</small>
    </div>
    <div>
      <p>{summary}</p>
      <div className="links">{links.map(([label, url]) =>
        <a key={url} href={url}>{label} <ArrowUpRight/></a>)}</div>
    </div>
    {screenshot && <Screenshot src={screenshot} name={name}/>}
    <details>
      <summary>{detail}</summary>
      {notes?.map(note => <p key={note}>{note}</p>)}
      {source?.map(({label, description, href}) =>
        <div className="source" key={href}>
          <a href={href}>{label} <ArrowUpRight/></a>
          <p>{description}</p>
        </div>)}
    </details>
  </article>
}

function Work() {
  return <section id="projects">
    <h2 id="work">Selected work</h2>
    {projects.map(project => <ProjectRow project={project} key={project.name}/>)}
    <p className="focus"><strong>Other interests</strong> I’m exploring patient records and appointment scheduling in MyDoctor HealthOS with Django REST Framework, React and PostgreSQL. I also build Android interfaces with Flutter.</p>
  </section>
}

function Background() {
  return <>
    <section id="experience" className="split">
      <h2>Experience</h2>
      <div>
        <div className="label">2024 – 2026</div>
        <h3>Software Engineer · EVZone Group Africa</h3>
        <p>I joined the engineering team while studying at Bugema University. I maintained web applications, investigated bug reports, tested fixes and helped deploy updates.</p>
      </div>
    </section>
    <section id="education" className="split">
      <h2>Education</h2>
      <div>
        <div className="label">Graduated November 2026</div>
        <h3>BSc in Software Engineering</h3>
        <p>Bugema University · 2022 – 2026</p>
        <h4>Cisco Networking Academy certifications</h4>
        <ItemList items={['Introduction to Python Programming', 'Linux Essentials', 'Networking Fundamentals']}/>
      </div>
    </section>
  </>
}

function Contact() {
  const [status, setStatus] = useState('')
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email)
      setStatus('Email copied')
    } catch {
      setStatus('Select the address to copy it manually.')
    }
  }

  return <section id="contact">
    <div>
      <h2>Contact</h2>
      <p>I’m interested in full-stack, backend and frontend engineering roles, as well as junior Android development opportunities.</p>
      <div className="address">
        <a className="email" href={'mailto:' + email}>{email}</a>
        <button aria-label="Copy email address" title="Copy email address" onClick={copyEmail}><Copy/></button>
        <small role="status">{status}</small>
      </div>
    </div>
    <div className="photos">
      <img src={formal} loading="lazy" alt="Ariho in a cream sweater" width="1074" height="1611"/>
      <img src={outdoors} loading="lazy" alt="Ariho on a tree-lined path" width="810" height="1080"/>
    </div>
  </section>
}

function App() {
  return <div id="home">
    <a className="skip" href="#main">Skip to content</a>
    <Header/>
    <main id="main">
      <Hero/>
      <Work/>
      <Skills/>
      <div className="background"><Background/></div>
      <Contact/>
    </main>
    <footer>
      <small>© {new Date().getFullYear()} Ariho Nowamaani</small>

      <a href="#home">Back to top <ArrowUp/></a>
    </footer>
  </div>
}

createRoot(document.getElementById('root')!).render(<App/>)
