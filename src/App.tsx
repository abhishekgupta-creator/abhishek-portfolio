import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, BarChart3, Blocks,
  BriefcaseBusiness, Check, ChevronDown, Code2, Copy, Database, Download,
  ExternalLink, Github, Linkedin, Mail, Menu, MousePointer2, Sparkles,
  Terminal, X, Zap,
} from 'lucide-react'
import './App.css'

const email = 'Abhishekguptapersonal@gmail.com'
const phone = '+91-9520303338'
const github = 'https://github.com/abhishekgupta-creator'
const linkedin = 'https://www.linkedin.com/in/abhishek-gupta-0901491ba/'

const projects = [
  {
    number: '01', name: 'SeatSync', type: 'Full-stack web application', category: 'SOFTWARE',
    description: 'An employee seating management platform for workspace administrators to manage people, office floors, seat allocations and workspace activity.',
    stack: ['React', 'Supabase', 'PostgreSQL', 'Express', 'Gemini API', 'Vercel'],
    link: 'https://github.com/abhishekgupta-creator/seatsync-workspace',
    demo: 'https://seatsync-workspace.vercel.app',
    image: '/images/seatsync-dashboard.webp',
    accent: 'blue',
    points: ['Multi-floor seating plan and employee management', 'Seat assignment, reassignment and release workflows', 'AI assistant with review and confirmation before actions', 'Supabase authentication and role-aware data access'],
  },
  {
    number: '02', name: 'DataClean Studio', type: 'Python desktop application', category: 'SOFTWARE',
    description: 'A desktop utility designed to make Excel and CSV data preparation approachable, with import, preview, cleaning, transformation and export workflows.',
    stack: ['Python', 'PySide6', 'Pandas', 'OpenPyXL'],
    link: 'https://github.com/abhishekgupta-creator/DataClean-Studio',
    image: '/images/dataclean-home.webp',
    accent: 'violet',
    points: ['Excel and CSV file import', 'Tabular data preview', 'Cleaning and transformation tools', 'Export cleaned data'],
  },
  {
    number: '03', name: 'Image Search Engine', type: 'Web application', category: 'WEB',
    description: 'A responsive image discovery experience built with frontend technologies and API integration.',
    stack: ['HTML', 'CSS', 'JavaScript', 'API'],
    link: 'https://github.com/abhishekgupta-creator/image-search',
    accent: 'cyan',
    points: ['Search interface for image discovery', 'API-powered image results', 'Responsive frontend experience'],
  },
  {
    number: '04', name: 'Nykaa 360', type: 'E-commerce analytics dashboard', category: 'ANALYTICS',
    description: 'An e-commerce analytics project exploring customer retention, repeat purchasing, acquisition channels and category performance.',
    stack: ['Power BI', 'Data Analytics', 'DAX'],
    link: 'https://lnkd.in/p/gudpm3f6',
    accent: 'pink',
    points: ['New vs repeat customer analysis', 'Repeat rates and city-level retention', 'Acquisition channel and CAC analysis', 'Welcome offer and category performance'],
  },
  {
    number: '05', name: 'Sales Analysis Dashboard', type: 'Business intelligence dashboard', category: 'ANALYTICS',
    description: 'A Power BI dashboard that brings sales, quantity, transaction and customer insights together for business analysis.',
    stack: ['Power BI', 'Data Modeling', 'DAX', 'Excel'],
    link: 'https://lnkd.in/p/gVdbtRxb',
    accent: 'orange',
    points: ['Sales, quantity and transaction KPIs', 'City, brand and payment analysis', 'Customer ratings and trend exploration'],
  },
]

const skillGroups = [
  { title: 'Programming', icon: Code2, items: ['Python', 'JavaScript', 'SQL'] },
  { title: 'Data Analytics', icon: BarChart3, items: ['Pandas', 'NumPy', 'Excel', 'Power BI'] },
  { title: 'Web Development', icon: Blocks, items: ['HTML', 'CSS', 'React'] },
  { title: 'Tools & Platforms', icon: Terminal, items: ['Git', 'GitHub', 'VS Code', 'MySQL'] },
  { title: 'Computer Science', icon: Database, items: ['DSA', 'OOP', 'DBMS', 'Operating Systems', 'Computer Networks'] },
]

