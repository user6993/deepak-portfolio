import { useEffect, useState, type FormEvent, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, BrainCircuit,
  Check, ChevronDown, Code2, Download, ExternalLink, Github, GraduationCap,
  Layers3, Mail, Menu, Network, Sparkles, Terminal, X,
} from 'lucide-react'
import { education, profile, projects, roles, skillGroups, type Project } from './data/portfolio'

const navigation = [
  ['Home', 'home'],
  ['About', 'about'],
  ['Skills', 'skills'],
  ['Projects', 'projects'],
  ['Experience', 'experience'],
  ['Achievements', 'achievements'],
  ['Contact', 'contact'],
] as const

const iconMap = {
  code: Code2,
  brain: BrainCircuit,
  network: Network,
  layers: Layers3,
  terminal: Terminal,
  sparkles: Sparkles,
}

function SectionHeading({ eyebrow, title, children }: { eyebrow: string; title: ReactNode; children?: ReactNode }) {
  return (
    <div className="section-heading">
      <span className="eyebrow"><span className="eyebrow-dot" />{eyebrow}</span>
      <h2>{title}</h2>
      {children && <p>{children}</p>}
    </div>
  )
}

function Navigation({ activeSection }: { activeSection: string }) {
  const [menuOpen, setMenuOpen] = useState(false)
  return (
    <header className="site-header">
      <div className="nav-shell">
        <a className="brand" href="#home" aria-label="Deepak Yadav home">
          <span className="brand-mark">d<span>.</span></span>
          <span>deepak<span className="brand-muted">.yadav</span></span>
        </a>
        <nav className={`nav-links ${menuOpen ? 'nav-open' : ''}`} aria-label="Main navigation">
          {navigation.map(([label, id]) => (
            <a
              key={id}
              href={`#${id}`}
              className={activeSection === id ? 'nav-link active' : 'nav-link'}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </a>
          ))}
          <a className="nav-resume mobile-resume" href="/Deepak_Yadav_AI_ML_Resume.pdf" download onClick={() => setMenuOpen(false)}>
            <Download size={14} /> Resume
          </a>
        </nav>
        <a className="nav-resume desktop-resume" href="/Deepak_Yadav_AI_ML_Resume.pdf" download>
          <Download size={14} /> <span>Resume</span>
        </a>
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>
    </header>
  )
}

function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)
  useEffect(() => {
    const timer = window.setInterval(() => setRoleIndex((value) => (value + 1) % roles.length), 2800)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <section className="hero section-wrap" id="home">
      <div className="hero-grid" />
      <div className="hero-glow hero-glow-one" />
      <div className="hero-glow hero-glow-two" />
      <motion.div
        className="hero-copy"
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
      >
        <div className="availability"><span /> Open to internship opportunities</div>
        <p className="hero-greeting">HELLO, I’M</p>
        <h1>Deepak <span>Yadav.</span></h1>
        <div className="hero-role" aria-live="polite">
          <span className="role-prefix">/</span>
          <AnimatePresence mode="wait">
            <motion.span
              key={roles[roleIndex]}
              initial={{ opacity: 0, y: 9 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -9 }}
              transition={{ duration: 0.24 }}
            >
              {roles[roleIndex]}
            </motion.span>
          </AnimatePresence>
        </div>
        <p className="hero-description">{profile.intro}</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">Explore my work <ArrowDownRight size={17} /></a>
          <a className="button button-outline" href="/Deepak_Yadav_AI_ML_Resume.pdf" download><Download size={15} /> Download resume</a>
          <a className="button button-quiet" href="#contact">Contact me <ArrowUpRight size={16} /></a>
        </div>
        <div className="hero-socials" aria-label="Social profiles">
          <span className="social-label">FIND ME ON</span>
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17} /></a>
        </div>
      </motion.div>

      <motion.div
        className="hero-art"
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.15 }}
        aria-label="Abstract code and neural network illustration"
        role="img"
      >
        <div className="art-orbit orbit-outer" />
        <div className="art-orbit orbit-inner" />
        <div className="orbit-node node-top"><BrainCircuit size={17} /></div>
        <div className="orbit-node node-left"><Code2 size={16} /></div>
        <div className="orbit-node node-right"><Sparkles size={16} /></div>
        <div className="code-window">
          <div className="code-window-top"><span /><span /><span /><i>deepak.py</i></div>
          <div className="code-lines" aria-hidden="true">
            <span><b>01</b><em>class</em> <strong>IntelligentSolutions</strong>:</span>
            <span><b>02</b>&nbsp;&nbsp;<em>def</em> <strong>build</strong>(<i>self</i>):</span>
            <span><b>03</b>&nbsp;&nbsp;&nbsp;&nbsp;ideas = <u>"curiosity"</u></span>
            <span><b>04</b>&nbsp;&nbsp;&nbsp;&nbsp;skills = [<u>"AI"</u>, <u>"ML"</u>]</span>
            <span><b>05</b>&nbsp;&nbsp;&nbsp;&nbsp;<em>return</em> <strong>ideas</strong> + skills</span>
            <span><b>06</b></span>
            <span className="code-cursor"><b>07</b>&nbsp;&nbsp;▌</span>
          </div>
          <div className="code-window-footer"><span><span className="status-pulse" /> READY TO BUILD</span><span>PYTHON&nbsp; · &nbsp;AI/ML</span></div>
        </div>
        <div className="art-caption"><span className="caption-line" /> Learning. Building. Iterating.</div>
      </motion.div>
      <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={14} /></a>
    </section>
  )
}

