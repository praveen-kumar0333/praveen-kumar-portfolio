/* ==========================================================================
   Centralized Verified Portfolio Data
   --------------------------------------------------------------------------
   All project titles, repositories, live URLs, and descriptions come directly
   from Praveen Kumar's verified GitHub & Hugging Face repositories.
   ========================================================================== */

export const PROFILE = {
  initials: 'PK',
  name: 'Praveen Kumar',
  greeting: "Hi, I'm",
  subtitle: 'Game Developer | AI Engineer | Full Stack Developer',
  rotatingRoles: [
    'Game Developer',
    'AI Engineer',
    'Full Stack Developer',
    'Interactive Systems Builder',
  ],
  heroSummary:
    'Building cultural web games, retrieval-augmented and multi-agent AI applications, and full-stack platforms across React, Node.js, Python, and modern LLM tooling.',
  heroImage: '/src/assets/images/hero_gaming_scene_1798631921970.jpg',
  education: {
    degree: 'B.Tech CSE (AI & Data Science)',
    university: 'Sanjay Ghodawat University',
    expectedGraduation: '2029',
  },
  aboutParagraphs: [
    'I am a Computer Science undergraduate specializing in Artificial Intelligence and Data Science at Sanjay Ghodawat University, with an expected graduation in 2029. My work sits at the intersection of interactive game design, applied machine intelligence, and full-stack software engineering.',
    'Whether architecting multi-stage web games like Morya: The Festival Guardian, building RAG and multi-agent pipelines with Gemini, LangChain, and LangGraph, or shipping full-stack platforms such as Meridian Health HMS and NexusAI, I focus on systems that feel responsive and genuinely useful.',
    'I enjoy turning ideas into deployed prototypes and working software — learning continuously through hackathons, collaborative builds, and hands-on experimentation across Python, C++, and JavaScript.',
  ],
  pillars: [
    {
      title: 'Game Development',
      detail: 'Interactive web games, multi-stage gameplay loops, procedural audio, and responsive feel.',
    },
    {
      title: 'Artificial Intelligence',
      detail: 'Generative AI workflows, RAG architectures, LangChain/LangGraph agents, and Gemini apps.',
    },
    {
      title: 'Full Stack Engineering',
      detail: 'End-to-end applications built with React, Node.js, Express.js, MongoDB Atlas, and REST APIs.',
    },
  ],
  social: {
    github: 'https://github.com/praveen-kumar0333',
    linkedin: 'https://linkedin.com/in/praveen-kumar-865100369',
    email: 'devalapurapraveenkumar@gmail.com',
  },
  resume: {
    // Place your actual PDF at public/resume/Praveen_Kumar_Resume.pdf before setting isConfigured to true
    filePath: '/resume/Praveen_Kumar_Resume.pdf',
    fileName: 'Praveen_Kumar_Resume.pdf',
    isConfigured: false,
    note: 'Resume PDF not uploaded yet. Place your PDF at public/resume/Praveen_Kumar_Resume.pdf and set isConfigured to true in src/data/portfolioData.js.',
  },
};

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'games', label: 'Games' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];

export const DISCIPLINE_ITEMS = [
  'Game Development',
  'Artificial Intelligence',
  'Full Stack Systems',
  'RAG & LangGraph',
  'Interactive Experiences',
  'C++ & Python',
];

/* ==========================================================================
   Games Showcase — Verified Flagship Game from GitHub Repository
   Note: The repository does not contain bundled screenshot images or video
   files, so coverType uses a faithful SVG visual emblem instead of fake art.
   ========================================================================== */
