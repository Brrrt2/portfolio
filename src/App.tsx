import { useState, useEffect, useRef } from 'react';
import {
  Github,
  Linkedin,
  Mail,
  Facebook,
  Download,
  Server,
  Wrench,
  ExternalLink,
  Menu,
  X,
  ChevronDown,
  Zap,
  FlaskConical,
  ScrollText,
  Swords,
  Palette,
  TerminalSquare,
  CornerDownLeft,
} from 'lucide-react';

/* ------------------------------------------------------------------ */
/*  Terminal Easter Egg                                                */
/* ------------------------------------------------------------------ */

type Line = { kind: 'in' | 'out' | 'sys'; text: string };

const BIO_LINES: string[] = [
  '┌─────────────────────────────────────────────┐',
  '│  user:    albert                            │',
  '│  uid:     1337   gid:  devs                 │',
  '│  shell:   /bin/curiosity                    │',
  '└─────────────────────────────────────────────┘',
  '',
  'Albert Alcance — software engineer + IT support hybrid.',
  'Ships OCR systems, job platforms, and Python automations',
  'that quietly save humans from doing boring things.',
  '',
  '• 300+ hours of IT Admin internship survived',
  '• 5+ shipped projects (and counting)',
  '• Found outdoors when not pushing commits',
  '',
  'Type `help` to see what else this terminal does.',
];

const HELP_LINES: string[] = [
  'Available commands:',
  '  whoami / albert  →  who is this guy?',
  '  skills           →  what he fights with',
  '  projects         →  what he has shipped',
  '  contact          →  how to reach him',
  '  ls               →  list sections',
  '  cd <section>     →  jump to a section',
  '  sudo hire albert →  ¯\\_(ツ)_/¯',
  '  clear            →  wipe the screen',
  '  exit             →  close terminal  (Esc also works)',
];

const SKILLS_LINES: string[] = [
  'inventory check…',
  '  Spell Book      → JavaScript, TypeScript, Python, SQL, HTML, CSS',
  '  Battle Stance   → React, Tailwind, Vite, Next.js',
  '  Engine Room     → Node.js, Supabase, Firebase, Flask',
  '  Potions Lab     → Pandas, NumPy, Seaborn, Matplotlib, TensorFlow',
  '  Quest Gear      → Git, ESLint, PostCSS, VS Code, Cursor',
  "  Bard's Kit      → Figma, Canva, Photoshop, Premiere Pro",
];

const PROJECTS_LINES: string[] = [
  'shipped/',
  '  ├─ logix/           receipts that read themselves (TrOCR + NER)',
  '  ├─ jobsetgo/        a job board with matching that actually matches',
  '  └─ data-automation/ 20+ hrs/week saved, nobody noticed (which is the point)',
];

const CONTACT_LINES: string[] = [
  'open a ticket:',
  '  email     jalbertalcance@gmail.com',
  '  linkedin  /in/john-albert-alcance-4453b5308',
  '  github    /Brrrt2',
  'SLA: usually same day. definitely same week.',
];

const SECTIONS = ['home', 'about', 'skills', 'portfolio', 'contact'] as const;