function About() {
  const facts = [
    { label: 'DEGREE', value: 'B.Tech CSE (AI & ML)', icon: GraduationCap },
    { label: 'UNIVERSITY', value: 'AKTU', icon: Layers3 },
    { label: 'GRADUATION', value: '2028', icon: ArrowDownRight },
    { label: 'SPECIALIZATION', value: 'Artificial Intelligence & ML', icon: BrainCircuit },
  ]
  return (
    <section className="section-wrap section-block" id="about">
      <SectionHeading eyebrow="A LITTLE ABOUT ME" title={<>Curiosity meets <span className="accent-text">engineering.</span></>} />
      <div className="about-layout">
        <div className="about-copy">
          <p className="about-lead">I’m a Computer Science Engineering student focused on building a strong foundation in artificial intelligence and machine learning.</p>
          <p>I enjoy writing Python, exploring how intelligent systems work, and turning ideas into practical software. My learning journey spans machine learning, deep learning, natural language processing, and the fast-moving world of generative AI.</p>
          <p>As I grow, I’m looking to contribute to thoughtful engineering teams, work on real-world problems, and keep building the skills to become an AI/ML engineer.</p>
          <div className="education-card">
            <div className="education-icon"><GraduationCap size={19} /></div>
            <div>
              <span className="mini-label">CURRENTLY STUDYING</span>
              <h3>{education.degree}</h3>
              <p>{education.institution} <span>·</span> {education.years}</p>
              <p className="university-name">{education.university}</p>
            </div>
            <div className="cgpa"><strong>{education.cgpa}</strong><span>CGPA / 10</span></div>
          </div>
        </div>
        <div className="fact-grid">
          {facts.map(({ label, value, icon: Icon }, index) => (
            <motion.div
              className="fact-card"
              key={label}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: index * 0.08 }}
            >
              <div className="fact-icon"><Icon size={17} /></div>
              <span className="mini-label">{label}</span>
              <strong>{value}</strong>
            </motion.div>
          ))}
          <div className="fact-note"><Sparkles size={15} /><span>Always learning, always building.</span></div>
        </div>
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section className="section-wrap section-block" id="skills">
      <SectionHeading
        eyebrow="MY TOOLKIT"
        title={<>Skills I’m <span className="accent-text">building with.</span></>}
        children="A growing set of tools and concepts I use, study, and explore."
      />
      <div className="skills-grid">
        {skillGroups.map((group, index) => {
          const Icon = iconMap[group.icon as keyof typeof iconMap]
          return (
            <motion.article
              className="skill-card"
              key={group.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: (index % 3) * 0.08 }}
            >
              <div className="skill-card-heading"><div className="skill-icon"><Icon size={18} /></div><h3>{group.title}</h3></div>
              <div className="skill-tags">{group.skills.map((skill) => <span className="skill-tag" key={skill}>{skill}</span>)}</div>
            </motion.article>
          )
        })}
      </div>
      <div className="skills-footnote"><span className="status-pulse" /> Skills are a journey, not a score. <span>No percentages. Just practice.</span></div>
    </section>
  )
}