export const GAMES = [
  {
    id: 'morya-the-festival-guardian',
    featured: true,
    isPlaceholder: false,
    category: 'Featured Game',
    title: 'Morya – The Festival Guardian',
    tagline: 'Build the celebration. Protect the spirit. Make Morya shine.',
    team: 'Team Morya Makers',
    genre: 'Cultural Web Game · Multi-Stage Festival Experience',
    statusLabel: 'Flagship Game · Live on Vercel',
    coverType: 'morya-emblem',
    coverImage: '',
    shortDescription:
      'A cultural web game celebrating the spirit, traditions, and eco-consciousness of Ganesh Chaturthi. Players guide preparations across four interactive stages culminating in the Grand Morya finale.',
    fullDescription:
      'Built by Team Morya Makers, MORYA: The Festival Guardian balances devotional artistry, rhythmic arcade action, and eco-conscious festival stewardship. It features a 4-stage Festival Mode, 4 timed Challenge Mode trials, 21 cosmetic collectibles across 5 categories, 12 unlockable achievements, a 4-pillar Festival Journey tracker, personal records saved in localStorage, and procedural Tanpura soundscapes synthesized with the Web Audio API.',
    technologies: [
      'React 19',
      'Vite 6',
      'Tailwind CSS v4',
      'Lucide React',
      'Motion',
      'Web Audio API',
      'localStorage',
    ],
    features: [
      'Stage 1 — Pandal Build: Interactive mandap decoration placement with torans, garlands, bells, diyas, and pillars.',
      'Stage 2 — Rangoli Rush: Pattern memorization and recreation across 3×3 to 5×5 symmetric mandala rounds.',
      'Stage 3 — Modak & Mushak: FPS-independent arcade prasad gathering with combo multipliers and Morya Fever mode.',
      'Stage 4 — Eco Celebration: 6 sustainable festival decision scenarios driving the Eco Spirit meter.',
      'Grand Morya Finale with 4 Guardian Ranks (Morya Master, Festival Champion, Morya Guardian, Festival Friend).',
      'Challenge Mode (4 timed trials), 21 Festival Collectibles, and 12 Achievements with local persistence.',
      'Procedural Tanpura drone and temple chimes via native Web Audio API plus prefers-reduced-motion support.',
    ],
    contribution:
      'Developed as part of Team Morya Makers (repository README credits Team Morya Makers; individual role breakdown is not specified in the repository).',
    gallery: [
      {
        id: 'morya-overview',
        type: 'morya-card',
        label: 'Morya Title Card (No repo screenshots available)',
        src: '',
      },
      {
        id: 'morya-stages',
        type: 'morya-stages',
        label: '4 Festival Stages & Grand Morya Overview',
        src: '',
      },
      {
        id: 'morya-video',
        type: 'video',
        label: 'Gameplay Video Slot (No video in repository yet)',
        src: '',
      },
    ],
    playUrl: 'https://morya-the-festival-guardian-6z5g9cd4k-praveenkumar03.vercel.app/',
    githubUrl: 'https://github.com/praveen-kumar0333/morya-the-festival-guardian',
  },
];

/* ==========================================================================
   Featured Software & AI Projects (Verified Repositories)
   ========================================================================== */
