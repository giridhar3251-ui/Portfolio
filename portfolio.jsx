import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  Award,
  Briefcase,
  Code2,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  Menu,
  Phone,
  Sparkles,
  X,
} from 'lucide-react';

const navigation = [
  ['About', 'about'],
  ['Journey', 'journey'],
  ['Work', 'work'],
  ['Recognition', 'recognition'],
];

const internships = [
  {
    role: 'Full-Stack Developer Intern',
    company: 'Codec Technologies',
    mode: 'Online',
    detail:
      'Integrated MySQL and PostgreSQL databases for efficient data storage and retrieval, and contributed across the application development lifecycle.',
  },
  {
    role: 'Web Development Intern',
    company: 'Emiglitz Technologies',
    mode: 'On-site',
    detail:
      'Built responsive web interfaces with HTML, CSS, and JavaScript; collaborated on website features and tested and debugged the results.',
  },
];

const skills = [
  { group: 'Languages', items: ['Java', 'Python', 'JavaScript'] },
  { group: 'Web', items: ['HTML', 'CSS', 'React'] },
  { group: 'Data', items: ['SQL', 'MySQL', 'PostgreSQL'] },
  { group: 'Tools', items: ['Git', 'GitHub', 'VS Code', 'Docker'] },
  { group: 'AI / ML', items: ['Machine Learning', 'Random Forest', 'CNN', 'TensorFlow'] },
  { group: 'Interests', items: ['Generative AI', 'NLP', 'RAG', 'Cybersecurity'] },
];

const patents = [
  'Cosmic Alchemy — tracing the nuclear fusion pathway from hydrogen to iron',
  'AI-powered drone technology for optimized pesticide control and fertilizer usage in crop disease detection',
  'Smart Campus — an automated attendance system using mobile geofencing',
];

const certifications = [
  'Cognizant — Software Engineering Job Simulation',
  'Tata Forage — GenAI Powered Data Analytics Job Simulation',
  'Tata Forage — Web Analytics',
  'Accenture — Modern AI, Machine Learning and Image Processing',
  'Wipro — Introduction to Cybersecurity',
];

const easing = [0.22, 1, 0.36, 1];

function Reveal({ children, className = '', delay = 0, ...props }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: reduceMotion ? 0 : 0.7, delay, ease: easing }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

function SectionHeading({ eyebrow, title, number }) {
  return (
    <Reveal className="section-heading">
      <span className="eyebrow"><span>{number}</span>{eyebrow}</span>
      <h2>{title}</h2>
    </Reveal>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      className={`site-header ${scrolled ? 'site-header--scrolled' : ''}`}
      initial={reduceMotion ? false : { y: -70, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: reduceMotion ? 0 : 0.7, ease: easing }}
    >
      <a className="brand" href="#home" aria-label="Giridhar K.R. home">
        <span className="brand-mark">GK</span>
        <span>GIRIDHAR <i>K.R.</i></span>
      </a>
      <nav className="desktop-nav" aria-label="Main navigation">
        {navigation.map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}
      </nav>
      <a className="header-contact" href="#contact">
        Let&apos;s talk <ArrowDownRight size={15} />
      </a>
      <button
        className="menu-toggle"
        type="button"
        aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? <X size={22} /> : <Menu size={22} />}
      </button>
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            className="mobile-nav"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.25 }}
          >
            {navigation.map(([label, id]) => (
              <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}</a>
            ))}
            <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