function ProjectVisual({ type }: { type: Project['visual'] }) {
  if (type === 'health') {
    return (
      <div className="project-visual visual-health">
        <div className="health-orb"><BrainCircuit size={39} strokeWidth={1.2} /></div>
        <div className="visual-float health-label"><span>MODEL INSIGHT</span><strong>Pattern detected</strong><i><span /></i></div>
        <div className="visual-float health-stat"><span>INPUT PARAMETERS</span><strong>••••••••</strong><span className="stat-mini-line" /></div>
        <div className="visual-grid-dots" />
      </div>
    )
  }
  if (type === 'coach') {
    return (
      <div className="project-visual visual-coach">
        <div className="coach-document"><div className="doc-top"><span /> RESUME ANALYSIS</div><div className="doc-lines"><i /><i /><i /><i /><i /></div><div className="doc-match"><span>SKILL MATCH</span><b>↗</b></div></div>
        <div className="coach-score"><span>ROLE FIT</span><div className="score-ring"><strong>AI</strong></div><i /></div>
        <div className="coach-connect"><span /><span /><span /></div>
      </div>
    )
  }
  return (
    <div className="project-visual visual-sentiment">
      <div className="sentiment-lines"><span>text = <i>"A little progress adds up."</i></span><span>tokens = preprocess(text)</span><span>result = model.predict(tokens)</span><span className="sentiment-result"><b>↗</b> positive sentiment</span></div>
      <div className="sentiment-bars"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div>
      <div className="sentiment-badge"><Sparkles size={13} /> NLP PIPELINE</div>
    </div>
  )
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [onClose])
  return (
    <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={onClose}>
      <motion.div
        className="project-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 10 }}
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button className="modal-close" aria-label="Close project details" onClick={onClose}><X size={19} /></button>
        <ProjectVisual type={project.visual} />
        <span className="eyebrow"><span className="eyebrow-dot" />{project.category}</span>
        <h2 id="modal-title">{project.title}</h2>
        <p>{project.description}</p>
        <h3>Project features</h3>
        <ul className="modal-feature-list">{project.features.map((feature) => <li key={feature}><Check size={15} />{feature}</li>)}</ul>
        <h3>Technologies</h3>
        <div className="skill-tags">{project.technologies.map((technology) => <span className="skill-tag" key={technology}>{technology}</span>)}</div>
        <p className="modal-note">Repository and live demo links haven’t been provided yet.</p>
      </motion.div>
    </motion.div>
  )
}

function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  return (
    <section className="section-wrap section-block" id="projects">
      <SectionHeading
        eyebrow="SELECTED WORK"
        title={<>Ideas into <span className="accent-text">intelligent tools.</span></>}
        children="A look at the kinds of practical AI/ML applications I’m interested in building."
      />
      <div className="projects-grid">
        {projects.map((project, index) => (
          <motion.article
            className={`project-card project-card-${index + 1}`}
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ delay: index * 0.1 }}
          >
            <div className="project-card-top"><span className="project-number">{project.number} / 03</span><span className="project-kind">{project.category}</span></div>
            <ProjectVisual type={project.visual} />
            <div className="project-card-content">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="skill-tags project-tags">{project.technologies.slice(0, 4).map((technology) => <span className="skill-tag" key={technology}>{technology}</span>)}{project.technologies.length > 4 && <span className="skill-tag tag-more">+{project.technologies.length - 4}</span>}</div>
              <div className="project-actions">
                <button className="project-detail-button" onClick={() => setSelectedProject(project)}>View details <ArrowUpRight size={15} /></button>
                <div className="project-link-buttons">
                  <button disabled title="GitHub repository link not configured" aria-label="GitHub repository link not configured"><Github size={14} /></button>
                  <button disabled title="Live demo link not configured" aria-label="Live demo link not configured"><ExternalLink size={14} /></button>
                </div>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
      <AnimatePresence>{selectedProject && <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />}</AnimatePresence>
    </section>
  )
}

function Experience() {
  return (
    <section className="section-wrap section-block" id="experience">
      <SectionHeading eyebrow="THE JOURNEY SO FAR" title={<>Learning by <span className="accent-text">building.</span></>} />
      <div className="journey-card">
        <div className="journey-rail"><span /></div>
        <div className="journey-content">
          <span className="journey-date">2024 — PRESENT</span>
          <div className="journey-title-row"><h3>Computer Science & AI/ML</h3><span className="journey-current"><i /> IN PROGRESS</span></div>
          <p className="journey-subtitle">{education.institution} <span>·</span> B.Tech, CSE (AI & ML)</p>
          <p>Currently building practical AI/ML projects, developing a foundation in software engineering, and exploring how emerging AI technologies can help solve real-world problems.</p>
          <div className="journey-tags"><span>Machine learning</span><span>Python</span><span>Generative AI</span><span>Problem solving</span></div>
        </div>
      </div>
      <p className="experience-note"><span className="status-pulse" /> Early in my career journey — focused on learning, experimenting, and creating.</p>
    </section>
  )
}