export const PROJECTS = [
  {
    id: 'nexus-ai',
    title: 'NexusAI',
    featured: true,
    category: 'Generative AI · Full Stack',
    coverType: 'image',
    coverImage: '/src/assets/images/project_cover_nexus_1798631922976.jpg',
    accent: 'violet',
    description:
      'Autonomous Business Intelligence and Workflow Automation Platform combining Generative AI, RAG, multi-agent orchestration, and human-in-the-loop approvals to analyze documents and automate operational tasks.',
    highlights: [
      'Multi-agent orchestration powered by Google Gemini and LangGraph',
      'Enterprise RAG knowledge base supporting PDF and TXT uploads with ChromaDB',
      'Business intelligence dashboard, persistent chat, and workflow checkpoints',
    ],
    techStack: [
      'React.js',
      'Node.js',
      'Express.js',
      'FastAPI',
      'Python',
      'MongoDB Atlas',
      'LangChain',
      'LangGraph',
      'Google Gemini',
      'ChromaDB',
    ],
    githubUrl: 'https://github.com/praveen-kumar0333/NexusAI',
    liveUrl: 'https://nexusai-pi-ochre.vercel.app/',
    sourceLabel: 'GitHub',
    demoLabel: 'Live Demo',
  },
  {
    id: 'meridian-health-hms',
    title: 'Meridian Health HMS',
    featured: true,
    category: 'Full Stack Web Application',
    coverType: 'image',
    coverImage: '/src/assets/images/project_cover_meridian_1798631923988.jpg',
    accent: 'cyan',
    description:
      'Web-based Hospital Management System connecting administrators, doctors, and patients with dedicated role-based portals, appointment workflows, medical records, billing, bed allocation, and emergency coordination.',
    highlights: [
      'Separate Admin, Doctor, and Patient portals with RBAC',
      'JWT authentication with HTTP-only cookies and bcryptjs password hashing',
      'Bed inventory, emergency requests, billing analytics, and messaging',
    ],
    techStack: [
      'React.js',
      'Vite',
      'JavaScript',
      'CSS',
      'Node.js',
      'Express.js',
      'MongoDB Atlas',
      'Mongoose',
      'JWT',
    ],
    githubUrl: 'https://github.com/praveen-kumar0333/meridian-health-hms',
    liveUrl: 'https://meridian-health-hms.vercel.app/login',
    sourceLabel: 'GitHub',
    demoLabel: 'Live Demo',
  },
  {
    id: 'ai-trading-agent',
    title: 'AI Trading Agent',
    featured: true,
    category: 'Agentic AI · Hugging Face Notebook',
    coverType: 'svg-trading',
    coverImage: '',
    accent: 'cyan',
    description:
      'Agentic trading notebook hosted on Hugging Face combining LangChain tool-calling agents, LangGraph, Google Gemini, Pydantic validation, and Finnhub market data queries inside a Python Colab workflow.',
    highlights: [
      'Uses LangChain create_agent, init_chat_model, and custom @tool definitions',
      'Integrates Finnhub API and Requests for financial data retrieval',
      'Published as a reproducible Jupyter notebook (Trading_Agent_!!.ipynb)',
    ],
    techStack: [
      'Python',
      'LangChain',
      'LangGraph',
      'Google Gemini',
      'Pydantic',
      'Finnhub API',
      'Hugging Face',
    ],
    githubUrl: 'https://huggingface.co/PraveenKumar03/Trading_Agent',
    liveUrl: '',
    sourceLabel: 'Hugging Face',
    demoLabel: '',
  },
  {
    id: 'personal-ai-study-assistant',
    title: 'Personal AI Study Assistant',
    featured: false,
    category: 'Generative AI · Multilingual App',
    coverType: 'svg-study',
    coverImage: '',
    accent: 'violet',
    description:
      'Interactive Gradio study companion powered by Google Gemini across 6 academic subjects, 5 customizable teaching personalities, and 5 languages including English, Kannada, Hindi, Telugu, and Marathi.',
    highlights: [
      'Supports General, Mathematics, Physics, Chemistry, CS, and AI subjects',
      '5 teaching modes: Friendly, Academic, High School, Strict, and LKG',
      'Multilingual responses hosted live on Hugging Face Spaces',
    ],
    techStack: ['Python', 'Gradio', 'Google GenAI', 'Gemini API', 'Hugging Face Spaces'],
    githubUrl: 'https://github.com/praveen-kumar0333/Study_Assistant',
    liveUrl: 'https://praveenkumar03-study-assistent.hf.space/',
    sourceLabel: 'GitHub',
    demoLabel: 'Live Demo',
  },
  {
    id: 'voice-ai-assistant',
    title: 'Voice AI Assistant',
    featured: false,
    category: 'Web Assistant · Accessibility',
    coverType: 'svg-voice',
    coverImage: '',
    accent: 'cyan',
    description:
      'Browser-based VoiceTask AI Assistant designed to answer educational questions, offer health tips and reminders, track medicine/meal/exercise schedules, provide one-click emergency help, and support multilingual text-to-speech.',
    highlights: [
      'Multilingual interface built for students, elders, and professionals',
      'Medicine, meal, and exercise schedule tracking with reminders',
      'Text-to-speech output and one-click emergency assistance panel',
    ],
    techStack: ['HTML', 'CSS', 'JavaScript', 'Web Speech / TTS'],
    githubUrl: 'https://github.com/praveen-kumar0333/Voice-AI-Assistant',
    liveUrl: 'https://praveen-kumar0333.github.io/Voice-AI-Assistant/',
    sourceLabel: 'GitHub',
    demoLabel: 'Live Demo',
  },
];

/* ==========================================================================
   Additional Projects (Compact Showcase)
   ========================================================================== */