function Hero() {
  const reduceMotion = useReducedMotion();
  const [photoUrl, setPhotoUrl] = useState('/profile.png');

  useEffect(() => {
    fetch('/pic')
      .then((response) => response.ok ? response.text() : '')
      .then((url) => {
        const fallbackUrl = url.trim();
        if (/^https?:\/\//.test(fallbackUrl)) {
          setPhotoUrl((currentUrl) => currentUrl === '/170286.png' ? currentUrl : fallbackUrl);
          const photo = document.querySelector('.hero-photo');
          if (photo) photo.dataset.fallbackUrl = fallbackUrl;
        }
      })
      .catch(() => {});
  }, []);

  return (
    <section className="hero" id="home">
      <div className="hero-glow hero-glow--one" />
      <div className="hero-glow hero-glow--two" />
      <div className="hero-grain" />
      <div className="hero-content">
        <Reveal className="hero-copy">
          <p className="hero-kicker"><span className="status-dot" /> Computer Science &amp; Engineering · 2027</p>
          <h1>GIRIDHAR<br /><span>K. R.</span></h1>
          <p className="hero-subtitle">THE PORTFOLIO</p>
          <p className="hero-description">Full-stack development <b>·</b> AI / ML <b>·</b> Java</p>
          <div className="hero-actions">
            <a className="button button--primary" href="#work">Explore my work <ArrowRight size={17} /></a>
            <a className="button button--text" href="mailto:giridhar3251@gmail.com">Get in touch <ArrowDownRight size={16} /></a>
          </div>
        </Reveal>
        <motion.div
          className="hero-art"
          initial={reduceMotion ? false : { opacity: 0, scale: 0.88, x: 24 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: reduceMotion ? 0 : 1.1, delay: 0.25, ease: easing }}
        >
          <div className="hero-art-orbit hero-art-orbit--outer" />
          <div className="hero-art-orbit hero-art-orbit--inner" />
          <motion.div
            className="hero-photo-frame"
            animate={reduceMotion ? undefined : { y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <img
              className="hero-photo"
              src={photoUrl}
              alt="Giridhar K.R."
              fetchPriority="high"
              onError={(event) => {
                const image = event.currentTarget;
                const fallbackUrl = image.dataset.fallbackUrl;
                if (fallbackUrl && image.src !== fallbackUrl) {
                  image.src = fallbackUrl;
                } else {
                  image.hidden = true;
                }
              }}
            />
          </motion.div>
          <motion.div
            className="hero-stamp"
            animate={reduceMotion ? undefined : { rotate: [0, 360] }}
            transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
          ><Sparkles size={23} /></motion.div>
          <div className="hero-art-caption">COIMBATORE, INDIA <span>11°N · 77°E</span></div>
        </motion.div>
      </div>
      <a className="scroll-cue" href="#about"><span>Scroll to explore</span><ArrowDown size={15} /></a>
      <div className="hero-index">PORTFOLIO <span>01 — 06</span></div>
    </section>
  );
}

function About() {
  return (
    <section className="section about-section" id="about">
      <div className="section-grid">
        <SectionHeading eyebrow="A little about me" title={<>Curious by nature.<br /><em>Builder by choice.</em></>} number="01" />
        <Reveal className="about-copy" delay={0.12}>
          <p className="lead-copy">I&apos;m a Computer Science and Engineering student at V.S.B. College of Engineering Technical Campus, exploring how thoughtful software and AI can solve real-world problems.</p>
          <p>From full-stack web development to machine learning and cybersecurity, I enjoy learning across disciplines, turning ideas into useful tools, and growing through hands-on work.</p>
          <a className="inline-link" href="mailto:giridhar3251@gmail.com">Say hello <ArrowRight size={16} /></a>
        </Reveal>
      </div>
      <Reveal className="facts-row">
        <div><span className="fact-number">2027</span><span className="fact-label">Expected graduation</span></div>
        <div><span className="fact-number">7.74</span><span className="fact-label">CGPA · through 6th semester</span></div>
        <div><span className="fact-number">03</span><span className="fact-label">Patent topics</span></div>
        <div><span className="fact-number">02</span><span className="fact-label">Internship experiences</span></div>
      </Reveal>
    </section>
  );
}

function Journey() {
  return (
    <section className="section journey-section" id="journey">
      <SectionHeading eyebrow="The journey so far" title={<>Learning in class.<br /><em>Building in the real world.</em></>} number="02" />
      <div className="journey-grid">
        <Reveal className="journey-column">
          <h3><GraduationCap size={18} /> Education</h3>
          <article className="journey-card">
            <span className="card-period">EXPECTED MAY 2027</span>
            <h4>Computer Science and Engineering</h4>
            <p>V.S.B. College of Engineering Technical Campus</p>
            <span className="card-note">Coimbatore, Tamil Nadu · CGPA 7.74 through 6th semester</span>
          </article>
          <article className="journey-card journey-card--compact">
            <span className="card-period">2022 — 2023</span>
            <h4>Higher Secondary Certificate</h4>
            <p>Saraswathi Ramachandran Vidyalaya Matric Hr. Sec. School</p>
            <span className="card-note">Coimbatore, Tamil Nadu · HSC 68%</span>
          </article>
        </Reveal>
        <Reveal className="journey-column" delay={0.12}>
          <h3><Briefcase size={18} /> Internships</h3>
          {internships.map((internship) => (
            <article className="journey-card" key={internship.company}>
              <span className="card-period">{internship.mode.toUpperCase()}</span>
              <h4>{internship.role}</h4>
              <p>{internship.company}</p>
              <span className="card-note">{internship.detail}</span>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

function Work() {
  const reduceMotion = useReducedMotion();
  return (
    <section className="section work-section" id="work">
      <SectionHeading eyebrow="Selected work" title={<>One project.<br /><em>Many ways to make a difference.</em></>} number="03" />
      <Reveal className="project-card">
        <div className="project-visual">
          <div className="project-visual-glow" />
          <motion.div
            className="project-scan"
            animate={reduceMotion ? undefined : { y: ['-110%', '320%'] }}
            transition={{ duration: 5, repeat: Infinity, repeatDelay: 1.4, ease: 'linear' }}
          />
          <div className="project-crosshair project-crosshair--one" />
          <div className="project-crosshair project-crosshair--two" />
          <div className="project-visual-title"><span>AI / ML</span><strong>HEALTH<br />INTELLIGENCE</strong><i>DUAL-MODULE DIAGNOSTICS</i></div>
          <div className="project-visual-index">PROJECT 001 <span>FEATURED WORK</span></div>
        </div>
        <div className="project-details">
          <div className="project-type"><Code2 size={15} /> MACHINE LEARNING · FULL STACK</div>
          <h3>AI-Powered<br /><em>Disease Prediction</em></h3>
          <p>A dual-module diagnostic platform that pairs a symptom-based Random Forest predictor with a CNN image classifier for skin conditions.</p>
          <p className="project-secondary">A React interface captures symptoms or images and presents prediction results. The full stack is containerized with Docker for reproducible deployment.</p>
          <div className="tag-list">
            {['React', 'Random Forest', 'CNN', 'TensorFlow', 'Docker'].map((tag) => <span key={tag}>{tag}</span>)}
          </div>
          <span className="project-note">A project in applied AI and accessible diagnostics</span>
        </div>
      </Reveal>
    </section>
  );
}

function Expertise() {
  return (
    <section className="section expertise-section">
      <div className="expertise-heading">
        <SectionHeading eyebrow="Tools of the trade" title={<>A growing<br /><em>toolkit.</em></>} number="04" />
        <Reveal className="expertise-intro" delay={0.1}>
          <p>Technology is a means to make something useful. These are the languages, platforms, and ideas I&apos;m working with today.</p>
        </Reveal>
      </div>
      <div className="skill-grid">
        {skills.map((skill, index) => (
          <Reveal className="skill-card" key={skill.group} delay={index * 0.055}>
            <span className="skill-index">0{index + 1}</span>
            <h3>{skill.group}</h3>
            <div className="skill-tags">{skill.items.map((item) => <span key={item}>{item}</span>)}</div>
          </Reveal>
        ))}
      </div>
      <Reveal className="interest-strip">
        <span>ALSO EXPLORING</span>
        <p>Generative AI <i>·</i> NLP <i>·</i> RAG <i>·</i> Network Security <i>·</i> Ethical Hacking <i>·</i> IoT Security</p>
      </Reveal>
    </section>
  );
}

function Recognition() {
  return (
    <section className="section recognition-section" id="recognition">
      <SectionHeading eyebrow="Ideas & milestones" title={<>Work worth<br /><em>putting forward.</em></>} number="05" />
      <div className="recognition-grid">
        <Reveal className="recognition-panel patent-panel">
          <div className="panel-heading"><Award size={18} /><span>Patent topics</span></div>
          <ol>{patents.map((patent, index) => <li key={patent}><span>0{index + 1}</span><p>{patent}</p></li>)}</ol>
        </Reveal>
        <Reveal className="recognition-panel" delay={0.1}>
          <div className="panel-heading"><Sparkles size={17} /><span>Certifications</span></div>
          <ul className="cert-list">{certifications.map((cert) => <li key={cert}>{cert}<ArrowDownRight size={14} /></li>)}</ul>
          <div className="achievement-note"><span>HACKATHONS</span><p>Cognizant Technoverse · Smart India Hackathon</p></div>
        </Reveal>
      </div>
    </section>
  );
}

function Contact() {
  const socialLinks = [
    { label: 'GitHub', href: 'https://github.com/giridhar3251-ui', icon: Github },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/giridhar-kr-91a013377', icon: Linkedin },
  ];
  return (
    <section className="contact-section" id="contact">
      <div className="contact-glow" />
      <div className="contact-inner">
        <SectionHeading eyebrow="Have a good idea?" title={<>Let&apos;s make<br /><em>it happen.</em></>} number="06" />
        <Reveal className="contact-aside">
          <p>Open to learning, collaborating, and taking on new opportunities. I&apos;d be glad to hear from you.</p>
          <a className="contact-email" href="mailto:giridhar3251@gmail.com">giridhar3251@gmail.com <ArrowDownRight size={19} /></a>
          <div className="contact-meta">
            <a href="tel:+918438550309"><Phone size={15} /> +91 84385 50309</a>
            <span>Coimbatore, Tamil Nadu, India</span>
          </div>
          <div className="social-links">
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer">
                <Icon size={16} /> {label} <ArrowDownRight size={13} />
              </a>
            ))}
            <a href="mailto:giridhar3251@gmail.com"><Mail size={16} /> Email <ArrowDownRight size={13} /></a>
          </div>
        </Reveal>
      </div>
      <footer className="site-footer">
        <a className="brand" href="#home"><span className="brand-mark">GK</span><span>GIRIDHAR <i>K.R.</i></span></a>
        <span>© {new Date().getFullYear()} Giridhar K.R. · Made with curiosity.</span>
        <a href="#home">Back to top ↑</a>
      </footer>
    </section>
  );
}

export default function Portfolio() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0);
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  return (
    <div className="portfolio">
      <motion.div className="reading-progress" style={{ scaleX: progress }} aria-hidden="true" />
      <Header />
      <main>
        <Hero />
        <About />
        <Journey />
        <Work />
        <Expertise />
        <Recognition />
        <Contact />
      </main>
    </div>
  );
}