function Terminal({
  open,
  onClose,
  onJump,
}: {
  open: boolean;
  onClose: () => void;
  onJump: (id: string) => void;
}) {
  const [history, setHistory] = useState<Line[]>([]);
  const [input, setInput] = useState('');
  const [booted, setBooted] = useState(false);
  const bodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Boot sequence — print the bio on first open
  useEffect(() => {
    if (!open || booted) return;
    setBooted(true);
    let i = 0;
    const tick = () => {
      if (i >= BIO_LINES.length) return;
      setHistory((h) => [...h, { kind: 'sys', text: BIO_LINES[i] }]);
      i += 1;
      setTimeout(tick, 35);
    };
    tick();
  }, [open, booted]);

  // Auto-scroll + focus
  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [history]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  // Esc to close
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const print = (lines: string[], kind: Line['kind'] = 'out') =>
    setHistory((h) => [...h, ...lines.map((text) => ({ kind, text }))]);

  const handleCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    setHistory((h) => [...h, { kind: 'in', text: `albert@portfolio:~$ ${raw}` }]);
    if (!cmd) return;

    if (cmd === 'whoami' || cmd === 'albert' || cmd === 'about') {
      print(BIO_LINES, 'sys');
      return;
    }
    if (cmd === 'help' || cmd === '?') {
      print(HELP_LINES);
      return;
    }
    if (cmd === 'skills') {
      print(SKILLS_LINES);
      return;
    }
    if (cmd === 'projects' || cmd === 'ls shipped') {
      print(PROJECTS_LINES);
      return;
    }
    if (cmd === 'contact') {
      print(CONTACT_LINES);
      return;
    }
    if (cmd === 'ls') {
      print(['sections/', ...SECTIONS.map((s) => `  ${s}/`)]);
      return;
    }
    if (cmd.startsWith('cd ')) {
      const target = cmd.slice(3).replace('/', '').trim();
      if ((SECTIONS as readonly string[]).includes(target)) {
        print([`navigating to /${target}…`]);
        onJump(target);
        setTimeout(onClose, 350);
        return;
      }
      print([`cd: no such section: ${target}`]);
      return;
    }
    if (cmd === 'sudo hire albert') {
      print([
        '[sudo] password for hiring-manager: ********',
        '✓ hire request accepted.',
        '→ email jalbertalcance@gmail.com to finalize.',
      ]);
      return;
    }
    if (cmd === 'clear' || cmd === 'cls') {
      setHistory([]);
      return;
    }
    if (cmd === 'exit' || cmd === 'close' || cmd === 'quit') {
      onClose();
      return;
    }
    if (cmd === 'date') {
      print([new Date().toString()]);
      return;
    }
    print([`command not found: ${cmd}  —  try \`help\``]);
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-2 sm:p-6 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-terminal-in w-full max-w-2xl bg-slate-950/95 border border-purple-500/40 rounded-xl shadow-2xl overflow-hidden font-mono"
      >
        {/* Title bar */}
        <div className="flex items-center justify-between px-4 py-2 bg-slate-900 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-red-500"></span>
            <span className="w-3 h-3 rounded-full bg-yellow-500"></span>
            <span className="w-3 h-3 rounded-full bg-green-500"></span>
            <span className="ml-3 text-xs text-slate-400">albert@portfolio: ~</span>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white transition-colors"
            aria-label="Close terminal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div
          ref={bodyRef}
          className="h-[55vh] sm:h-[60vh] overflow-y-auto px-4 py-3 text-sm leading-6"
        >
          {history.map((l, i) => (
            <div
              key={i}
              className={
                l.kind === 'in'
                  ? 'text-slate-200'
                  : l.kind === 'sys'
                  ? 'text-purple-300'
                  : 'text-emerald-300'
              }
            >
              {l.text || ' '}
            </div>
          ))}

          {/* Prompt */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleCommand(input);
              setInput('');
            }}
            className="flex items-center gap-2 mt-1"
          >
            <span className="text-purple-400 select-none">albert@portfolio:~$</span>
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 bg-transparent outline-none text-slate-100 caret-purple-400"
              autoComplete="off"
              spellCheck={false}
              aria-label="Terminal input"
            />
          </form>
        </div>

        {/* Footer hint */}
        <div className="px-4 py-2 bg-slate-900/80 border-t border-slate-800 text-[11px] text-slate-500 flex items-center justify-between">
          <span>
            try <span className="text-purple-400">whoami</span> ·{' '}
            <span className="text-purple-400">help</span> ·{' '}
            <span className="text-purple-400">cd projects</span>
          </span>
          <span className="flex items-center gap-1">
            <CornerDownLeft className="w-3 h-3" /> to run · Esc to close
          </span>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Hero typewriter                                                    */
/* ------------------------------------------------------------------ */