function Achievements() {
  return (
    <section className="section-wrap section-block achievements-section" id="achievements">
      <SectionHeading eyebrow="MILESTONES & FOCUS" title={<>Grounded in learning. <span className="accent-text">Growing with intent.</span></>} />
      <div className="achievement-grid">
        <div className="achievement-card cgpa-card"><div className="achievement-icon"><GraduationCap size={20} /></div><span className="mini-label">CURRENT ACADEMIC CGPA</span><strong>{education.cgpa}<small>/10</small></strong><span className="achievement-caption">B.Tech CSE (AI & ML) · {education.institution}</span></div>
        <div className="achievement-card"><div className="achievement-icon violet-icon"><BrainCircuit size={20} /></div><span className="mini-label">AREAS I’M EXPLORING</span><strong className="achievement-title">The next wave<br />of intelligent tech.</strong><div className="achievement-pills"><span>Generative AI</span><span>RAG</span><span>Agentic AI</span></div></div>
        <div className="achievement-card"><div className="achievement-icon blue-icon"><Code2 size={20} /></div><span className="mini-label">HOW I LIKE TO WORK</span><strong className="achievement-title">Curious by nature.<br />Practical by design.</strong><span className="achievement-caption">Learning through projects and hands-on exploration.</span></div>
      </div>
    </section>
  )
}

function Contact() {
  const [status, setStatus] = useState('')
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!profile.email) {
      setStatus('Email contact is not configured. Please use GitHub to get in touch.')
      return
    }
    const formData = new FormData(event.currentTarget)
    const subject = encodeURIComponent(String(formData.get('subject') || 'Portfolio inquiry'))
    const body = encodeURIComponent(`Hi Deepak,\n\n${String(formData.get('message') || '')}\n\nFrom: ${String(formData.get('name') || '')} (${String(formData.get('replyTo') || '')})`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setStatus('Your email app is opening with your message.')
  }
  return (
    <section className="section-wrap section-block contact-section" id="contact">
      <div className="contact-glow" />
      <SectionHeading eyebrow="LET’S TALK" title={<>Have a good idea? <span className="accent-text">Let’s connect.</span></>} children="Interested in an opportunity or want to talk about AI? I’d be glad to hear from you." />
      <div className="contact-layout">
        <div className="contact-aside">
          <div className="contact-detail"><div className="contact-icon"><Mail size={18} /></div><div><span className="mini-label">EMAIL</span><strong>{profile.email || 'Add your email to get started'}</strong></div></div>
          <div className="contact-detail"><div className="contact-icon"><Github size={18} /></div><div><span className="mini-label">GITHUB</span><strong>github.com/user6993</strong></div><a className="contact-external" href={profile.github} target="_blank" rel="noreferrer" aria-label="Open GitHub profile"><ExternalLink size={15} /></a></div>
          <div className="contact-download"><div><span className="mini-label">WANT THE QUICK VERSION?</span><p>Get a snapshot of my education and skills.</p></div><a href="/Deepak_Yadav_AI_ML_Resume.pdf" download aria-label="Download resume"><Download size={17} /></a></div>
        </div>
        <form className="contact-form" onSubmit={onSubmit}>
          <div className="form-row">
            <label>Your name<input name="name" placeholder="Jane Smith" required /></label>
            <label>Your email<input name="replyTo" type="email" placeholder="jane@company.com" required /></label>
          </div>
          <label>Subject<input name="subject" placeholder="Internship opportunity" required /></label>
          <label>Your message<textarea name="message" rows={4} placeholder="Tell me a little about it..." required /></label>
          <div className="form-submit-row"><button className="button button-primary" type="submit">Send a message <ArrowRight size={16} /></button><span className="form-status" role="status">{status}</span></div>
        </form>
      </div>
      <footer className="site-footer">
        <a className="brand footer-brand" href="#home"><span className="brand-mark">d<span>.</span></span><span>deepak<span className="brand-muted">.yadav</span></span></a>
        <span>Designed & built with curiosity.</span>
        <a href="#home" className="back-top">BACK TO TOP <ArrowUpRight size={13} /></a>
      </footer>
    </section>
  )
}

export default function App() {
  const [activeSection, setActiveSection] = useState('home')
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)
      if (visible[0]) setActiveSection(visible[0].target.id)
    }, { rootMargin: '-20% 0px -58% 0px', threshold: [0, 0.1, 0.25, 0.5] })
    navigation.forEach(([, id]) => {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    })
    return () => observer.disconnect()
  }, [])
  return (
    <>
      <Navigation activeSection={activeSection} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Achievements />
        <Contact />
      </main>
      <a href="#home" className="floating-top" aria-label="Back to top"><ChevronDown size={17} /></a>
    </>
  )
}