const certifications = [
  { title: 'Microsoft Excel', date: 'June 2026', issuer: 'Certificate link supplied by Abhishek', href: 'https://drive.google.com/file/d/1B0uZbc-fekJBTD0F3QkkLvGibBgOXtO_/view', icon: BarChart3 },
  { title: 'Microsoft Power BI', date: 'November 2026', issuer: 'Certificate link supplied by Abhishek', href: 'https://drive.google.com/file/d/1wE5ak7rehsoTAPG-iCVWzNZKrtzvMbze/view', icon: BarChart3 },
  { title: 'AI Powered Python', date: 'November 2026', issuer: 'Certificate link supplied by Abhishek', href: 'https://drive.google.com/file/d/1NAMk-b-feie8pO1zbGVidLJ5fmpPPF2M/view', icon: Code2 },
  { title: 'Deloitte Data Analytics Job Simulation', date: 'July 2026', issuer: 'Deloitte', href: 'https://drive.google.com/file/d/1J7jWJ8ZzB_qlKV8b-UuZM-jCasAVRzHJ/view', icon: BriefcaseBusiness },
]

function OrbitalScene() {
  const reduceMotion = useReducedMotion()
  return (
    <div className="orbital-scene" aria-hidden="true">
      <div className="orbital-grid" />
      <motion.div className="orbit orbit-one" animate={reduceMotion ? {} : { rotate: 360 }} transition={{ duration: 32, repeat: Infinity, ease: 'linear' }}>
        <span className="orbit-node node-one" /><span className="orbit-node node-two" />
      </motion.div>
      <motion.div className="orbit orbit-two" animate={reduceMotion ? {} : { rotate: -360 }} transition={{ duration: 46, repeat: Infinity, ease: 'linear' }}>
        <span className="orbit-node node-three" />
      </motion.div>
      <motion.div className="core-object" animate={reduceMotion ? {} : { y: [0, -13, 0], rotateX: [0, 7, 0], rotateY: [0, -9, 0] }} transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}>
        <div className="core-inner"><span>AG</span><small>CREATIVE SYSTEMS</small></div>
        <div className="core-ring" />
      </motion.div>
      <div className="scene-label label-top"><span className="pulse-dot" /> SYSTEM ONLINE</div>
      <div className="scene-label label-bottom">BUILD · EXPLORE · CREATE</div>
      <div className="scene-cross cross-one">✳</div><div className="scene-cross cross-two">✧</div>
      <div className="scene-chip chip-one"><Code2 size={15} /> &lt;/&gt;</div>
      <div className="scene-chip chip-two"><Database size={15} /> DATA</div>
    </div>
  )
}

function BootScreen({ onFinish }: { onFinish: () => void }) {
  const [line, setLine] = useState(0)
  const lines = ['Loading core systems', 'Initializing 3D environment', 'Loading selected projects', 'Connecting developer profile']
  useEffect(() => {
    const timers = lines.map((_, i) => window.setTimeout(() => setLine(i + 1), 370 * (i + 1)))
    const done = window.setTimeout(onFinish, 1900)
    return () => { timers.forEach(window.clearTimeout); window.clearTimeout(done) }
  }, [onFinish])
  return (
    <motion.div className="boot-screen" initial={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: .55 }}>
      <div className="boot-brand"><span>AG.</span><small>PERSONAL DEVELOPER PORTFOLIO</small></div>
      <div className="boot-terminal">
        <div className="terminal-head"><span /><span /><span /><small>AG_BOOT_SEQUENCE</small></div>
        <p className="terminal-command">INITIALIZING ABHISHEK.PORTFOLIO...</p>
        {lines.map((item, i) => <p className={i < line ? 'terminal-line done' : 'terminal-line'} key={item}>{i < line ? '✓' : '·'} {item}</p>)}
        <div className="boot-progress"><span style={{ width: `${line / lines.length * 100}%` }} /></div>
      </div>
      <button className="skip-boot" onClick={onFinish}>Skip intro <ArrowRight size={15} /></button>
    </motion.div>
  )
}