function useTypewriter(words: string[], speed = 70, hold = 1400) {
  const [text, setText] = useState('');
  const [wIdx, setWIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[wIdx % words.length];
    const done = !deleting && text === word;
    const cleared = deleting && text === '';

    if (done) {
      const t = setTimeout(() => setDeleting(true), hold);
      return () => clearTimeout(t);
    }
    if (cleared) {
      setDeleting(false);
      setWIdx((i) => (i + 1) % words.length);
      return;
    }

    const t = setTimeout(
      () => {
        setText((prev) =>
          deleting ? word.slice(0, prev.length - 1) : word.slice(0, prev.length + 1)
        );
      },
      deleting ? Math.max(30, speed / 2) : speed
    );
    return () => clearTimeout(t);
  }, [text, deleting, wIdx, words, speed, hold]);

  return text;
}

/* ------------------------------------------------------------------ */
/*  App                                                                */
/* ------------------------------------------------------------------ */

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [termOpen, setTermOpen] = useState(false);
  const keyBufferRef = useRef('');

  const rotatingWord = useTypewriter(
    ['boring tasks.', 'crumpled receipts.', 'job hunts.', 'manual ETL.', 'help-desk tickets.'],
    70,
    1500
  );

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      const scrollPosition = window.scrollY + 200;

      for (const section of SECTIONS) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Easter-egg key listener: type "whoami" or "albert" anywhere; or backtick to toggle
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const typingInField =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable);

      // Backtick toggle always available (unless typing in a field)
      if (e.key === '`' && !typingInField) {
        e.preventDefault();
        setTermOpen((v) => !v);
        keyBufferRef.current = '';
        return;
      }

      if (typingInField) return;
      if (e.key.length !== 1) return;

      keyBufferRef.current = (keyBufferRef.current + e.key.toLowerCase()).slice(-12);
      if (
        keyBufferRef.current.endsWith('whoami') ||
        keyBufferRef.current.endsWith('albert')
      ) {
        setTermOpen(true);
        keyBufferRef.current = '';
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setIsMenuOpen(false);
    }
  };

  const handleResumeDownload = () => {
    const link = document.createElement('a');
    link.href = '/assets/John Albert Alcance Resume (1).pdf';
    link.download = 'John_Albert_Alcance_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  /* ------- Skills, in RPG dress ------- */
  const skillGroups = [
    {
      title: 'Spell Book',
      subtitle: 'Languages',
      level: 6,
      icon: ScrollText,
      gradient: 'from-purple-900/40 to-red-900/40',
      iconGradient: 'from-purple-500 to-red-500',
      border: 'border-purple-500/30 hover:border-purple-400/60',
      chipHover: 'hover:bg-purple-500/20 hover:text-purple-300 hover:border-purple-500/50',
      items: ['JavaScript', 'TypeScript', 'Python', 'SQL', 'HTML', 'CSS'],
    },
    {
      title: 'Battle Stance',
      subtitle: 'Frontend Stack',
      level: 4,
      icon: Swords,
      gradient: 'from-red-900/40 to-cyan-900/40',
      iconGradient: 'from-red-500 to-cyan-500',
      border: 'border-red-500/30 hover:border-red-400/60',
      chipHover: 'hover:bg-red-500/20 hover:text-red-300 hover:border-red-500/50',
      items: ['React', 'Tailwind CSS', 'Vite', 'Next.js'],
    },
    {
      title: 'Engine Room',
      subtitle: 'Backend Stack',
      level: 4,
      icon: Server,
      gradient: 'from-cyan-900/40 to-purple-900/40',
      iconGradient: 'from-cyan-500 to-purple-500',
      border: 'border-cyan-500/30 hover:border-cyan-400/60',
      chipHover: 'hover:bg-cyan-500/20 hover:text-cyan-300 hover:border-cyan-500/50',
      items: ['Node.js', 'Supabase', 'Firebase', 'Flask'],
    },
    {
      title: 'Potions Lab',
      subtitle: 'Data & ML',
      level: 5,
      icon: FlaskConical,
      gradient: 'from-purple-900/40 to-red-900/40',
      iconGradient: 'from-purple-500 to-red-500',
      border: 'border-purple-500/30 hover:border-purple-400/60',
      chipHover: 'hover:bg-purple-500/20 hover:text-purple-300 hover:border-purple-500/50',
      items: ['Pandas', 'NumPy', 'Seaborn', 'Matplotlib', 'TensorFlow'],
    },
    {
      title: 'Quest Gear',
      subtitle: 'Dev Tools',
      level: 5,
      icon: Wrench,
      gradient: 'from-red-900/40 to-orange-900/40',
      iconGradient: 'from-red-500 to-orange-500',
      border: 'border-red-500/30 hover:border-red-400/60',
      chipHover: 'hover:bg-red-500/20 hover:text-red-300 hover:border-red-500/50',
      items: ['Git', 'ESLint', 'PostCSS', 'VS Code', 'Cursor'],
    },
    {
      title: "Bard's Kit",
      subtitle: 'Design Tools',
      level: 4,
      icon: Palette,
      gradient: 'from-red-900/40 to-purple-900/40',
      iconGradient: 'from-red-500 to-purple-500',
      border: 'border-red-500/30 hover:border-red-400/60',
      chipHover: 'hover:bg-red-500/20 hover:text-red-300 hover:border-red-500/50',
      items: ['Figma', 'Canva', 'Adobe Photoshop', 'Adobe Premiere Pro'],
    },
  ];

  const projects = [
    {
      title: 'Logix',
      description:
        "Got tired of typing receipts by hand, so I taught a fine-tuned TrOCR + NER model to do it instead. Reads digital and printed receipts and files them like a very organized tiny intern.",
      tech: ['Node.js', 'Firebase', 'TrOCR', 'NER'],
      link: 'https://logix-final-dev.vercel.app/',
      icon: '/assets/logo.png',
      live: true,
    },
    {
      title: 'JobSetGo!',
      description:
        'A job platform where the matching algorithm actually matches — not just keyword bingo. Built with React, Next.js, and Supabase so resumes stop shouting into the void.',
      tech: ['React', 'Next.js', 'Supabase'],
      link: 'https://job-set-go.netlify.app',
      icon: '/assets/Jobsetgo.png',
      live: true,
    },
    {
      title: 'Data Processing Automation',
      description:
        'A pile of Python scripts that quietly saved my team 20+ hours a week. The kind of automation nobody notices — which is exactly the point.',
      tech: ['Python', 'Pandas', 'Automation'],
      link: '#',
      icon: Zap,
      live: false,
    },
  ];

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'portfolio', label: 'Projects' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Cursor Spotlight */}
      <div
        className="cursor-spotlight"
        style={{
          left: `${mousePosition.x}px`,
          top: `${mousePosition.y}px`,
        }}
      />

      {/* Header Navigation */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-slate-900/95 backdrop-blur-md shadow-lg border-b border-slate-700/50'
            : 'bg-transparent'
        }`}
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center gap-2">
              <img src="/assets/Profile.png" alt="image" className="w-10 h-10" />
              <span className="text-xl font-bold text-white">Albert</span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 relative group ${
                    activeSection === item.id
                      ? 'text-purple-400'
                      : 'text-slate-300 hover:text-purple-400'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-purple-500 to-red-500 transition-all duration-300 ${
                      activeSection === item.id ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </button>
              ))}
              <button
                onClick={() => setTermOpen(true)}
                className="ml-2 px-3 py-2 rounded-lg text-slate-400 hover:text-purple-300 border border-slate-700/60 hover:border-purple-500/50 transition-colors flex items-center gap-1.5 text-sm font-mono"
                title="Open terminal (or press `, or type whoami)"
              >
                <TerminalSquare className="w-4 h-4" />
                <span className="hidden lg:inline">whoami</span>
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-slate-300 hover:text-purple-400 transition-colors"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          <div
            className={`md:hidden overflow-hidden transition-all duration-300 ${
              isMenuOpen ? 'max-h-96 pb-4' : 'max-h-0'
            }`}
          >
            <div className="flex flex-col gap-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`px-4 py-3 rounded-lg font-medium text-left transition-all duration-300 ${
                    activeSection === item.id
                      ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30'
                      : 'text-slate-300 hover:bg-slate-800/50 hover:text-purple-400'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <button
                onClick={() => {
                  setIsMenuOpen(false);
                  setTermOpen(true);
                }}
                className="px-4 py-3 rounded-lg font-medium text-left text-slate-300 hover:bg-slate-800/50 hover:text-purple-400 flex items-center gap-2 font-mono"
              >
                <TerminalSquare className="w-4 h-4" /> whoami
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section
        id="home"
        className="min-h-screen flex items-center justify-center px-4 pt-32 pb-20 relative overflow-hidden"
      >
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: 'url(/assets/background.png)' }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/95 via-slate-900/90 to-slate-900/95"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-purple-900/20 via-transparent to-red-900/20"></div>
        </div>

        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500/20 rounded-full mix-blend-screen filter blur-xl opacity-30 animate-blob"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-red-500/20 rounded-full mix-blend-screen filter blur-xl opacity-30 animate-blob animation-delay-2000"></div>
          <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-cyan-500/20 rounded-full mix-blend-screen filter blur-xl opacity-30 animate-blob animation-delay-4000"></div>
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="mb-8 animate-fade-in">
            {/* Status pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 rounded-full bg-slate-800/60 backdrop-blur-md border border-purple-500/30 text-xs font-mono text-slate-300 animate-slide-up">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              available for hire · open to chat
            </div>

            <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 animate-slide-up">
              Hi, I&apos;m{' '}
              <span className="relative inline-block">
                <span
                  className="font-bold inline-block"
                  style={{
                    background: 'linear-gradient(135deg, #a855f7 0%, #ef4444 50%, #a855f7 100%)',
                    WebkitBackgroundClip: 'text',
                    backgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    boxDecorationBreak: 'clone',
                    WebkitBoxDecorationBreak: 'clone',
                  }}
                >
                  Albert
                </span>
                <span className="absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-r from-purple-500/50 to-red-500/50 -rotate-1 transform translate-y-1"></span>
              </span>
            </h1>

            <p className="text-xl md:text-3xl text-slate-100 mb-6 animate-slide-up animation-delay-200 font-semibold">
              I turn{' '}
              <span className="typewriter-caret text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-red-400">
                {rotatingWord || ' '}
              </span>
            </p>

            <p className="text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed animate-slide-up animation-delay-400">
              Software engineer with an IT-support brain. I&apos;ve taught a model to read receipts,
              built a job platform that actually matches people, and written Python that hands teams
              their evenings back.
            </p>
          </div>

          {/* CTAs */}
          <div className="flex flex-wrap justify-center gap-3 mb-8 animate-slide-up animation-delay-600">
            <button
              onClick={handleResumeDownload}
              className="group inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-purple-600 via-red-600 to-purple-600 text-white text-base md:text-lg font-semibold rounded-lg shadow-xl hover:shadow-2xl transition-all hover:-translate-y-1.5 hover:scale-105 relative overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-2">
                <Download className="w-5 h-5 group-hover:animate-bounce" />
                Grab the resume
              </span>
              <span className="absolute inset-0 bg-gradient-to-r from-red-600 via-purple-600 to-red-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
            </button>

            <button
              onClick={() => scrollToSection('portfolio')}
              className="group inline-flex items-center gap-2 px-8 py-4 bg-white/10 backdrop-blur-md text-white text-base md:text-lg font-semibold rounded-lg border border-white/20 hover:border-purple-400/60 hover:bg-white/15 transition-all hover:-translate-y-1.5 hover:scale-105"
            >
              See what I&apos;ve shipped
              <ChevronDown className="w-5 h-5 -rotate-90 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Quick socials */}
          <div className="flex flex-wrap justify-center gap-3 mb-4 animate-slide-up animation-delay-800">
            <a
              href="https://www.linkedin.com/in/john-albert-alcance-4453b5308/"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 px-4 py-2 bg-white/5 backdrop-blur-md text-slate-200 rounded-lg border border-white/10 hover:border-purple-400/50 hover:text-white text-sm transition-all hover:-translate-y-0.5"
            >
              <Linkedin className="w-4 h-4" />
              LinkedIn
            </a>
            <a
              href="https://github.com/Brrrt2"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 px-4 py-2 bg-white/5 backdrop-blur-md text-slate-200 rounded-lg border border-white/10 hover:border-purple-400/50 hover:text-white text-sm transition-all hover:-translate-y-0.5"
            >
              <Github className="w-4 h-4" />
              GitHub
            </a>
            <a
              href="https://www.facebook.com/albertalcance.ecnaclatrebla/"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 px-4 py-2 bg-white/5 backdrop-blur-md text-slate-200 rounded-lg border border-white/10 hover:border-purple-400/50 hover:text-white text-sm transition-all hover:-translate-y-0.5"
            >
              <Facebook className="w-4 h-4" />
              Facebook
            </a>
            <a
              href="mailto:jalbertalcance@gmail.com"
              className="group flex items-center gap-2 px-4 py-2 bg-white/5 backdrop-blur-md text-slate-200 rounded-lg border border-white/10 hover:border-purple-400/50 hover:text-white text-sm transition-all hover:-translate-y-0.5"
            >
              <Mail className="w-4 h-4" />
              Email
            </a>
          </div>

          {/* Easter-egg hint */}
          <p className="mt-6 text-xs text-slate-500 font-mono animate-slide-up animation-delay-800">
            psst — try typing <span className="text-purple-400">whoami</span> anywhere, or hit{' '}
            <kbd className="px-1.5 py-0.5 rounded bg-slate-800 border border-slate-700 text-slate-300">
              `
            </kbd>
          </p>

          <div className="mt-12 animate-bounce flex justify-center w-full">
            <button
              onClick={() => scrollToSection('about')}
              className="flex flex-col items-center gap-2 text-slate-400 hover:text-purple-400 transition-colors group"
            >
              <span className="text-sm font-medium">Scroll to explore</span>
              <ChevronDown className="w-6 h-6 group-hover:translate-y-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="py-20 px-4 bg-slate-800/50 backdrop-blur-sm relative overflow-hidden"
      >
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-4">About Me</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-red-500 mx-auto mb-16"></div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-lg text-slate-200 leading-relaxed">
                I&apos;m the kind of engineer who once got fed up with typing out receipts and
                fine-tuned an OCR model so I&apos;d never have to do it again. That&apos;s basically
                my whole vibe.
              </p>
              <p className="text-lg text-slate-300 leading-relaxed">
                My day job blends software engineering and IT support — 300+ hours as an IT Admin
                intern taught me that the best fix is the one that holds up at 2&nbsp;a.m. when
                nobody&apos;s watching. The OCR system, the job platform, the ETL scripts: all
                stuff that ships and stays shipped.
              </p>
              <p className="text-lg text-slate-300 leading-relaxed">
                Off-screen, you&apos;ll find me outdoors — hiking, lifting, generally moving — which
                is where most of my best ideas show up. The rest of my brain is busy learning
                whatever framework just dropped this week.
              </p>
            </div>
            <div className="relative">
              <div className="p-4 flex items-center justify-center rounded-lg">
                <img
                  src="/assets/profile2.jpg"
                  alt="image"
                  className="w-70 md:h-96 lg:h-96 rounded-lg shadow-lg"
                />
              </div>
              <div className="bg-gradient-to-br from-purple-900/50 to-red-900/50 backdrop-blur-md rounded-2xl p-8 shadow-xl transform hover:scale-105 transition-transform duration-300 border border-purple-500/20">
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center p-4 bg-slate-900/50 backdrop-blur-sm rounded-lg shadow-md border border-purple-500/20">
                    <div className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-red-400 mb-2">
                      300+
                    </div>
                    <div className="text-sm text-slate-300">Internship Hours</div>
                  </div>
                  <div className="text-center p-4 bg-slate-900/50 backdrop-blur-sm rounded-lg shadow-md border border-purple-500/20">
                    <div className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-cyan-400 mb-2">
                      5+
                    </div>
                    <div className="text-sm text-slate-300">Projects Shipped</div>
                  </div>
                  <div className="text-center p-4 bg-slate-900/50 backdrop-blur-sm rounded-lg shadow-md border border-purple-500/20">
                    <div className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 mb-2">
                      IT
                    </div>
                    <div className="text-sm text-slate-300">Admin Internship</div>
                  </div>
                  <div className="text-center p-4 bg-slate-900/50 backdrop-blur-sm rounded-lg shadow-md border border-purple-500/20">
                    <div className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-purple-400 mb-2">
                      ∞
                    </div>
                    <div className="text-sm text-slate-300">Always Leveling Up</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section — RPG style */}
      <section id="skills" className="py-20 px-4 bg-slate-900/80 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-4">
            Inventory & Loadout
          </h2>
          <p className="text-center text-slate-400 font-mono text-sm mb-6">
            class: <span className="text-purple-400">software engineer</span> · subclass:{' '}
            <span className="text-red-400">IT support</span>
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-red-500 mx-auto mb-16"></div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skillGroups.map((group) => {
              const Icon = group.icon;
              return (
                <div
                  key={group.title}
                  className={`group bg-gradient-to-br ${group.gradient} backdrop-blur-md p-8 rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border ${group.border}`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div
                        className={`p-3 bg-gradient-to-br ${group.iconGradient} rounded-lg group-hover:scale-110 transition-transform group-hover:rotate-6 shadow-lg`}
                      >
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-white leading-tight">
                          {group.title}
                        </h3>
                        <p className="text-xs uppercase tracking-wider text-slate-400 font-mono">
                          {group.subtitle}
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-mono px-2 py-1 rounded-md bg-slate-900/60 border border-slate-700/60 text-purple-300">
                      LV {group.level}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2 mt-5">
                    {group.items.map((tool) => (
                      <span
                        key={tool}
                        className={`px-3 py-1.5 bg-slate-900/60 backdrop-blur-sm text-slate-200 rounded-lg text-sm font-medium shadow-sm hover:shadow-md hover:scale-105 transition-all cursor-default border border-slate-700/50 ${group.chipHover}`}
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-20 px-4 bg-slate-800/50 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-4">
            Things I&apos;ve Shipped
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-red-500 mx-auto mb-16"></div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => {
              const isImage = typeof project.icon === 'string';
              const IconComponent = project.icon as React.ComponentType<{ className?: string }>;
              return (
                <div
                  key={index}
                  className="group bg-slate-900/50 backdrop-blur-md p-6 rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-3 border border-slate-700/50 hover:border-purple-500/50 relative overflow-hidden flex flex-col"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-500/0 to-red-500/0 group-hover:from-purple-500/10 group-hover:to-red-500/10 transition-all duration-300"></div>
                  <div className="relative z-10 flex flex-col h-full">
                    <div className="mb-4 flex items-center gap-3">
                      {isImage ? (
                        <img
                          src={project.icon as string}
                          alt={project.title + ' logo'}
                          className="w-16 h-16 object-contain group-hover:scale-110 transition-transform"
                        />
                      ) : (
                        <div className="p-2 bg-gradient-to-br from-purple-500 to-red-500 rounded-lg group-hover:scale-110 group-hover:rotate-6 transition-transform shadow-lg flex items-center justify-center">
                          <IconComponent className="w-5 h-5 text-white" />
                        </div>
                      )}
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-red-400 transition-all">
                          {project.title}
                        </h3>
                        <span
                          className={`inline-block mt-1 text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded ${
                            project.live
                              ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                              : 'bg-slate-700/40 text-slate-400 border border-slate-600/40'
                          }`}
                        >
                          {project.live ? '● live' : '◌ archived'}
                        </span>
                      </div>
                    </div>
                    <p className="text-slate-300 mb-4 leading-relaxed flex-1">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 bg-slate-800/50 text-slate-300 rounded-full text-xs font-medium hover:bg-purple-500/20 hover:text-purple-300 transition-colors cursor-default border border-slate-700/50"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    {project.live ? (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-red-400 hover:from-purple-300 hover:to-red-300 font-medium group/link"
                      >
                        <span>Visit project</span>
                        <ExternalLink className="w-4 h-4 text-purple-400 group-hover/link:text-red-400 group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform" />
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-2 text-slate-500 font-medium text-sm">
                        Internal tool · case study on request
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Section — support-ticket vibes */}
      <section id="contact" className="py-20 px-4 bg-slate-900/80 backdrop-blur-sm">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-4">
            Open a Ticket
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-red-500 mx-auto mb-8"></div>

          <p className="text-lg text-slate-300 text-center mb-3 max-w-2xl mx-auto">
            Got a project, a half-baked idea, or a really weird bug?{' '}
            <span className="text-white font-semibold">Drop a line.</span> I respond faster than
            most help desks.
          </p>
          <p className="text-sm font-mono text-slate-500 text-center mb-12">
            priority: <span className="text-purple-400">friendly</span> · SLA: usually same day,
            definitely same week
          </p>

          <div className="grid md:grid-cols-2 gap-6 mb-12">
            <a
              href="mailto:jalbertalcance@gmail.com"
              className="group flex items-center gap-4 p-6 bg-slate-800/50 backdrop-blur-md rounded-xl shadow-md hover:shadow-xl transition-all hover:-translate-y-2 border border-slate-700/50 hover:border-purple-500/50"
            >
              <div className="p-3 bg-purple-500/20 rounded-lg group-hover:bg-gradient-to-br group-hover:from-purple-500 group-hover:to-red-500 transition-all">
                <Mail className="w-6 h-6 text-purple-400 group-hover:text-white transition-colors" />
              </div>
              <div>
                <div className="font-semibold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-red-400 transition-all">
                  Email
                </div>
                <div className="text-sm text-slate-400">jalbertalcance@gmail.com</div>
              </div>
            </a>

            <a
              href="https://www.linkedin.com/in/john-albert-alcance-4453b5308/"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 p-6 bg-slate-800/50 backdrop-blur-md rounded-xl shadow-md hover:shadow-xl transition-all hover:-translate-y-2 border border-slate-700/50 hover:border-purple-500/50"
            >
              <div className="p-3 bg-purple-500/20 rounded-lg group-hover:bg-gradient-to-br group-hover:from-purple-500 group-hover:to-red-500 transition-all">
                <Linkedin className="w-6 h-6 text-purple-400 group-hover:text-white transition-colors" />
              </div>
              <div>
                <div className="font-semibold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-red-400 transition-all">
                  LinkedIn
                </div>
                <div className="text-sm text-slate-400">Let&apos;s connect</div>
              </div>
            </a>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="https://www.facebook.com/albertalcance.ecnaclatrebla/"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 px-6 py-3 bg-slate-800/50 backdrop-blur-md text-white rounded-lg shadow-md hover:shadow-xl transition-all hover:-translate-y-2 hover:scale-105 border border-slate-700/50 hover:border-purple-500/50"
            >
              <Facebook className="w-5 h-5 group-hover:scale-110 transition-transform" />
              <span className="font-medium">Facebook</span>
            </a>
            <a
              href="https://github.com/Brrrt2"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 px-6 py-3 bg-slate-800/50 backdrop-blur-md text-white rounded-lg shadow-md hover:shadow-xl transition-all hover:-translate-y-2 hover:scale-105 border border-slate-700/50 hover:border-purple-500/50"
            >
              <Github className="w-5 h-5 group-hover:scale-110 transition-transform" />
              <span className="font-medium">GitHub</span>
            </a>
            <button
              onClick={handleResumeDownload}
              className="group flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 via-red-600 to-purple-600 text-white rounded-lg shadow-md hover:shadow-xl transition-all hover:-translate-y-2 hover:scale-105"
            >
              <Download className="w-5 h-5 group-hover:animate-bounce" />
              <span className="font-medium">Download Resume</span>
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 bg-slate-950 border-t border-slate-800 text-white text-center">
        <p className="text-slate-400 text-sm">
          © 2026 Albert. Built with React &amp; Tailwind. Type{' '}
          <span className="font-mono text-purple-400">whoami</span> for a secret.
        </p>
      </footer>

      {/* Floating terminal launcher */}
      <button
        onClick={() => setTermOpen(true)}
        className="fixed bottom-6 right-6 z-40 p-3 rounded-full bg-gradient-to-br from-purple-600 to-red-600 text-white shadow-xl hover:shadow-2xl hover:scale-110 transition-all animate-float border border-purple-400/40"
        aria-label="Open terminal"
        title="Open terminal (or press `, or type whoami)"
      >
        <TerminalSquare className="w-5 h-5" />
      </button>

      <Terminal
        open={termOpen}
        onClose={() => setTermOpen(false)}
        onJump={(id) => scrollToSection(id)}
      />
    </div>
  );
}

export default App;
