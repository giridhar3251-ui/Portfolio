import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Github, Linkedin, Mail, ExternalLink, ChevronDown, Send } from 'lucide-react';

// ==================== ANIMATION VARIANTS ====================
const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: 'easeOut' }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};

const slideInLeft = {
  initial: { opacity: 0, x: -50 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.6 }
};

const slideInRight = {
  initial: { opacity: 0, x: 50 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.6 }
};

// ==================== COUNTER COMPONENT ====================
const Counter = ({ end, duration = 2 }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const increment = end / (duration * 100);
    const timer = setInterval(() => {
      start += increment;
      if (start < end) {
        setCount(Math.floor(start));
      } else {
        setCount(end);
        clearInterval(timer);
      }
    }, 10);
    return () => clearInterval(timer);
  }, [end, duration]);

  return count;
};

// ==================== HEADER COMPONENT ====================
const Header = ({ scrolled }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = ['Home', 'About', 'Experience', 'Projects', 'Certifications', 'Contact'];

  return (
    <motion.header
      className={`fixed w-full top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-slate-950/80 backdrop-blur-md shadow-lg' : 'bg-transparent'
        }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-6xl mx-auto px-4 h-20 flex items-center justify-between">
        <motion.div
          className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent"
          whileHover={{ scale: 1.05 }}
        >
          GK
        </motion.div>

        {/* Desktop Menu */}
        <nav className="hidden md:flex gap-8">
          {navItems.map((item) => (
            <motion.a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-slate-300 hover:text-blue-400 transition-colors relative group"
              whileHover={{ y: -2 }}
            >
              {item}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-400 group-hover:w-full transition-all duration-300"></span>
            </motion.a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <motion.a
          href="#contact"
          className="hidden md:block px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Let's Connect
        </motion.a>

        {/* Mobile Menu Button */}
        <motion.button
          className="md:hidden text-slate-300"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          whileTap={{ scale: 0.95 }}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </motion.button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            className="md:hidden bg-slate-950/95 backdrop-blur-md absolute w-full top-20 left-0"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <div className="flex flex-col gap-4 p-6">
              {navItems.map((item, idx) => (
                <motion.a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-slate-300 hover:text-blue-400 transition-colors"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

// ==================== HERO SECTION ====================
const Hero = () => {
  const floatingBadges = [
    { text: 'React', icon: '⚛️', color: 'text-cyan-400', bg: 'bg-cyan-400/10', border: 'border-cyan-400/30', delay: 0 },
    { text: 'Python', icon: '🐍', color: 'text-yellow-400', bg: 'bg-yellow-400/10', border: 'border-yellow-400/30', delay: 1.5 },
    { text: 'AI/ML', icon: '🤖', color: 'text-emerald-400', bg: 'bg-emerald-400/10', border: 'border-emerald-400/30', delay: 3 }
  ];

  return (
    <section id="home" className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 pt-20 relative overflow-hidden flex items-center">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-1/4 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[100px]"
          animate={{ y: [0, 50, 0], x: [0, 30, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-emerald-600/10 rounded-full blur-[100px]"
          animate={{ y: [0, -50, 0], x: [0, -30, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 lg:px-8 w-full relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div variants={staggerContainer} initial="initial" animate="animate" className="flex flex-col justify-center">
          <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 font-medium mb-6 w-max">
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
            Available for Opportunities
          </motion.div>

          <motion.h1
            variants={fadeInUp}
            className="text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight"
          >
            Hi, I'm <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-emerald-400 to-blue-500">
              Giridhar K.R.
            </span>
          </motion.h1>

          <motion.p
            variants={fadeInUp}
            className="text-xl lg:text-2xl text-slate-300 mb-6 font-light"
          >
            Software Developer & AI/ML Enthusiast
          </motion.p>

          <motion.p
            variants={fadeInUp}
            className="text-lg text-slate-400 mb-10 max-w-xl leading-relaxed"
          >
            Experienced Software Engineer building intelligent, scalable applications that solve complex real-world problems. Let's build something extraordinary together.
          </motion.p>

          <motion.div
            variants={fadeInUp}
            className="flex flex-wrap gap-4 items-center"
          >
            <motion.a
              href="#projects"
              className="px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-semibold transition-all flex items-center gap-2 group"
              whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(37, 99, 235, 0.4)' }}
              whileTap={{ scale: 0.95 }}
            >
              View My Work
              <motion.span animate={{ x: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>→</motion.span>
            </motion.a>
            <motion.button
              className="px-8 py-4 bg-slate-800/50 hover:bg-slate-800 text-white rounded-xl font-semibold border border-slate-700 hover:border-slate-600 transition-all backdrop-blur-md"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Download Resume
            </motion.button>
          </motion.div>

          {/* Social Links */}
          <motion.div
            variants={fadeInUp}
            className="flex gap-4 mt-12 items-center"
          >
            <span className="text-slate-500 mr-2 text-sm uppercase tracking-widest font-semibold">Connect</span>
            {[
              { icon: Github, href: 'https://github.com/giridhar3251-ui', label: 'GitHub' },
              { icon: Linkedin, href: 'https://linkedin.com/in/giridhar-kr-91a013377', label: 'LinkedIn' },
              { icon: Mail, href: 'mailto:giridhar3251@gmail.com', label: 'Email' }
            ].map(({ icon: Icon, href, label }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-slate-900 border border-slate-800 rounded-xl text-slate-400 hover:text-white hover:border-blue-500/50 hover:bg-blue-500/10 transition-all"
                whileHover={{ scale: 1.1, y: -2 }}
                title={label}
              >
                <Icon size={20} />
              </motion.a>
            ))}
          </motion.div>
        </motion.div>

        {/* Right Side - Floating Badges & Profile Graphic */}
        <motion.div
          className="hidden lg:flex justify-center items-center relative h-[600px]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          {/* Central Profile Element */}
          <motion.div
            className="w-[400px] h-[400px] rounded-full bg-gradient-to-tr from-blue-600/20 to-emerald-600/20 border border-slate-700/50 flex items-center justify-center backdrop-blur-sm relative z-10"
            animate={{ rotate: 360 }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          >
            <div className="w-[300px] h-[300px] rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center overflow-hidden">
              <div className="w-full h-full bg-gradient-to-br from-blue-500/10 to-emerald-500/10 flex items-center justify-center">
                <span className="text-8xl filter drop-shadow-[0_0_15px_rgba(59,130,246,0.5)]">👨‍💻</span>
              </div>
            </div>
          </motion.div>

          {/* Floating Badges */}
          {floatingBadges.map((badge, idx) => (
            <motion.div
              key={idx}
              className={`absolute flex items-center gap-3 px-6 py-3 rounded-2xl backdrop-blur-md border ${badge.bg} ${badge.border} shadow-2xl z-20`}
              initial={{ y: 0 }}
              animate={{
                y: [0, -20, 0],
                x: idx === 1 ? [0, 15, 0] : [0, -10, 0]
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                delay: badge.delay,
                ease: "easeInOut"
              }}
              style={{
                top: idx === 0 ? '15%' : idx === 1 ? '45%' : '75%',
                right: idx === 0 ? '10%' : idx === 1 ? '-5%' : '20%',
              }}
            >
              <span className="text-2xl">{badge.icon}</span>
              <span className={`font-bold ${badge.color}`}>{badge.text}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-20 flex flex-col items-center gap-2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <span className="text-slate-500 text-xs tracking-widest uppercase font-semibold">Scroll</span>
        <ChevronDown className="text-blue-500" size={24} />
      </motion.div>
    </section>
  );
};

// ==================== ABOUT SECTION ====================
const About = () => {
  const [activeTab, setActiveTab] = useState('Languages');

  const stats = [
    { label: 'CGPA', value: 7.81 },
    { label: 'Patents', value: 3 },
    { label: 'Certifications', value: 14 },
    { label: 'Internships', value: 2 }
  ];

  const skills = [
    {
      category: 'Languages',
      icon: '🔤',
      items: [
        { name: 'Java', level: 90 },
        { name: 'Python', level: 85 },
        { name: 'JavaScript', level: 80 }
      ]
    },
    {
      category: 'Web Tech',
      icon: '🌐',
      items: [
        { name: 'React', level: 85 },
        { name: 'HTML/CSS', level: 90 },
        { name: 'Tailwind CSS', level: 85 }
      ]
    },
    {
      category: 'AI/ML',
      icon: '🤖',
      items: [
        { name: 'TensorFlow', level: 75 },
        { name: 'scikit-learn', level: 80 },
        { name: 'GenAI', level: 70 }
      ]
    },
    {
      category: 'Backend',
      icon: '⚙️',
      items: [
        { name: 'FastAPI', level: 85 },
        { name: 'Node.js', level: 75 },
        { name: 'PostgreSQL', level: 80 }
      ]
    },
    {
      category: 'DevOps',
      icon: '🐳',
      items: [
        { name: 'Docker', level: 70 },
        { name: 'Git', level: 85 },
        { name: 'AWS', level: 60 }
      ]
    },
    {
      category: 'Security',
      icon: '🔒',
      items: [
        { name: 'Cybersecurity', level: 75 },
        { name: 'Cryptography', level: 70 },
        { name: 'Ethical Hacking', level: 65 }
      ]
    }
  ];

  return (
    <section id="about" className="py-24 bg-slate-950 relative">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/3 h-1/2 bg-blue-900/10 rounded-bl-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 lg:px-8 relative z-10">
        <motion.div
          className="flex flex-col items-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <span className="text-blue-500 font-semibold tracking-wider uppercase mb-2">Get To Know Me</span>
          <h2 className="text-4xl lg:text-5xl font-bold text-white">About Me</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-emerald-500 mt-6 rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Bio & Stats */}
          <div className="lg:col-span-5 space-y-8">
            <motion.div
              className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl p-8"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-bold text-white mb-6">Who am I?</h3>
              <p className="text-slate-300 leading-relaxed mb-4">
                I'm a passionate Software Engineer specializing in Full-Stack Development, AI/ML, and Cybersecurity. With hands-on professional experience at Emiglitz Technologies and Codec Technologies, I've architected robust applications and delivered innovative, high-impact projects.
              </p>
              <p className="text-slate-300 leading-relaxed">
                My journey involves creating intelligent solutions that bridge the gap between cutting-edge technology and real-world problems. I'm particularly interested in generative AI, computer vision, and secure systems architecture.
              </p>
            </motion.div>

            {/* Stats */}
            <motion.div
              className="grid grid-cols-2 gap-4"
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
            >
              {stats.map((stat, idx) => (
                <motion.div
                  key={idx}
                  variants={fadeInUp}
                  className="bg-slate-900/30 border border-slate-800 rounded-2xl p-6 flex flex-col items-center justify-center hover:border-blue-500/50 hover:bg-slate-800/50 transition-all group"
                >
                  <div className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400 mb-2 group-hover:scale-110 transition-transform">
                    <Counter end={typeof stat.value === 'number' ? stat.value : parseInt(stat.value)} />
                    {stat.label === 'CGPA' && <span className="text-2xl"></span>}
                    {stat.label !== 'CGPA' && <span className="text-2xl">+</span>}
                  </div>
                  <div className="text-slate-400 font-medium">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Skills Tabs */}
          <motion.div
            className="lg:col-span-7 bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl p-8"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-white mb-8">My Expertise</h3>

            {/* Tab Headers */}
            <div className="flex flex-wrap gap-2 mb-8 border-b border-slate-800 pb-4">
              {skills.map((skill) => (
                <button
                  key={skill.category}
                  onClick={() => setActiveTab(skill.category)}
                  className={`px-4 py-2 rounded-lg font-medium transition-all flex items-center gap-2 ${activeTab === skill.category
                      ? 'bg-blue-500 text-white shadow-[0_0_15px_rgba(59,130,246,0.3)]'
                      : 'bg-slate-800/50 text-slate-400 hover:bg-slate-800 hover:text-white'
                    }`}
                >
                  <span>{skill.icon}</span>
                  {skill.category}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="min-h-[300px]">
              <AnimatePresence mode="wait">
                {skills.map((skill) => (
                  activeTab === skill.category && (
                    <motion.div
                      key={skill.category}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-6"
                    >
                      {skill.items.map((item, idx) => (
                        <div key={idx}>
                          <div className="flex justify-between text-slate-300 mb-2">
                            <span className="font-medium text-lg">{item.name}</span>
                            <span>{item.level}%</span>
                          </div>
                          <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                            <motion.div
                              className="h-full bg-gradient-to-r from-blue-500 to-emerald-500"
                              initial={{ width: 0 }}
                              animate={{ width: `${item.level}%` }}
                              transition={{ duration: 1, delay: 0.2 }}
                            />
                          </div>
                        </div>
                      ))}
                    </motion.div>
                  )
                ))}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// ==================== EXPERIENCE SECTION ====================
const Experience = () => {
  const experiences = [
    {
      role: 'Full-Stack Developer',
      company: 'Emiglitz Technologies',
      duration: 'May 2024 - Present',
      description: 'Architecting and developing full-stack applications using React, Node.js, and PostgreSQL. Designing secure authentication systems and highly scalable database schemas.',
      icon: '💼',
      color: 'blue'
    },
    {
      role: 'AI/ML Engineer',
      company: 'Codec Technologies',
      duration: 'Jan 2024 - April 2024',
      description: 'Developed computer vision models for defect detection. Optimized and deployed TensorFlow models for edge devices, improving inference speed significantly.',
      icon: '🤖',
      color: 'emerald'
    },
    {
      role: 'B.E. Computer Science',
      company: 'V.S.B College of Engineering',
      duration: '2021 - 2025',
      description: 'Specializing in software engineering and artificial intelligence. CGPA: 7.81. Active participant in hackathons and tech clubs.',
      icon: '🎓',
      color: 'purple'
    }
  ];

  return (
    <section id="experience" className="py-24 bg-slate-900 relative">
      <div className="max-w-4xl mx-auto px-4 relative z-10">
        <motion.div
          className="flex flex-col items-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <span className="text-blue-500 font-semibold tracking-wider uppercase mb-2">My Journey</span>
          <h2 className="text-4xl lg:text-5xl font-bold text-white">Experience & Education</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-emerald-500 mt-6 rounded-full"></div>
        </motion.div>

        <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-700 before:to-transparent">
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.2 }}
              viewport={{ once: true, margin: "-100px" }}
            >
              <div className={`flex items-center justify-center w-10 h-10 rounded-full border-4 border-slate-900 bg-slate-800 text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10`}>
                {exp.icon}
              </div>

              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-2xl bg-slate-800/50 backdrop-blur-sm border border-slate-700 hover:border-blue-500/50 transition-colors">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-2">
                  <h3 className="font-bold text-xl text-white">{exp.role}</h3>
                  <span className={`text-sm font-medium text-blue-400`}>{exp.duration}</span>
                </div>
                <h4 className="text-slate-300 font-medium mb-4">{exp.company}</h4>
                <p className="text-slate-400 leading-relaxed">{exp.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ==================== PROJECTS SECTION ====================
const Projects = () => {
  const projects = [
    {
      title: 'AI-Powered Disease Prediction Platform',
      description: 'Dual-module diagnostic system combining symptom analysis and image-based classification using ML.',
      tags: ['React', 'FastAPI', 'TensorFlow', 'Docker'],
      metrics: ['95%+ Accuracy', '50+ Classes', '<2s Latency'],
      gradient: 'from-blue-500 to-cyan-500',
      imagePlaceholder: '🏥'
    }
  ];

  return (
    <section id="projects" className="py-24 bg-slate-950 relative">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <motion.div
          className="flex flex-col items-center mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <span className="text-blue-500 font-semibold tracking-wider uppercase mb-2">Portfolio</span>
          <h2 className="text-4xl lg:text-5xl font-bold text-white">Featured Projects</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-emerald-500 mt-6 rounded-full"></div>
        </motion.div>

        <div className="space-y-32">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              className={`flex flex-col lg:flex-row items-center gap-12 lg:gap-20 ${idx % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true, margin: "-100px" }}
            >
              {/* Project Visual */}
              <div className="w-full lg:w-1/2">
                <motion.div
                  className={`aspect-video rounded-3xl bg-gradient-to-br ${project.gradient} p-1 shadow-2xl relative group`}
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="w-full h-full bg-slate-900 rounded-[22px] flex items-center justify-center overflow-hidden relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent z-10 pointer-events-none"></div>
                    <span className="text-9xl filter drop-shadow-2xl group-hover:scale-110 transition-transform duration-500">{project.imagePlaceholder}</span>
                  </div>
                </motion.div>
              </div>

              {/* Project Content */}
              <div className="w-full lg:w-1/2 space-y-6">
                <h3 className={`text-3xl lg:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r ${project.gradient}`}>
                  {project.title}
                </h3>

                <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 p-6 rounded-2xl relative z-10 lg:-ml-10">
                  <p className="text-slate-300 text-lg leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-3">
                  {project.tags.map((tag, i) => (
                    <span key={i} className="px-4 py-2 bg-slate-800 text-slate-300 rounded-lg text-sm font-medium border border-slate-700">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-4 pt-4 border-t border-slate-800">
                  {project.metrics.map((metric, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                      <span className="text-slate-400 font-medium">{metric}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-6">
                  <motion.a
                    href="#"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-white/5 hover:bg-white/10 text-white rounded-xl transition-colors border border-white/10"
                    whileHover={{ x: 5 }}
                  >
                    View Case Study <ExternalLink size={18} />
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ==================== CERTIFICATIONS SECTION ====================
const Certifications = () => {
  const certifications = [
    { org: 'Cognizant', title: 'Technoverse Hackathon', icon: '🏆' },
    { org: 'Tata Forage', title: 'Software Engineering Job Simulation', icon: '⚙️' },
    { org: 'Tata Forage', title: 'GenAI Powered Data Analytics', icon: '📊' },
    { org: 'Accenture', title: 'Web Analytics', icon: '📈' },
    { org: 'Wipro', title: 'Modern AI & Machine Learning', icon: '🤖' },
    { org: 'Wipro', title: 'Cybersecurity Essentials', icon: '🔒' },
    { org: 'Google', title: 'Cloud Fundamentals', icon: '☁️' }
  ];

  const achievements = [
    { title: 'Cognizant Technoverse Hackathon', subtitle: 'Participant & Innovator' },
    { title: 'Smart India Hackathon', subtitle: 'Participant & Problem Solver' },
    { title: '3 Patents Filed', subtitle: 'AI, Agriculture, Campus Tech' },
    { title: 'Strong Academic Record', subtitle: 'CGPA: 7.81 (V.S.B College)' }
  ];

  return (
    <section id="certifications" className="py-24 bg-slate-950">
      <div className="max-w-6xl mx-auto px-4">
        <motion.h2
          className="text-5xl font-bold text-white mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Certifications & Achievements
        </motion.h2>

        {/* Certifications Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          {certifications.map((cert, idx) => (
            <motion.div
              key={idx}
              variants={fadeInUp}
              className="bg-gradient-to-br from-slate-900/50 to-slate-800/50 backdrop-blur border border-slate-700 rounded-lg p-6 hover:border-blue-400 transition-all group cursor-pointer"
              whileHover={{ y: -10, boxShadow: '0 0 20px rgba(59, 130, 246, 0.3)' }}
            >
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">{cert.icon}</div>
              <h3 className="text-lg font-bold text-white mb-1">{cert.title}</h3>
              <p className="text-slate-400 text-sm">{cert.org}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Achievements */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          {achievements.map((achievement, idx) => (
            <motion.div
              key={idx}
              variants={fadeInUp}
              className="bg-gradient-to-r from-emerald-500/10 to-blue-500/10 backdrop-blur border border-emerald-500/30 rounded-lg p-8 hover:border-emerald-500/60 transition-all"
              whileHover={{ x: 10 }}
            >
              <h3 className="text-2xl font-bold text-white mb-2">{achievement.title}</h3>
              <p className="text-emerald-400">{achievement.subtitle}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

// ==================== CONTACT SECTION ====================
const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulate form submission
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setSubmitted(false), 4000);
    }, 1000);
  };

  return (
    <section id="contact" className="py-24 bg-gradient-to-b from-slate-950 to-blue-950">
      <div className="max-w-6xl mx-auto px-4">
        <motion.h2
          className="text-5xl font-bold text-white mb-16 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Let's Connect
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-white mb-8">Get In Touch</h3>

            <div className="space-y-6">
              <div>
                <p className="text-slate-400 mb-2">Email</p>
                <motion.a
                  href="mailto:giridhar3251@gmail.com"
                  className="text-blue-400 text-lg hover:text-blue-300 transition-colors"
                  whileHover={{ x: 10 }}
                >
                  giridhar3251@gmail.com
                </motion.a>
              </div>

              <div>
                <p className="text-slate-400 mb-2">Phone</p>
                <motion.a
                  href="tel:+918438550309"
                  className="text-blue-400 text-lg hover:text-blue-300 transition-colors"
                  whileHover={{ x: 10 }}
                >
                  +91 8438550309
                </motion.a>
              </div>

              <div>
                <p className="text-slate-400 mb-2">Location</p>
                <p className="text-blue-400 text-lg">Coimbatore, Tamil Nadu, India</p>
              </div>

              <div className="pt-6 border-t border-slate-700">
                <p className="text-slate-400 mb-4">Follow My Work</p>
                <div className="flex gap-4">
                  {[
                    { icon: Github, href: 'https://github.com', label: 'GitHub' },
                    { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' }
                  ].map(({ icon: Icon, href, label }) => (
                    <motion.a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 border border-slate-600 rounded-lg text-slate-400 hover:text-blue-400 hover:border-blue-400 transition-colors"
                      whileHover={{ scale: 1.1, y: -5 }}
                    >
                      <Icon size={20} />
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            onSubmit={handleSubmit}
            className="space-y-6"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div>
              <label className="block text-white mb-2 font-semibold">Name</label>
              <motion.input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-blue-400 transition-colors"
                placeholder="Your name"
                whileFocus={{ borderColor: '#3B82F6' }}
              />
            </div>

            <div>
              <label className="block text-white mb-2 font-semibold">Email</label>
              <motion.input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-blue-400 transition-colors"
                placeholder="your@email.com"
                whileFocus={{ borderColor: '#3B82F6' }}
              />
            </div>

            <div>
              <label className="block text-white mb-2 font-semibold">Subject</label>
              <motion.input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-blue-400 transition-colors"
                placeholder="Subject"
                whileFocus={{ borderColor: '#3B82F6' }}
              />
            </div>

            <div>
              <label className="block text-white mb-2 font-semibold">Message</label>
              <motion.textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows="5"
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-blue-400 transition-colors resize-none"
                placeholder="Your message..."
                whileFocus={{ borderColor: '#3B82F6' }}
              />
            </div>

            <motion.button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-500 hover:bg-blue-600 disabled:bg-slate-600 text-white font-bold py-3 rounded-lg transition-colors flex items-center justify-center gap-2"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {loading ? (
                <motion.div
                  className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity }}
                />
              ) : (
                <>
                  <Send size={18} /> Send Message
                </>
              )}
            </motion.button>

            {submitted && (
              <motion.div
                className="bg-emerald-500/20 border border-emerald-500 rounded-lg p-4 text-emerald-300 text-center"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                ✓ Message sent successfully! I'll get back to you soon.
              </motion.div>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
};

// ==================== FOOTER ====================
const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 border-t border-slate-800 py-12">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h4 className="text-white font-bold mb-4">About</h4>
            <p className="text-slate-400 text-sm">
              Full-stack developer passionate about building intelligent applications.
            </p>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-slate-400 text-sm">
              {['Home', 'About', 'Projects', 'Certifications'].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`} className="hover:text-blue-400 transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Connect</h4>
            <ul className="space-y-2 text-slate-400 text-sm">
              <li><a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors">GitHub</a></li>
              <li><a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors">LinkedIn</a></li>
              <li><a href="mailto:giridhar3251@gmail.com" className="hover:text-blue-400 transition-colors">Email</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Built With</h4>
            <p className="text-slate-400 text-sm space-y-1">
              <div>React & Framer Motion</div>
              <div>Tailwind CSS</div>
              <div>Modern Web Tech</div>
            </p>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 text-center text-slate-400 text-sm">
          <p>© {currentYear} Giridhar K.R. All rights reserved. | Designed & Built with ❤️</p>
        </div>
      </div>
    </footer>
  );
};

// ==================== MAIN APP ====================
export default function Portfolio() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="bg-slate-950 text-white overflow-hidden">
      <Header scrolled={scrolled} />
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Certifications />
      <Contact />
      <Footer />
    </div>
  );
}
