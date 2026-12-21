import { useEffect, useMemo, useState } from 'react';
import portrait from './assets/astha-cutout.webp';
import avLogo from './assets/av-logo.png';
import GlowCursor from './GlowCursor.jsx';
import {
  education,
  experience,
  highlights,
  personal,
  projects,
  roleWords,
  skillGroups,
} from './data';
import './styles.css';

const navItems = [
  ['Home', 'home'],
  ['Work', 'projects'],
  ['About', 'about'],
  ['Experience', 'experience'],
  ['Contact', 'contact'],
];

const processSteps = [
  { title: 'Discover', icon: 'search', text: 'Understanding the problem, the data, the constraints, and the real-world environment.' },
  { title: 'Model', icon: 'bulb', text: 'Choosing algorithms, simulating behaviour, and planning the system architecture.' },
  { title: 'Build', icon: 'chip', text: 'Integrating sensors, controllers, firmware, and software into one working system.' },
  { title: 'Validate', icon: 'code', text: 'Measuring accuracy, stability, and performance with clear, repeatable tests.' },
  { title: 'Deliver', icon: 'send', text: 'Iterating, documenting, and shipping something that works outside the lab.' },
];

function Icon({ name, size = 22, strokeWidth = 1.6 }) {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  };

  const paths = {
    arrow: <><path d="M3 12h18"/><path d="m15 6 6 6-6 6"/></>,
    download: <><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></>,
    location: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
    linkedin: <><rect x="3" y="9" width="4" height="12"/><path d="M5 3.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z"/><path d="M11 21v-7a5 5 0 0 1 10 0v7"/><path d="M11 9v12"/></>,
    github: <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3.28-.36 6.72-1.61 6.72-7.25A5.65 5.65 0 0 0 19.22 3.3 5.27 5.27 0 0 0 19.08 0S17.9-.36 15 1.5a13.38 13.38 0 0 0-6 0C6.1-.36 4.92 0 4.92 0a5.27 5.27 0 0 0-.14 3.3 5.65 5.65 0 0 0-1.5 3.95c0 5.63 3.44 6.88 6.72 7.25A4.8 4.8 0 0 0 9 18v4"/>,
    external: <><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></>,
    menu: <><path d="M4 8h16"/><path d="M4 16h16"/></>,
    close: <><path d="m6 6 12 12"/><path d="m18 6-12 12"/></>,
    chip: <><rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4"/><path d="M15 2v4"/><path d="M9 18v4"/><path d="M15 18v4"/><path d="M18 9h4"/><path d="M18 15h4"/><path d="M2 9h4"/><path d="M2 15h4"/></>,
    code: <><path d="m8 8-4 4 4 4"/><path d="m16 8 4 4-4 4"/><path d="m14 5-4 14"/></>,
    search: <><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></>,
    bulb: <><path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7V16h8v-1.3A7 7 0 0 0 12 2Z"/></>,
    send: <><path d="M22 2 11 13"/><path d="m22 2-7 20-4-9-9-4Z"/></>,
    globe: <><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a15 15 0 0 1 0 18"/><path d="M12 3a15 15 0 0 0 0 18"/></>,
    spark: <path d="M12 2c.4 5.6 4.4 9.6 10 10-5.6.4-9.6 4.4-10 10-.4-5.6-4.4-9.6-10-10 5.6-.4 9.6-4.4 10-10Z"/>,
  };

  return <svg {...common}>{paths[name] || paths.spark}</svg>;
}

function Spark({ size = 14 }) {
  return (
    <svg className="spark" width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 0c.5 6.6 5.4 11.5 12 12-6.6.5-11.5 5.4-12 12-.5-6.6-5.4-11.5-12-12C6.6 11.5 11.5 6.6 12 0Z" fill="currentColor" />
    </svg>
  );
}

function useTypedWords(words) {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[wordIndex];
    const finishedTyping = text === word;
    const finishedDeleting = text === '';
    const delay = finishedTyping ? 1600 : finishedDeleting && deleting ? 250 : deleting ? 36 : 70;

    const timeout = window.setTimeout(() => {
      if (finishedTyping && !deleting) {
        setDeleting(true);
        return;
      }
      if (finishedDeleting && deleting) {
        setDeleting(false);
        setWordIndex((current) => (current + 1) % words.length);
        return;
      }
      setText((current) =>
        deleting ? word.slice(0, Math.max(0, current.length - 1)) : word.slice(0, current.length + 1),
      );
    }, delay);

    return () => window.clearTimeout(timeout);
  }, [deleting, text, wordIndex, words]);

  return text;
}