function Navbar() {
  const [open, setOpen] = useState(false)
  const links = [['About', '#about'], ['Skills', '#skills'], ['Experience', '#experience'], ['Projects', '#projects'], ['Certificates', '#certifications']]
  return (
    <header className="navbar-wrap">
      <nav className="navbar">
        <a className="brand" href="#home" aria-label="AG home"><span>AG.</span><small>ABHISHEK GUPTA</small></a>
        <div className={`nav-links ${open ? 'nav-open' : ''}`}>
          {links.map(([label, href]) => <a key={label} href={href} onClick={() => setOpen(false)}>{label}</a>)}
          <a className="nav-contact" href="#contact" onClick={() => setOpen(false)}>Let's talk <ArrowUpRight size={14} /></a>
        </div>
        <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? 'Close navigation' : 'Open navigation'}>{open ? <X /> : <Menu />}</button>
      </nav>
    </header>
  )
}

function SectionHeading({ eyebrow, title, note }: { eyebrow: string; title: string; note?: string }) {
  return <div className="section-heading"><div><span className="eyebrow">{eyebrow}</span><h2>{title}</h2></div>{note && <p>{note}</p>}</div>
}

function ProjectVisual({ project, index }: { project: typeof projects[number]; index: number }) {
  const [imageFailed, setImageFailed] = useState(false)
  if (project.image && !imageFailed) return <img className="project-image" src={project.image} alt={`${project.name} application preview`} loading="lazy" onError={() => setImageFailed(true)} />
  const Icon = index === 2 ? MousePointer2 : index === 3 ? BarChart3 : Database
  return <div className={`project-art art-${project.accent}`}>
    <div className="art-window"><div className="art-toolbar"><i /><i /><i /><span>{project.name.toLowerCase().replaceAll(' ', '-')}</span></div>
      <div className="art-content"><div className="art-sidebar"><b /><b /><b /><b /></div><div className="art-main"><div className="art-title-line" /><div className="art-stats"><i /><i /><i /></div><div className="art-chart"><span /><span /><span /><span /><span /><span /><span /></div></div></div>
    </div><div className="art-floating-icon"><Icon size={28} /></div><span className="art-caption">PROJECT / {project.number}</span>
  </div>
}

function ProjectCard({ project, index, onSelect }: { project: typeof projects[number]; index: number; onSelect: () => void }) {
  return <motion.article className={`project-card project-${project.accent}`} whileHover={{ y: -8, rotateX: 1.5 }} transition={{ type: 'spring', stiffness: 210, damping: 20 }}>
    <button className="project-preview-button" onClick={onSelect} aria-label={`View ${project.name} details`}><ProjectVisual project={project} index={index} /><span className="project-open"><ArrowUpRight size={18} /></span></button>
    <div className="project-meta"><span>{project.category}</span><span>{project.number} / 05</span></div>
    <h3>{project.name}</h3><p>{project.description}</p>
    <div className="tag-list">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div>
    <button className="text-link" onClick={onSelect}>Explore project <ArrowRight size={15} /></button>
  </motion.article>
}

function ProjectDialog({ project, onClose }: { project: typeof projects[number] | null; onClose: () => void }) {
  useEffect(() => {
    if (!project) return
    const key = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose() }
    window.addEventListener('keydown', key)
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', key); document.body.style.overflow = '' }
  }, [project, onClose])
  return <AnimatePresence>{project && <motion.div className="dialog-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={onClose}>
    <motion.div className="project-dialog" role="dialog" aria-modal="true" aria-labelledby="dialog-title" initial={{ y: 28, scale: .97 }} animate={{ y: 0, scale: 1 }} exit={{ y: 18, scale: .98 }} onMouseDown={e => e.stopPropagation()}>
      <button className="dialog-close" onClick={onClose} aria-label="Close project details"><X /></button>
      <span className="eyebrow">PROJECT / {project.number}</span><h2 id="dialog-title">{project.name}</h2><p>{project.description}</p>
      <div className="dialog-points">{project.points.map(point => <div key={point}><Check size={16} />{point}</div>)}</div>
      <div className="tag-list">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div>
      <div className="dialog-actions"><a className="button button-primary" href={project.link} target="_blank" rel="noreferrer">Open project <Github size={16} /></a>{project.demo && <a className="button button-secondary" href={project.demo} target="_blank" rel="noreferrer">Live demo <ExternalLink size={16} /></a>}</div>
    </motion.div>
  </motion.div>}</AnimatePresence>
}

