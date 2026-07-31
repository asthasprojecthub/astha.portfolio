import { useEffect, useMemo, useState } from 'react';
import profileImage from './assets/astha-profile.jpg';
import fullImage from './assets/astha-full.jpg';
import {
  education,
  experience,
  highlights,
  personal,
  projects,
  roleWords,
  skillGroups,
  softSkills,
} from './data';
import './styles.css';

const navItems = [
  ['Home', 'home'],
  ['About', 'about'],
  ['Skills', 'skills'],
  ['Experience', 'experience'],
  ['Projects', 'projects'],
  ['Contact', 'contact'],
];

function Icon({ name, size = 22, strokeWidth = 1.8 }) {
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
    arrow: <><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></>,
    download: <><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></>,
    location: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
    phone: <path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.79 19.79 0 0 1 3.09 5.18 2 2 0 0 1 5.08 3h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.11L9.06 10.9a16 16 0 0 0 4.04 4.04l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.84.57 2.8.7A2 2 0 0 1 22 16.92Z"/>,
    linkedin: <><rect x="3" y="9" width="4" height="12"/><path d="M5 3.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z"/><path d="M11 21v-7a5 5 0 0 1 10 0v7"/><path d="M11 9v12"/></>,
    github: <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3.28-.36 6.72-1.61 6.72-7.25A5.65 5.65 0 0 0 19.22 3.3 5.27 5.27 0 0 0 19.08 0S17.9-.36 15 1.5a13.38 13.38 0 0 0-6 0C6.1-.36 4.92 0 4.92 0a5.27 5.27 0 0 0-.14 3.3 5.65 5.65 0 0 0-1.5 3.95c0 5.63 3.44 6.88 6.72 7.25A4.8 4.8 0 0 0 9 18v4"/>,
    external: <><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></>,
    menu: <><path d="M4 7h16"/><path d="M4 12h16"/><path d="M4 17h16"/></>,
    close: <><path d="m6 6 12 12"/><path d="m18 6-12 12"/></>,
    brain: <><path d="M9.5 4A3.5 3.5 0 0 0 6 7.5v.2A3.5 3.5 0 0 0 4 11a3.5 3.5 0 0 0 2 3.3v.2A3.5 3.5 0 0 0 9.5 18H10V4Z"/><path d="M14.5 4A3.5 3.5 0 0 1 18 7.5v.2a3.5 3.5 0 0 1 2 3.3 3.5 3.5 0 0 1-2 3.3v.2a3.5 3.5 0 0 1-3.5 3.5H14V4Z"/><path d="M8 9h2"/><path d="M14 14h2"/><path d="M8 14h2"/><path d="M14 9h2"/></>,
    robot: <><rect x="4" y="7" width="16" height="12" rx="3"/><path d="M9 7V4"/><path d="M15 7V4"/><circle cx="9" cy="13" r="1"/><circle cx="15" cy="13" r="1"/><path d="M9 16h6"/></>,
    code: <><path d="m8 9-4 3 4 3"/><path d="m16 9 4 3-4 3"/><path d="m14 5-4 14"/></>,
    chip: <><rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 1v3"/><path d="M15 1v3"/><path d="M9 20v3"/><path d="M15 20v3"/><path d="M20 9h3"/><path d="M20 14h3"/><path d="M1 9h3"/><path d="M1 14h3"/><rect x="9" y="9" width="6" height="6"/></>,
    web: <><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a15 15 0 0 1 0 18"/><path d="M12 3a15 15 0 0 0 0 18"/></>,
    graduation: <><path d="m2 10 10-5 10 5-10 5Z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/><path d="M22 10v6"/></>,
    briefcase: <><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V4h8v3"/><path d="M3 12h18"/><path d="M10 12v2h4v-2"/></>,
    trophy: <><path d="M8 21h8"/><path d="M12 17v4"/><path d="M7 4h10v5a5 5 0 0 1-10 0Z"/><path d="M7 6H4v2a4 4 0 0 0 4 4"/><path d="M17 6h3v2a4 4 0 0 1-4 4"/></>,
    spark: <><path d="m12 3-1.4 4.1L6.5 8.5l4.1 1.4L12 14l1.4-4.1 4.1-1.4-4.1-1.4Z"/><path d="m5 15-.8 2.2L2 18l2.2.8L5 21l.8-2.2L8 18l-2.2-.8Z"/><path d="m19 14-.8 2.2-2.2.8 2.2.8L19 20l.8-2.2L22 17l-2.2-.8Z"/></>,
    check: <path d="m5 12 4 4L19 6"/>,
    chevron: <path d="m9 18 6-6-6-6"/>,
  };

  return <svg {...common}>{paths[name] || paths.spark}</svg>;
}