function ProjectVisual({ type }) {
  const bg = '#0d0d0d';
  const red = '#5a68b0';
  const soft = '#3a3a3a';

  if (type === 'path') {
    return (
      <svg viewBox="0 0 600 360" className="project-svg" aria-label="Path planning illustration">
        <rect width="600" height="360" fill={bg} />
        <g opacity=".14" stroke="#fff">
          {Array.from({ length: 11 }, (_, i) => <path key={`v-${i}`} d={`M${i * 60} 0v360`} />)}
          {Array.from({ length: 7 }, (_, i) => <path key={`h-${i}`} d={`M0 ${i * 60}h600`} />)}
        </g>
        <g fill={soft}>
          <rect x="120" y="60" width="120" height="60" /><rect x="300" y="120" width="60" height="120" />
          <rect x="420" y="60" width="60" height="60" /><rect x="120" y="240" width="120" height="60" />
        </g>
        <polyline points="55,300 55,185 275,185 275,85 520,85 520,290" fill="none" stroke={red} strokeWidth="6" strokeDasharray="14 10" />
        <circle cx="55" cy="300" r="12" fill="#fff" />
        <circle cx="520" cy="290" r="16" fill={red} />
        <text x="30" y="40" fill="#fff" fontFamily="Anton, sans-serif" fontSize="30" letterSpacing="2">A* PATH</text>
      </svg>
    );
  }

  if (type === 'emotion') {
    return (
      <svg viewBox="0 0 600 360" className="project-svg" aria-label="Face emotion recognition illustration">
        <rect width="600" height="360" fill={bg} />
        <circle cx="300" cy="180" r="100" fill="#161616" stroke={soft} strokeWidth="2" />
        <circle cx="262" cy="152" r="8" fill="#fff" /><circle cx="338" cy="152" r="8" fill="#fff" />
        <path d="M255 215c30 25 60 25 90 0" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
        <g stroke={red} strokeWidth="5" fill="none">
          <path d="M175 95V60h35" /><path d="M425 95V60h-35" /><path d="M175 265v35h35" /><path d="M425 265v35h-35" />
        </g>
        <rect x="390" y="28" width="150" height="34" fill={red} />
        <text x="404" y="53" fill="#fff" fontFamily="Inter, sans-serif" fontWeight="700" fontSize="17">HAPPY · 0.89</text>
      </svg>
    );
  }

  if (type === 'pothole') {
    return (
      <svg viewBox="0 0 600 360" className="project-svg" aria-label="Pothole detection illustration">
        <rect width="600" height="360" fill={bg} />
        <path d="M220 0h160l140 360H80Z" fill="#1c1c1c" />
        <path d="M300 10v50m0 55v60m0 58v90" stroke="#fff" strokeWidth="8" opacity=".5" />
        <ellipse cx="355" cy="244" rx="70" ry="30" fill="#000" />
        <rect x="278" y="196" width="160" height="96" fill="none" stroke={red} strokeWidth="4" />
        <rect x="278" y="164" width="146" height="32" fill={red} />
        <text x="290" y="187" fill="#fff" fontFamily="Inter, sans-serif" fontSize="17" fontWeight="700">POTHOLE 0.79</text>
      </svg>
    );
  }

  if (type === 'qr') {
    return (
      <svg viewBox="0 0 600 360" className="project-svg" aria-label="QR attendance illustration">
        <rect width="600" height="360" fill={bg} />
        <rect x="80" y="55" width="200" height="250" rx="22" fill="#161616" stroke={soft} strokeWidth="2" />
        <rect x="100" y="90" width="160" height="160" fill="#fff" />
        <g fill={bg}>
          <rect x="114" y="104" width="44" height="44"/><rect x="124" y="114" width="24" height="24" fill="#fff"/>
          <rect x="202" y="104" width="44" height="44"/><rect x="212" y="114" width="24" height="24" fill="#fff"/>
          <rect x="114" y="192" width="44" height="44"/><rect x="124" y="202" width="24" height="24" fill="#fff"/>
          <rect x="172" y="162" width="16" height="16"/><rect x="202" y="164" width="16" height="16"/><rect x="176" y="204" width="16" height="16"/><rect x="212" y="200" width="28" height="28"/>
        </g>
        <path d="M340 120h180M340 170h180M340 220h110" stroke={soft} strokeWidth="10" />
        <circle cx="505" cy="222" r="22" fill={red} />
        <path d="m494 222 8 8 14-16" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (type === 'arm') {
    return (
      <svg viewBox="0 0 600 360" className="project-svg" aria-label="Robotic arm illustration">
        <rect width="600" height="360" fill={bg} />
        <rect x="80" y="292" width="440" height="10" fill={soft} />
        <circle cx="240" cy="262" r="40" fill="#1c1c1c" stroke={soft} strokeWidth="2" />
        <path d="M240 252 315 165" stroke="#d8d8d8" strokeWidth="26" strokeLinecap="round" />
        <circle cx="320" cy="160" r="24" fill={red} />
        <path d="m320 150 88-62" stroke="#d8d8d8" strokeWidth="20" strokeLinecap="round" />
        <circle cx="410" cy="85" r="17" fill={red} />
        <path d="M420 82h56" stroke="#d8d8d8" strokeWidth="12" strokeLinecap="round" />
        <path d="M482 66v32M482 66l18-16M482 98l18 16" stroke={red} strokeWidth="7" strokeLinecap="round" />
      </svg>
    );
  }

  return <div className="project-fallback"><Spark size={40} /></div>;
}

function App() {
  const typedRole = useTypedWords(roleWords);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [projectFilter, setProjectFilter] = useState('All');
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [activeProject, setActiveProject] = useState(null);

  const matchingProjects = useMemo(
    () => (projectFilter === 'All' ? projects : projects.filter((project) => project.category === projectFilter)),
    [projectFilter],
  );
  const visibleProjects = showAllProjects ? matchingProjects : matchingProjects.slice(0, 3);

  useEffect(() => {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('is-visible');
        });
      },
      { threshold: 0.12 },
    );
    document.querySelectorAll('.reveal:not(.is-visible)').forEach((element) => revealObserver.observe(element));
    return () => revealObserver.disconnect();
  }, [projectFilter, showAllProjects]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = activeProject || menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [activeProject, menuOpen]);

  useEffect(() => {
    if (!activeProject) return undefined;
    const onKey = (event) => { if (event.key === 'Escape') setActiveProject(null); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeProject]);

  const scrollToSection = (event, id) => {
    event?.preventDefault();
    setMenuOpen(false);
    const target = document.getElementById(id);
    if (!target) return;
    window.requestAnimationFrame(() => {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.replaceState(null, '', `#${id}`);
    });
  };

  const [firstName, ...rest] = personal.name.split(' ');
  const lastName = rest.join(' ');

  return (
    <div className="site">
      <div className="grain" aria-hidden="true" />
      <GlowCursor />

      <header className={`topbar ${scrolled ? 'scrolled' : ''} ${menuOpen ? 'menu-open' : ''}`}>
        <a className="topbar-brand" href="#home" onClick={(event) => scrollToSection(event, 'home')}>
          <img className="brand-logo" src={avLogo} alt="" width="598" height="314" />
          <span className="brand-text">
            <strong>{personal.name}</strong>
            <span>Intelligent systems builder</span>
          </span>
        </a>

        <nav className={`topbar-nav ${menuOpen ? 'open' : ''}`} aria-label="Primary navigation">
          {navItems.map(([label, id]) => (
            <a key={id} href={`#${id}`} onClick={(event) => scrollToSection(event, id)}>{label}</a>
          ))}
          <a className="nav-resume" href="/Astha-Verma-Resume.pdf" target="_blank" rel="noreferrer">Resume ↗</a>
        </nav>

        <div className="topbar-status">
          <span>Open to opportunities</span>
          <Spark size={12} />
        </div>

        <button
          type="button"
          className="menu-button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
        >
          <Icon name={menuOpen ? 'close' : 'menu'} size={26} />
        </button>
      </header>

      <main>
        {/* ---------- HERO ---------- */}
        <section id="home" className="hero">

          <div className="hero-word" aria-hidden="true">
            <span>See.</span>
            <span>Think.</span>
            <span>Act.</span>
          </div>

          <figure className="hero-portrait">
            <img src={portrait} alt={`${personal.name} smiling, wearing a striped blazer`} />
          </figure>

          <div className="hero-left">
            <span className="hello">Hello, I’m</span>
            <h1 className="hero-title">
              <span>{firstName}</span>
              <span>{lastName}</span>
            </h1>
            <p className="hero-role">
              {personal.headline}
              <span className="typed" aria-label={`Roles: ${roleWords.join(', ')}`}>
                {typedRole}<i aria-hidden="true" />
              </span>
            </p>
            <p className="hero-summary">{personal.summary}</p>
            <div className="hero-actions">
              <a className="btn btn-accent" href="#projects" onClick={(event) => scrollToSection(event, 'projects')}>
                View my work <Icon name="arrow" size={18} />
              </a>
              <a className="btn btn-ghost" href="/Astha-Verma-Resume.pdf" target="_blank" rel="noreferrer">
                <Icon name="download" size={18} /> Resume
              </a>
            </div>
            <span className="hero-location"><Icon name="globe" size={16} /> Based in {personal.location}</span>
          </div>

          <div className="hero-right">
            <div className="hero-tagline">
              <span className="tagline-icon"><Spark size={14} /></span>
              <p>Turning ideas into intelligent machines.</p>
            </div>
            <dl className="hero-stats">
              <div><dt>9+</dt><dd>Technical<br />projects</dd></div>
              <div><dt>3</dt><dd>Industry<br />internships</dd></div>
              <div><dt>89%</dt><dd>Top model<br />accuracy</dd></div>
            </dl>
          </div>
        </section>

        {/* ---------- PROJECTS ---------- */}
        <section id="projects" className="block">
          <div className="block-head reveal">
            <h2>Selected Projects</h2>
            <span className="head-line" />
            <button type="button" className="link-arrow" onClick={() => setShowAllProjects((show) => !show)}>
              {showAllProjects ? 'Show fewer' : `View all ${matchingProjects.length} projects`} <Icon name="arrow" size={20} />
            </button>
          </div>

          <div className="filters reveal" aria-label="Project filters">
            {['All', 'AI', 'Robotics', 'Embedded', 'Web'].map((filter) => (
              <button
                type="button"
                key={filter}
                className={projectFilter === filter ? 'active' : ''}
                onClick={() => { setProjectFilter(filter); setShowAllProjects(false); }}
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="project-grid">
            {visibleProjects.map((project, index) => (
              <article className="project reveal" key={project.id} style={{ '--delay': `${(index % 3) * 90}ms` }}>
                <button type="button" onClick={() => setActiveProject(project)} aria-label={`Open details for ${project.title}`}>
                  <div className="project-media">
                    {project.image ? <img src={project.image} alt="" loading="lazy" /> : <ProjectVisual type={project.visual} />}
                    <span className="project-tag">{project.category}</span>
                  </div>
                  <div className="project-meta">
                    <span className="project-num">{String(index + 1).padStart(2, '0')}</span>
                    <div>
                      <h3>{project.title}</h3>
                      <small>{project.metric} · {project.period}{project.teamSize ? ` · ${project.teamSize === 1 ? 'Solo' : `Team of ${project.teamSize}`}` : ''}</small>
                    </div>
                    <Icon name="arrow" size={22} />
                  </div>
                </button>
              </article>
            ))}
          </div>
        </section>

        {/* ---------- SKILLS / PROCESS / QUOTE ---------- */}
        <section id="about" className="tri-grid">
          <div className="tri-col reveal">
            <h2>Skills</h2>
            <div className="skill-groups">
              {skillGroups.map((group) => (
                <div className="skill-group" key={group.title}>
                  <h4 className="red-label">{group.title}</h4>
                  <div className="skill-chips">
                    {group.skills.map((skill) => <span key={skill}>{skill}</span>)}
                  </div>
                </div>
              ))}
            </div>

            <h4 className="red-label languages-label">Languages</h4>
            <p className="languages">{personal.languages.join(' · ')}</p>
          </div>

          <div className="tri-col reveal" style={{ '--delay': '90ms' }}>
            <h2>Work Process</h2>
            <ol className="process">
              {processSteps.map((step, index) => (
                <li key={step.title}>
                  <span className="process-num">{String(index + 1).padStart(2, '0')}</span>
                  <span className="process-icon"><Icon name={step.icon} size={20} /></span>
                  <div>
                    <h4>{step.title}</h4>
                    <p>{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <aside className="quote-panel reveal" style={{ '--delay': '180ms' }}>
            <span className="quote-mark">“</span>
            <blockquote>
              A good model isn’t just accurate on paper — it works when it meets the real world.
            </blockquote>
            <span className="signature">Astha</span>
            <p className="quote-cta">Let’s build something<br />intelligent together.</p>
            <Spark size={14} />
          </aside>
        </section>

        {/* ---------- EXPERIENCE ---------- */}
        <section id="experience" className="block">
          <div className="block-head reveal">
            <h2>Experience &amp; Education</h2>
            <span className="head-line" />
          </div>

          <div className="exp-grid">
            {experience.map((item, index) => (
              <article className="exp-card reveal" key={item.company} style={{ '--delay': `${index * 90}ms` }}>
                <time>{item.period}</time>
                <h3>{item.role}</h3>
                <strong>{item.company}</strong>
                <p>{item.description}</p>
                <div className="mini-tags">{item.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
              </article>
            ))}
          </div>

          <div className="highlight-row">
            {highlights.map((item, index) => (
              <div className="highlight reveal" key={item.title} style={{ '--delay': `${index * 90}ms` }}>
                <strong>{item.value}</strong>
                <div><h4>{item.title}</h4><p>{item.description}</p></div>
              </div>
            ))}
          </div>

          <div className="edu-full reveal">
            <h4 className="red-label">Education</h4>
            {education.map((item) => (
              <div className="edu-row" key={item.title}>
                <time>{item.period}</time>
                <strong>{item.title}</strong>
                <span>{item.institution}</span>
                <em>{item.result}</em>
              </div>
            ))}
          </div>
        </section>

        {/* ---------- CONTACT ---------- */}
        <section id="contact" className="contact">
          <div className="contact-left reveal">
            <h2>Let’s work<br />together <Spark size={20} /></h2>
            <p>I’m open to internships, research collaborations, and engineering roles in AI, robotics, and embedded systems.</p>
            <a className="contact-pill" href={`mailto:${personal.email}?subject=Opportunity%20for%20Astha%20Verma`}>
              <span><Icon name="arrow" size={18} /></span> Start a conversation
            </a>
          </div>

          <ul className="contact-list reveal" style={{ '--delay': '90ms' }}>
            <li><a href={`mailto:${personal.email}`}><span><Icon name="mail" size={19} /></span>{personal.email}</a></li>
            <li><a href={personal.linkedin} target="_blank" rel="noreferrer"><span><Icon name="linkedin" size={19} /></span>linkedin.com/in/verma-astha-0904x</a></li>
            <li><a href={personal.github} target="_blank" rel="noreferrer"><span><Icon name="github" size={19} /></span>github.com/asthasprojecthub</a></li>
            <li><span className="no-link"><span><Icon name="location" size={19} /></span>{personal.location}</span></li>
          </ul>

          <div className="contact-mark reveal" aria-hidden="true" style={{ '--delay': '180ms' }}>
            <img src={avLogo} alt="" width="598" height="314" />
          </div>
        </section>
      </main>

      <footer className="footer">
        <span className="footer-brand">
          <img src={avLogo} alt="" width="598" height="314" />
          © {new Date().getFullYear()} {personal.name}
        </span>
        <span>Robotics · AI · Computer Vision · Embedded</span>
        <a href="#home" onClick={(event) => scrollToSection(event, 'home')}>Back to top ↑</a>
      </footer>

      {activeProject && (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setActiveProject(null); }}>
          <article className="modal" role="dialog" aria-modal="true" aria-labelledby="project-modal-title">
            <button className="modal-close" type="button" onClick={() => setActiveProject(null)} aria-label="Close project details"><Icon name="close" /></button>
            <div className="modal-media">
              {activeProject.image ? <img src={activeProject.image} alt="" /> : <ProjectVisual type={activeProject.visual} />}
            </div>
            <div className="modal-body">
              <span className="red-label">{activeProject.category} · {activeProject.period}{activeProject.teamSize ? ` · ${activeProject.teamSize === 1 ? 'Solo project' : `Team of ${activeProject.teamSize}`}` : ''}</span>
              <h2 id="project-modal-title">{activeProject.title}</h2>
              <p>{activeProject.description}</p>
              <div className="modal-metric"><small>Key outcome</small><strong>{activeProject.metric}</strong></div>
              <div className="mini-tags">{activeProject.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
            </div>
          </article>
        </div>
      )}
    </div>
  );
}

export default App;