function App() {
  const [booting, setBooting] = useState(true)
  const [selectedProject, setSelectedProject] = useState<typeof projects[number] | null>(null)
  const [copied, setCopied] = useState(false)
  const finishBoot = () => setBooting(false)
  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(email); setCopied(true); window.setTimeout(() => setCopied(false), 1800) }
    catch { window.location.href = `mailto:${email}` }
  }
  return <>
    <AnimatePresence>{booting && <BootScreen onFinish={finishBoot} />}</AnimatePresence>
    <div className="site-shell">
      <Navbar />
      <main>
        <section className="hero section-container" id="home">
          <div className="hero-copy">
            <div className="availability"><span className="pulse-dot" /> OPEN TO SOFTWARE & DATA OPPORTUNITIES</div>
            <p className="hero-overline">HELLO, I'M ABHISHEK GUPTA</p>
            <h1>Turning ideas into <span>intelligent</span> digital experiences.</h1>
            <p className="hero-description">Software developer, Python enthusiast and data analyst building practical solutions through code, curiosity and thoughtful design.</p>
            <div className="hero-roles"><span>SOFTWARE DEVELOPER</span><i /> <span>PYTHON DEVELOPER</span><i /> <span>DATA ANALYST</span></div>
            <div className="hero-actions"><a href="#projects" className="button button-primary">Explore my work <ArrowUpRight size={17} /></a><a href="#contact" className="button button-secondary">Let's connect <ArrowDownRight size={17} /></a></div>
            <div className="hero-socials"><a href={github} target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a><a href={linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn</a><span>Gurugram, India</span></div>
          </div>
          <OrbitalScene />
          <a href="#about" className="scroll-cue"><span>SCROLL TO EXPLORE</span><ArrowDown size={14} /></a>
          <div className="hero-index">PORTFOLIO / 2026</div>
        </section>

        <section className="about-section section-container" id="about">
          <SectionHeading eyebrow="A LITTLE ABOUT ME" title="Curiosity, code & continuous growth." note="A little context behind the work." />
          <div className="about-grid"><div className="about-mark"><span>AG.</span><small>COMPUTER SCIENCE<br />ENGINEERING</small><div className="mark-orbit" /></div>
            <div className="about-copy"><p className="lead">I'm a Computer Science graduate who enjoys turning ideas into useful, well-structured digital products.</p><p>My journey started with an interest in how technology works. Since then, I've explored software development, Python, data analytics and AI workflows — learning by building projects and solving practical problems.</p><p>I value clear thinking, reliable implementation and the habit of continuously learning something new.</p><div className="about-facts"><div><strong>2022–2026</strong><span>B.Tech · Computer Science</span></div><div><strong>7.19 / 10</strong><span>Graduation CGPA</span></div><div><strong>Gurugram</strong><span>Haryana, India</span></div></div></div>
          </div>
        </section>

        <section className="skills-section section-container" id="skills">
          <SectionHeading eyebrow="MY TOOLKIT" title="Skills I use to build & analyse." note="A practical mix of programming, analytics and core computer science." />
          <div className="skills-grid">{skillGroups.map((group, i) => { const Icon = group.icon; return <motion.div className="skill-card" key={group.title} whileHover={{ y: -5 }}><div className="skill-card-head"><span className="skill-icon"><Icon size={19} /></span><span>0{i + 1}</span></div><h3>{group.title}</h3><div className="skill-pills">{group.items.map(item => <span key={item}>{item}</span>)}</div></motion.div> })}</div>
        </section>

        <section className="experience-section section-container" id="experience">
          <SectionHeading eyebrow="EXPERIENCE" title="Learning through real-world workflows." note="A foundation in AI data quality and model evaluation." />
          <article className="experience-card"><div className="experience-date">MAR 2026 — JUN 2026</div><div className="experience-main"><div className="experience-title"><div><span className="eyebrow">INTERNSHIP</span><h3>LLM Post-Training Intern</h3><p>Ethara AI · MultiMango Platform</p></div><span className="experience-symbol"><Sparkles /></span></div><p>Contributed to data preparation, annotation review and quality checks supporting AI model evaluation and LLM post-training workflows.</p><div className="tag-list"><span>Image annotation</span><span>Frame-level video annotation</span><span>Text data labeling</span><span>Dataset validation</span><span>Quality review</span></div></div></article>
        </section>

        <section className="projects-section section-container" id="projects">
          <SectionHeading eyebrow="SELECTED WORK" title="Projects built with purpose." note="A selection of software products and analytical work." />
          <div className="project-grid">{projects.map((project, i) => <ProjectCard key={project.name} project={project} index={i} onSelect={() => setSelectedProject(project)} />)}</div>
        </section>

        <section className="cert-section section-container" id="certifications">
          <SectionHeading eyebrow="CONTINUOUS LEARNING" title="Certifications & milestones." note="Selected learning credentials." />
          <div className="cert-grid">{certifications.map((cert, i) => { const Icon = cert.icon; return <a className="cert-card" key={cert.title} href={cert.href} target="_blank" rel="noreferrer"><span className="cert-number">0{i + 1}</span><span className="cert-icon"><Icon size={19} /></span><div><h3>{cert.title}</h3><p>{cert.issuer} <span>·</span> {cert.date}</p></div><ArrowUpRight size={17} className="cert-arrow" /></a> })}</div>
          <p className="cert-footnote">Certificate documents open from the links provided. Issuer and credential details can be refined after document verification.</p>
        </section>

        <section className="github-section section-container" id="github">
          <div className="github-panel"><div><span className="eyebrow">OPEN SOURCE & PRACTICE</span><h2>More code. More learning. <span>Always building.</span></h2><p>Explore my repositories, project source code and development journey on GitHub.</p><a className="button button-primary" href={github} target="_blank" rel="noreferrer">Visit GitHub <ArrowUpRight size={16} /></a></div><div className="github-graphic"><Github size={92} strokeWidth={1} /><div className="github-orbit" /><span>BUILD IN PUBLIC</span></div></div>
        </section>

        <section className="resume-section section-container" id="resume">
          <SectionHeading eyebrow="MY RESUME" title="The details behind the projects." note="Choose the profile most relevant to the opportunity." />
          <div className="resume-grid"><article className="resume-card"><span className="resume-icon"><Code2 /></span><div><span className="eyebrow">01 / ENGINEERING</span><h3>Software Developer</h3><p>Software development, Python, programming fundamentals and project experience.</p></div><a href="mailto:Abhishekguptapersonal@gmail.com?subject=Software%20Developer%20Resume%20Request">Request PDF <ArrowUpRight size={16} /></a></article><article className="resume-card"><span className="resume-icon"><BarChart3 /></span><div><span className="eyebrow">02 / ANALYTICS</span><h3>Data Analyst</h3><p>SQL, Excel, Power BI, data preparation and analytical project experience.</p></div><a href="mailto:Abhishekguptapersonal@gmail.com?subject=Data%20Analyst%20Resume%20Request">Request PDF <ArrowUpRight size={16} /></a></article></div>
          <p className="resume-note">PDF files have not been added yet. These buttons let recruiters request the relevant version by email.</p>
        </section>

        <section className="contact-section section-container" id="contact">
          <div className="contact-panel"><div className="contact-orb" /><span className="eyebrow">HAVE A ROLE OR AN IDEA?</span><h2>Let's build something <span>meaningful.</span></h2><p>I'm open to conversations around software development, Python and data analytics opportunities.</p><div className="contact-actions"><a href={`mailto:${email}?subject=Opportunity%20for%20Abhishek%20Gupta`} className="button button-primary"><Mail size={17} /> Email me</a><a href={`https://wa.me/919520303338?text=${encodeURIComponent('Hi Abhishek, I visited your portfolio.')}`} target="_blank" rel="noreferrer" className="button button-secondary">WhatsApp <ArrowUpRight size={16} /></a></div><button className="copy-email" onClick={copyEmail}>{copied ? <Check size={14} /> : <Copy size={14} />}{copied ? 'Email copied' : email}</button></div>
        </section>
      </main>
      <footer className="footer section-container"><a className="footer-brand" href="#home">AG.</a><div><p>Building the future, one line of code at a time.</p><span>© {new Date().getFullYear()} Abhishek Gupta. Crafted with curiosity.</span></div><div className="footer-links"><a href={github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github /></a><a href={linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin /></a><a href="#home" aria-label="Back to top"><ArrowUpRight /></a></div></footer>
    </div>
    <ProjectDialog project={selectedProject} onClose={() => setSelectedProject(null)} />
  </>
}

export default App