function useTypedWords(words) {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[wordIndex];
    const finishedTyping = text === word;
    const finishedDeleting = text === '';
    const delay = finishedTyping ? 1500 : finishedDeleting && deleting ? 250 : deleting ? 38 : 75;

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
  if (type === 'path') {
    return (
      <svg viewBox="0 0 600 360" className="project-svg" aria-label="Path planning illustration">
        <defs>
          <linearGradient id="pathBg" x1="0" x2="1">
            <stop offset="0" stopColor="#321459" />
            <stop offset="1" stopColor="#111119" />
          </linearGradient>
        </defs>
        <rect width="600" height="360" fill="url(#pathBg)" />
        <g opacity=".2" stroke="#fff">
          {Array.from({ length: 10 }, (_, i) => <path key={`v-${i}`} d={`M${i * 60} 0v360`} />)}
          {Array.from({ length: 7 }, (_, i) => <path key={`h-${i}`} d={`M0 ${i * 60}h600`} />)}
        </g>
        <g fill="#c9a9ff" opacity=".9">
          <rect x="120" y="60" width="120" height="60" rx="10" />
          <rect x="300" y="120" width="60" height="120" rx="10" />
          <rect x="420" y="60" width="60" height="60" rx="10" />
          <rect x="120" y="240" width="120" height="60" rx="10" />
        </g>
        <polyline points="55,300 55,185 275,185 275,85 520,85 520,290" fill="none" stroke="#ff9a36" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="55" cy="300" r="18" fill="#fff" />
        <circle cx="520" cy="290" r="22" fill="#b415ff" />
      </svg>
    );
  }

  if (type === 'emotion') {
    return (
      <svg viewBox="0 0 600 360" className="project-svg" aria-label="Face emotion recognition illustration">
        <rect width="600" height="360" fill="#15111b" />
        <circle cx="300" cy="180" r="105" fill="#2a2037" stroke="#b415ff" strokeWidth="4" />
        <circle cx="260" cy="150" r="9" fill="#ffad4d" />
        <circle cx="340" cy="150" r="9" fill="#ffad4d" />
        <path d="M255 220c30 25 60 25 90 0" fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round" />
        <g stroke="#b415ff" strokeWidth="7" fill="none">
          <path d="M165 95V55h40" /><path d="M435 95V55h-40" /><path d="M165 265v40h40" /><path d="M435 265v40h-40" />
        </g>
        <g fill="#ffad4d" fontFamily="sans-serif" fontWeight="700" fontSize="20">
          <text x="45" y="78">HAPPY</text><text x="465" y="310">89%</text>
        </g>
      </svg>
    );
  }

  if (type === 'pothole') {
    return (
      <svg viewBox="0 0 600 360" className="project-svg" aria-label="Pothole detection illustration">
        <defs>
          <linearGradient id="road" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#4b4353"/><stop offset="1" stopColor="#1b1820"/></linearGradient>
        </defs>
        <rect width="600" height="360" fill="#22172c" />
        <path d="M210 0h180l130 360H80Z" fill="url(#road)" />
        <path d="M300 10v52m0 55v60m0 58v80" stroke="#fff" strokeWidth="12" strokeLinecap="round" opacity=".7" />
        <ellipse cx="355" cy="244" rx="70" ry="32" fill="#09080b" />
        <rect x="278" y="194" width="160" height="98" fill="none" stroke="#ff9a36" strokeWidth="7" />
        <rect x="278" y="160" width="142" height="34" rx="5" fill="#ff9a36" />
        <text x="291" y="184" fill="#171117" fontFamily="sans-serif" fontSize="19" fontWeight="800">POTHOLE 0.79</text>
      </svg>
    );
  }

  if (type === 'qr') {
    return (
      <svg viewBox="0 0 600 360" className="project-svg" aria-label="QR attendance illustration">
        <rect width="600" height="360" fill="#17131d" />
        <rect x="70" y="50" width="210" height="260" rx="28" fill="#2b2334" stroke="#b415ff" strokeWidth="4" />
        <rect x="95" y="85" width="160" height="160" rx="8" fill="#fff" />
        <g fill="#17131d">
          <rect x="110" y="100" width="45" height="45"/><rect x="120" y="110" width="25" height="25" fill="#fff"/>
          <rect x="195" y="100" width="45" height="45"/><rect x="205" y="110" width="25" height="25" fill="#fff"/>
          <rect x="110" y="185" width="45" height="45"/><rect x="120" y="195" width="25" height="25" fill="#fff"/>
          <rect x="170" y="160" width="18" height="18"/><rect x="200" y="160" width="18" height="18"/><rect x="170" y="200" width="18" height="18"/><rect x="210" y="195" width="28" height="28"/>
        </g>
        <rect x="330" y="75" width="205" height="210" rx="20" fill="#251d2d" />
        <path d="M365 130h135M365 175h135M365 220h85" stroke="#8d829a" strokeWidth="12" strokeLinecap="round" />
        <circle cx="500" cy="222" r="25" fill="#ff9a36" />
        <path d="m489 222 8 8 15-18" fill="none" stroke="#17131d" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (type === 'arm') {
    return (
      <svg viewBox="0 0 600 360" className="project-svg" aria-label="Robotic arm illustration">
        <rect width="600" height="360" fill="#17131d" />
        <rect x="80" y="290" width="440" height="18" rx="9" fill="#40344b" />
        <circle cx="240" cy="260" r="48" fill="#b415ff" />
        <path d="M240 250 315 165" stroke="#c6b1d8" strokeWidth="34" strokeLinecap="round" />
        <circle cx="320" cy="160" r="32" fill="#ff9a36" />
        <path d="m320 150 88-62" stroke="#c6b1d8" strokeWidth="28" strokeLinecap="round" />
        <circle cx="410" cy="85" r="23" fill="#b415ff" />
        <path d="M420 82h60" stroke="#c6b1d8" strokeWidth="18" strokeLinecap="round" />
        <path d="M485 65v34M485 65l20-18M485 99l20 18" stroke="#ff9a36" strokeWidth="10" strokeLinecap="round" />
        <circle cx="240" cy="260" r="15" fill="#fff" /><circle cx="320" cy="160" r="11" fill="#fff" /><circle cx="410" cy="85" r="8" fill="#fff" />
      </svg>
    );
  }

  return <div className="project-fallback"><Icon name="spark" size={52} /><span>Intelligent System</span></div>;
}

function App() {
  const typedRole = useTypedWords(roleWords);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [projectFilter, setProjectFilter] = useState('All');
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [activeProject, setActiveProject] = useState(null);

  const filteredProjects = useMemo(() => {
    const list = projectFilter === 'All' ? projects : projects.filter((project) => project.category === projectFilter);
    return showAllProjects ? list : list.slice(0, 6);
  }, [projectFilter, showAllProjects]);

  useEffect(() => {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('is-visible');
        });
      },
      { threshold: 0.14 },
    );

    document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));
    return () => revealObserver.disconnect();
  }, [projectFilter, showAllProjects]);

  useEffect(() => {
    const sections = document.querySelectorAll('main section[id]');
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: '-35% 0px -55% 0px' },
    );
    sections.forEach((section) => sectionObserver.observe(section));
    return () => sectionObserver.disconnect();
  }, []);

  useEffect(() => {
    const glow = document.querySelector('.cursor-glow');
    if (!glow) return undefined;
    const move = (event) => {
      glow.style.setProperty('--x', `${event.clientX}px`);
      glow.style.setProperty('--y', `${event.clientY}px`);
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, []);

  useEffect(() => {
    document.body.style.overflow = activeProject || menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [activeProject, menuOpen]);

  const closeMenu = () => setMenuOpen(false);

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

  return (
    <div className="site-shell">
      <div className="cursor-glow" aria-hidden="true" />
      <div className="background-orb orb-one" aria-hidden="true" />
      <div className="background-orb orb-two" aria-hidden="true" />
      <div className="noise" aria-hidden="true" />

      <header className="navbar">
        <a className="brand" href="#home" onClick={(event) => scrollToSection(event, 'home')} aria-label="Astha Verma home">
          <span className="brand-mark">AV</span>
          <span className="brand-name">Astha Verma</span>
        </a>

        <nav className={`nav-links ${menuOpen ? 'open' : ''}`} aria-label="Primary navigation">
          {navItems.map(([label, id]) => (
            <a
              key={id}
              href={`#${id}`}
              className={activeSection === id ? 'active' : ''}
              onClick={(event) => scrollToSection(event, id)}
            >
              {label}
            </a>
          ))}
          <a className="nav-resume-mobile" href="/Astha-Verma-Resume.pdf" target="_blank" rel="noreferrer">
            Resume <Icon name="external" size={17} />
          </a>
        </nav>

        <a className="nav-cta" href="#contact" onClick={(event) => scrollToSection(event, 'contact')}>
          Let’s connect <Icon name="arrow" size={18} />
        </a>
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
        <section id="home" className="hero-section section-wrap">
          <div className="hero-copy reveal is-visible">
            <div className="eyebrow"><span className="status-dot" /> Open to AI, robotics, and embedded opportunities</div>
            <h1>
              I build intelligent systems that <span>perceive, decide, and move.</span>
            </h1>
            <div className="typed-line" aria-label={`Roles: ${roleWords.join(', ')}`}>
              <span>I’m Astha — </span><strong>{typedRole}</strong><i aria-hidden="true" />
            </div>
            <p className="hero-summary">{personal.summary}</p>
            <div className="hero-actions">
              <a className="primary-button magnetic" href="#projects">
                Explore my work <Icon name="arrow" />
              </a>
              <a className="secondary-button" href="/Astha-Verma-Resume.pdf" target="_blank" rel="noreferrer">
                <Icon name="download" /> View resume
              </a>
            </div>
            <div className="hero-meta">
              <a href={`mailto:${personal.email}`}><Icon name="mail" size={18} />{personal.email}</a>
              <span><Icon name="location" size={18} />{personal.location}</span>
            </div>
          </div>

          <div className="hero-visual reveal is-visible">
            <div className="portrait-orbit">
              <div className="orbit-ring ring-one" />
              <div className="orbit-ring ring-two" />
              <div className="portrait-frame">
                <img src={profileImage} alt="Astha Verma" />
              </div>
              <div className="floating-chip chip-ai"><Icon name="brain" size={18} />AI / ML</div>
              <div className="floating-chip chip-robot"><Icon name="robot" size={18} />Robotics</div>
              <div className="floating-chip chip-code"><Icon name="code" size={18} />Python</div>
            </div>
            <div className="mini-stat stat-one"><strong>9</strong><span>Technical projects</span></div>
            <div className="mini-stat stat-two"><strong>2</strong><span>Development internships</span></div>
          </div>

          <a href="#about" className="scroll-cue" aria-label="Scroll to about section" onClick={(event) => scrollToSection(event, 'about')}>
            <span>Scroll</span><i />
          </a>
        </section>

        <section id="about" className="section-wrap content-section">
          <div className="section-heading reveal">
            <span>01 · About</span>
            <h2>Engineering curiosity into <em>working systems.</em></h2>
          </div>

          <div className="about-grid">
            <div className="about-photo reveal">
              <img src={fullImage} alt="Astha Verma standing on a university campus" />
              <div className="photo-caption"><span>Ahmedabad, India</span><strong>M.Tech · Robotics & AI</strong></div>
            </div>
            <div className="about-content reveal">
              <p className="lead">
                I am an aspiring AI/ML engineer with a practical focus on deep learning, computer vision, robotics, and embedded intelligence.
              </p>
              <p>
                My work spans real-time perception, autonomous navigation, sensor-driven systems, control simulations, and web interfaces. I enjoy connecting algorithms to physical systems—taking an idea from data and code to a robot, dashboard, or measurable outcome.
              </p>
              <p>
                I currently pursue an M.Tech in Robotics & Artificial Intelligence at Nirma University after completing a B.E. in Information Technology.
              </p>
              <div className="about-facts">
                <div><strong>7.95</strong><span>M.Tech CGPA</span></div>
                <div><strong>89%</strong><span>Top model accuracy</span></div>
                <div><strong>1000+</strong><span>Students engaged</span></div>
              </div>
              <div className="soft-skill-row">
                {softSkills.map((skill) => <span key={skill}><Icon name="check" size={15} />{skill}</span>)}
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="section-wrap content-section">
          <div className="section-heading reveal">
            <span>02 · Capabilities</span>
            <h2>A cross-functional toolkit for <em>intelligent products.</em></h2>
          </div>
          <div className="skills-grid">
            {skillGroups.map((group, index) => (
              <article className="skill-card reveal" key={group.title} style={{ '--delay': `${index * 80}ms` }}>
                <div className="skill-card-top">
                  <span className="skill-icon"><Icon name={group.icon} size={27} /></span>
                  <span className="skill-number">0{index + 1}</span>
                </div>
                <h3>{group.title}</h3>
                <div className="skill-tags">
                  {group.skills.map((skill) => <span key={skill}>{skill}</span>)}
                </div>
              </article>
            ))}
          </div>
          <div className="skill-marquee" aria-hidden="true">
            <div>
              {[...skillGroups.flatMap((group) => group.skills), ...skillGroups.flatMap((group) => group.skills)].map((skill, index) => (
                <span key={`${skill}-${index}`}>{skill}<i>✦</i></span>
              ))}
            </div>
          </div>
        </section>

        <section id="experience" className="section-wrap content-section">
          <div className="section-heading reveal">
            <span>03 · Journey</span>
            <h2>Education and experience built around <em>continuous execution.</em></h2>
          </div>

          <div className="journey-grid">
            <div className="journey-column reveal">
              <div className="journey-title"><Icon name="graduation" /><h3>Education</h3></div>
              <div className="timeline">
                {education.map((item) => (
                  <article className="timeline-item" key={`${item.period}-${item.title}`}>
                    <span className="timeline-dot" />
                    <time>{item.period}</time>
                    <h4>{item.title}</h4>
                    <strong>{item.institution}</strong>
                    <span className="result-chip">{item.result}</span>
                    <p>{item.description}</p>
                  </article>
                ))}
              </div>
            </div>

            <div className="journey-column reveal">
              <div className="journey-title"><Icon name="briefcase" /><h3>Experience</h3></div>
              <div className="experience-stack">
                {experience.map((item) => (
                  <article className="experience-card" key={`${item.company}-${item.period}`}>
                    <time>{item.period}</time>
                    <h4>{item.role}</h4>
                    <strong>{item.company}</strong>
                    <p>{item.description}</p>
                    <div className="skill-tags compact">
                      {item.skills.map((skill) => <span key={skill}>{skill}</span>)}
                    </div>
                  </article>
                ))}
              </div>

              <div className="achievement-panel">
                <div className="journey-title"><Icon name="trophy" /><h3>Leadership & Activities</h3></div>
                {highlights.map((highlight) => (
                  <div className="achievement-row" key={highlight.title}>
                    <strong>{highlight.value}</strong>
                    <div><h4>{highlight.title}</h4><p>{highlight.description}</p></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="projects" className="section-wrap content-section projects-section">
          <div className="section-heading reveal">
            <span>04 · Selected work</span>
            <h2>Projects where software meets <em>real-world behavior.</em></h2>
          </div>

          <div className="project-toolbar reveal">
            <div className="filter-pills" aria-label="Project filters">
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
            <span>{projectFilter === 'All' ? projects.length : projects.filter((project) => project.category === projectFilter).length} projects</span>
          </div>

          <div className="project-grid">
            {filteredProjects.map((project, index) => (
              <article
                className="project-card reveal"
                key={project.id}
                style={{ '--delay': `${(index % 3) * 90}ms` }}
                onClick={() => setActiveProject(project)}
              >
                <button type="button" aria-label={`Open details for ${project.title}`}>
                  <div className="project-media">
                    {project.image ? <img src={project.image} alt="" /> : <ProjectVisual type={project.visual} />}
                    <div className="project-media-overlay" />
                    <span className="project-category">{project.category}</span>
                    <span className="project-open"><Icon name="arrow" /></span>
                  </div>
                  <div className="project-body">
                    <div className="project-period"><span>{project.period}</span><strong>{project.metric}</strong></div>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <div className="project-tech">
                      {project.skills.slice(0, 3).map((skill) => <span key={skill}>{skill}</span>)}
                    </div>
                  </div>
                </button>
              </article>
            ))}
          </div>

          {(projectFilter === 'All' || projects.filter((project) => project.category === projectFilter).length > 6) && (
            <button type="button" className="show-more-button reveal" onClick={() => setShowAllProjects((show) => !show)}>
              {showAllProjects ? 'Show fewer projects' : 'View all projects'}
              <Icon name="chevron" size={19} />
            </button>
          )}
        </section>

        <section className="section-wrap content-section impact-section">
          <div className="impact-card reveal">
            <div>
              <span className="impact-label"><Icon name="spark" size={18} /> What I bring</span>
              <h2>Structured thinking from algorithm to implementation.</h2>
            </div>
            <div className="impact-points">
              <div><strong>01</strong><span>Translate ambiguous problems into testable engineering steps.</span></div>
              <div><strong>02</strong><span>Bridge AI models, sensors, embedded control, and user interfaces.</span></div>
              <div><strong>03</strong><span>Learn quickly, document clearly, and own delivery.</span></div>
            </div>
          </div>
        </section>

        <section id="contact" className="section-wrap content-section contact-section">
          <div className="contact-card reveal">
            <div className="contact-copy">
              <span className="eyebrow"><span className="status-dot" /> Available for new opportunities</span>
              <h2>Have an AI, robotics, or embedded challenge?</h2>
              <p>Let’s discuss internships, research collaborations, engineering roles, or practical projects that need a builder across software and hardware.</p>
              <a className="primary-button" href={`mailto:${personal.email}?subject=Opportunity%20for%20Astha%20Verma`}>
                Start a conversation <Icon name="arrow" />
              </a>
            </div>
            <div className="contact-links">
              <a href={`mailto:${personal.email}`}><span><Icon name="mail" /></span><div><small>Email</small><strong>{personal.email}</strong></div><Icon name="external" size={18} /></a>
              <a href={personal.linkedin} target="_blank" rel="noreferrer"><span><Icon name="linkedin" /></span><div><small>LinkedIn</small><strong>astha-verma-70a37a240</strong></div><Icon name="external" size={18} /></a>
              <a href={personal.github} target="_blank" rel="noreferrer"><span><Icon name="github" /></span><div><small>GitHub</small><strong>asthasprojecthub</strong></div><Icon name="external" size={18} /></a>
              <a href={`tel:${personal.phone.replace(/\s/g, '')}`}><span><Icon name="phone" /></span><div><small>Phone</small><strong>{personal.phone}</strong></div><Icon name="external" size={18} /></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer section-wrap">
        <a className="brand" href="#home" onClick={(event) => scrollToSection(event, 'home')}><span className="brand-mark">AV</span><span className="brand-name">Astha Verma</span></a>
        <p>Robotics, AI, computer vision, embedded systems, and web development.</p>
        <div><a href={personal.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Icon name="linkedin" /></a><a href={personal.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Icon name="github" /></a><a href={`mailto:${personal.email}`} aria-label="Email"><Icon name="mail" /></a></div>
        <small>© {new Date().getFullYear()} Astha Verma. Built with React.</small>
      </footer>

      {activeProject && (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setActiveProject(null); }}>
          <article className="project-modal" role="dialog" aria-modal="true" aria-labelledby="project-modal-title">
            <button className="modal-close" type="button" onClick={() => setActiveProject(null)} aria-label="Close project details"><Icon name="close" /></button>
            <div className="modal-media">
              {activeProject.image ? <img src={activeProject.image} alt="" /> : <ProjectVisual type={activeProject.visual} />}
            </div>
            <div className="modal-content">
              <div className="project-period"><span>{activeProject.period}</span><strong>{activeProject.category}</strong></div>
              <h2 id="project-modal-title">{activeProject.title}</h2>
              <p>{activeProject.description}</p>
              <div className="modal-metric"><small>Key outcome</small><strong>{activeProject.metric}</strong></div>
              <div className="project-tech large">{activeProject.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
            </div>
          </article>
        </div>
      )}
    </div>
  );
}

export default App;