export const ADDITIONAL_PROJECTS = [
  {
    id: 'time-adaptive-web',
    title: 'Time Adaptive Web',
    category: 'Frontend Experiment',
    description:
      'A lightweight web page that automatically switches its background theme based on the current time — light during daytime hours and dark in the evening and night. Initially generated with Antigravity and customized in VS Code.',
    techStack: ['HTML', 'CSS', 'JavaScript'],
    githubUrl: 'https://github.com/praveen-kumar0333/Time-Adaptive_Web',
    liveUrl: 'https://praveen-kumar0333.github.io/Time-Adaptive_Web/',
  },
];

/* ==========================================================================
   Technical Skills
   ========================================================================== */
export const SKILL_CATEGORIES = [
  { id: 'all', label: 'All Skills' },
  { id: 'languages', label: 'Languages' },
  { id: 'web', label: 'Web & Backend' },
  { id: 'ai', label: 'AI & Data' },
  { id: 'tools', label: 'Tools' },
];

export const SKILLS = [
  { name: 'Python', category: 'languages', groupLabel: 'Language', note: 'AI pipelines, scripting, automation', accent: 'cyan' },
  { name: 'C++', category: 'languages', groupLabel: 'Language', note: 'Systems thinking, performance, game logic', accent: 'violet' },
  { name: 'JavaScript', category: 'languages', groupLabel: 'Language', note: 'Modern ES6+ client and server logic', accent: 'cyan' },

  { name: 'React', category: 'web', groupLabel: 'Frontend', note: 'Modular component-driven interfaces', accent: 'cyan' },
  { name: 'Node.js', category: 'web', groupLabel: 'Backend', note: 'Event-driven server runtime', accent: 'violet' },
  { name: 'Express.js', category: 'web', groupLabel: 'Backend', note: 'REST APIs and middleware routing', accent: 'violet' },
  { name: 'MongoDB', category: 'web', groupLabel: 'Database', note: 'Document modeling and persistence', accent: 'cyan' },
  { name: 'HTML', category: 'web', groupLabel: 'Markup', note: 'Semantic accessible document structure', accent: 'violet' },
  { name: 'CSS', category: 'web', groupLabel: 'Styling', note: 'Responsive layouts, CSS3 animations', accent: 'cyan' },

  { name: 'Generative AI', category: 'ai', groupLabel: 'AI Engineering', note: 'LLM application design and prompting', accent: 'violet' },
  { name: 'RAG', category: 'ai', groupLabel: 'AI Architecture', note: 'Grounded retrieval-augmented systems', accent: 'cyan' },
  { name: 'LangChain', category: 'ai', groupLabel: 'AI Framework', note: 'Chains, tools, and agent orchestration', accent: 'violet' },

  { name: 'Git', category: 'tools', groupLabel: 'Version Control', note: 'Branching workflows and commit hygiene', accent: 'cyan' },
  { name: 'GitHub', category: 'tools', groupLabel: 'Collaboration', note: 'Repositories, pull requests, project hosting', accent: 'violet' },
];

/* ==========================================================================
   Achievements
   ========================================================================== */
export const ACHIEVEMENTS = [
  {
    id: 'sih-2026',
    title: 'Smart India Hackathon 2026',
    subtitle: 'Participation & Second-Round Shortlisting',
    year: '2026',
    badgeType: 'trophy',
    description:
      'Participated in Smart India Hackathon 2026 and earned shortlisting into the second round, collaborating under rapid ideation and engineering constraints.',
    accent: 'cyan',
  },
  {
    id: 'hackathon-participation',
    title: 'Hackathon Participation',
    subtitle: 'Collaborative Engineering & Rapid Prototyping',
    year: 'Ongoing',
    badgeType: 'zap',
    description:
      'Active participant in technical hackathons focused on building practical software prototypes, experimenting with AI tooling, and presenting solutions under tight deadlines.',
    accent: 'violet',
  },
  {
    id: 'grit-novice',
    title: 'GRIT Novice Badge',
    subtitle: 'Recognition for Consistency & Growth',
    year: 'Awarded',
    badgeType: 'award',
    description:
      'Earned the GRIT Novice Badge reflecting persistence, deliberate skill-building, and steady progression across computer science and development milestones.',
    accent: 'cyan',
  },
];
