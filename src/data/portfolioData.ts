export type ProjectCategory =
  | 'All'
  | 'Full-Stack & Systems'
  | 'Data Science & ML'
  | 'Real-Time Apps';

export type ProjectPreviewKind =
  | 'autocare-os'
  | 'autocare-budget'
  | 'ipl-masters'
  | 'monetra';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  accent: 'blue' | 'emerald';
  previewKind: ProjectPreviewKind;
  /**
   * Optional path to a real screenshot imported from src/assets/ later.
   * When omitted, the card renders the built-in interactive SVG architectural preview.
   */
  screenshot?: string;
  techStack: string[];
  summary: string;
  overview: string;
  architectureHighlights: string[];
  keyMetrics: { label: string; value: string }[];
  liveUrl: string;
  githubUrl: string;
}

export interface ResearchItem {
  id: string;
  badge: string;
  title: string;
  organization: string;
  period: string;
  accent: 'blue' | 'emerald';
  description: string;
  highlights: string[];
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  accent: 'blue' | 'emerald';
  skills: {
    name: string;
    focus: string;
  }[];
}

export const PROFILE = {
  brand: 'PG.',
  name: 'Priyansh Goel',
  headline: 'MCA (Data Science) Candidate · Full-Stack Developer & ML Enthusiast',
  subHeadline:
    'Building interactive web applications, embedded OS simulations, and data-driven dashboards with Python, React, TypeScript, and Machine Learning.',
  heroPitch:
    'Combining statistical Machine Learning & data analytics with responsive full-stack engineering—turning complex algorithms, real-time state, and telemetry into intuitive software.',
  availability: 'Open to Internships & Collaborations',
  education: {
    degree: 'Master of Computer Applications (MCA)',
    specialization: 'Specialization in Data Science',
    institution: 'CHRIST (Deemed to be University), Delhi NCR Campus, Ghaziabad',
    status: 'Current',
  },
  location: {
    city: 'Ghaziabad',
    state: 'Uttar Pradesh',
    country: 'India',
    label: 'Ghaziabad, India · IST',
  },
  links: {
    github: 'https://github.com/PriyanshGoel04',
    linkedin: 'https://www.linkedin.com/in/priyansh-goel-56a911221/',
    email: 'goelpriyansh2004@gmail.com',
    resume: '/resume/Priyansh_Goel_Resume.pdf',
  },
} as const;

export const HERO_STATS = [
  {
    id: 'papers',
    numericTarget: 45,
    suffix: '+',
    displayValue: '45+',
    label: 'Papers Reviewed',
    detail: 'Machine Unlearning SLR (2020–2026)',
    accent: 'blue' as const,
  },
  {
    id: 'projects',
    numericTarget: 4,
    suffix: '+',
    displayValue: '4+',
    label: 'Full-Stack & Data Projects',
    detail: 'Systems, ML Analytics & Real-Time Apps',
    accent: 'emerald' as const,
  },
  {
    id: 'degree',
    numericTarget: null,
    suffix: '',
    displayValue: 'MCA',
    label: 'Data Science Specialization',
    detail: 'CHRIST University, Delhi NCR',
    accent: 'blue' as const,
  },
];

export const TECH_STACK_ITEMS = [
  { name: 'Python', group: 'Data & ML' },
  { name: 'React', group: 'Frontend' },
  { name: 'TypeScript', group: 'Frontend' },
  { name: 'Vite', group: 'Tooling' },
  { name: 'Tailwind CSS', group: 'UI' },
  { name: 'Streamlit', group: 'Data Apps' },
  { name: 'Firebase', group: 'Real-Time' },
  { name: 'SQLite', group: 'Database' },
  { name: 'Pandas', group: 'Data & ML' },
  { name: 'LaTeX', group: 'Research' },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Full-Stack & Systems',
  'Data Science & ML',
  'Real-Time Apps',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'autocare-os',
    title: 'AutoCare OS v2.4',
    subtitle: 'Embedded Vehicle OS Simulator',
    category: 'Full-Stack & Systems',
    accent: 'blue',
    previewKind: 'autocare-os',
    techStack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
    summary:
      'Interactive browser-based embedded vehicle OS simulation modeling real-time CPU scheduling, memory translation, CAN-Bus synchronization, and flash storage.',
    overview:
      'AutoCare OS v2.4 brings core operating system internals into an interactive automotive telemetry workbench. Designed in React and TypeScript, it visualizes deterministic scheduling, virtual memory paging, hardware interrupts, and deadlock avoidance in real time.',
    architectureHighlights: [
      'Preemptive Priority, Round Robin, and SJF CPU scheduling with live interactive Gantt charts.',
      'Paging and TLB address translation simulator supporting LRU and FIFO page replacement policies.',
      'CAN-Bus Mutex locking and Resource Allocation Graph (RAG) cycle detection for deadlock resolution.',
      'ISR/DMA interrupt pipeline simulation paired with indexed automotive flash storage telemetry.',
    ],
    keyMetrics: [
      { label: 'Schedulers', value: 'Priority / RR / SJF' },
      { label: 'Memory Model', value: 'TLB + LRU / FIFO' },
      { label: 'Bus Sync', value: 'CAN-Bus Mutex + RAG' },
      { label: 'Storage I/O', value: 'ISR / DMA + Flash' },
    ],
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    id: 'autocare-budget',
    title: 'AutoCare Vehicle Management & Budget App',
    subtitle: 'Data Analytics & Maintenance Workbench',
    category: 'Data Science & ML',
    accent: 'emerald',
    previewKind: 'autocare-budget',
    techStack: ['Python', 'Streamlit', 'Pandas', 'Plotly', 'SQLite', 'IEEE SRS'],
    summary:
      'Dynamic maintenance & expense analytics dashboard supporting user-entered records, historical vehicle selectors, interactive charts, and zero-bloat data tables.',
    overview:
      'Built to turn raw vehicle service logs and fuel receipts into clear financial and maintenance insights. Backed by a formal 15-page IEEE Software Requirements Specification, the application emphasizes clean SQLite persistence and fast Pandas-driven visual exploration.',
    architectureHighlights: [
      'User-entered service, repair, and fuel logs persisted reliably in a normalized SQLite schema.',
      'Historical vehicle selectors with dynamic filtering across maintenance categories and time windows.',
      'Interactive Plotly visualizations paired with clean, zero-bloat Pandas data tables.',
      'Engineered against a comprehensive 15-page IEEE Software Requirements Specification (SRS).',
    ],
    keyMetrics: [
      { label: 'Data Engine', value: 'Pandas + SQLite' },
      { label: 'Visuals', value: 'Interactive Plotly' },
      { label: 'Documentation', value: '15-Page IEEE SRS' },
      { label: 'UX Focus', value: 'Zero-Bloat Tables' },
    ],
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    id: 'ipl-masters',
    title: 'IPL-MASTERS',
    subtitle: 'Real-Time Multiplayer Auction Game',
    category: 'Real-Time Apps',
    accent: 'blue',
    previewKind: 'ipl-masters',
    techStack: [
      'React',
      'Vite',
      'Tailwind CSS',
      'Firebase Realtime DB',
      'Cloud Firestore',
    ],
    summary:
      'Multiplayer cricket auction and tournament platform featuring live synchronized bidding timers, squad categorization, Orange/Purple Cap leaderboards, and ball-by-ball match controls.',
    overview:
      'IPL-MASTERS orchestrates multi-room cricket player auctions and simulated tournaments with low-latency synchronization. Managers compete in real time with strict purse constraints, automated timer lockouts, and live tournament stat tracking.',
    architectureHighlights: [
      'Sub-second bid synchronization and countdown timers powered by Firebase Realtime Database.',
      'Persistent franchise rosters, squad role categorization, and match history stored in Cloud Firestore.',
      'Live Orange Cap (runs) and Purple Cap (wickets) leaderboards updated across all connected clients.',
      'Interactive ball-by-ball match control console driving live scorecard and tournament progression.',
    ],
    keyMetrics: [
      { label: 'Sync Layer', value: 'Realtime DB + Firestore' },
      { label: 'Auction Flow', value: 'Live Bidding Timers' },
      { label: 'Analytics', value: 'Orange & Purple Caps' },
      { label: 'Simulation', value: 'Ball-by-Ball Engine' },
    ],
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    id: 'monetra',
    title: 'Monetra',
    subtitle: 'Cross-Device Transaction Sync',
    category: 'Full-Stack & Systems',
    accent: 'emerald',
    previewKind: 'monetra',
    techStack: ['Full-Stack Web App', 'Cloud Sync Architecture', 'TypeScript'],
    summary:
      'Account transaction synchronization platform designed for seamless cross-device state consistency and clean financial tracking.',
    overview:
      'Monetra focuses on deterministic ledger synchronization across desktop and mobile sessions. It pairs conflict-aware cloud sync architecture with a minimalist transaction interface for effortless multi-device personal finance tracking.',
    architectureHighlights: [
      'Cloud-backed state synchronization ensuring consistent account balances across concurrent devices.',
      'Structured transaction categorization with clean, distraction-free ledger filtering.',
      'Resilient update pipeline built to handle offline/reconnection state reconciliation.',
      'Modular full-stack web architecture designed for extensibility and audit clarity.',
    ],
    keyMetrics: [
      { label: 'Architecture', value: 'Cloud Sync State' },
      { label: 'Consistency', value: 'Cross-Device Ledger' },
      { label: 'Domain', value: 'Financial Tracking' },
      { label: 'Design', value: 'Minimalist UI' },
    ],
    liveUrl: '#',
    githubUrl: '#',
  },
];

export const RESEARCH_ITEMS: ResearchItem[] = [
  {
    id: 'slr-machine-unlearning',
    badge: 'Research · SLR (2020–2026)',
    title: 'Systematic Literature Review — Machine Unlearning',
    organization: 'MCA Research · Authored in LaTeX (Overleaf)',
    period: '2020–2026 Corpus',
    accent: 'blue',
    description:
      'Analyzed 45 peer-reviewed studies on exact and approximate Machine Unlearning methods, verification metrics, and privacy guarantees; authored in LaTeX with a structured taxonomy and presentation deck.',
    highlights: [
      '45 peer-reviewed papers synthesized',
      'Structured unlearning taxonomy',
      'LaTeX manuscript + defense deck',
    ],
  },
  {
    id: 'nptel-ml',
    badge: 'Certification · noc26-cs74',
    title: 'NPTEL — Introduction to Machine Learning',
    organization: 'NPTEL (12-Week Certification Course)',
    period: 'Course ID: noc26-cs74',
    accent: 'emerald',
    description:
      'Completed intensive 12-week certification covering supervised and unsupervised learning algorithms, bias-variance tradeoff, evaluation metrics, and statistical learning foundations.',
    highlights: [
      'Supervised & unsupervised learning',
      'Evaluation metrics & validation',
      'Statistical foundations',
    ],
  },
  {
    id: 'skillcraft-internship',
    badge: 'Experience · Virtual ML Internship',
    title: 'SkillCraft Technology — Virtual ML Internship',
    organization: 'SkillCraft Technology',
    period: 'Applied ML Track',
    accent: 'blue',
    description:
      'Executed end-to-end applied Machine Learning workflows using Python—covering exploratory preprocessing, feature engineering, model training, and quantitative evaluation.',
    highlights: [
      'Python ML task pipelines',
      'Data cleaning & preprocessing',
      'Model evaluation & tuning',
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'data-science-ml',
    title: 'Data Science & ML',
    subtitle: 'Statistical modeling, analytics pipelines, and academic research',
    accent: 'emerald',
    skills: [
      { name: 'Python', focus: 'Core scripting, data pipelines & ML workflows' },
      { name: 'Pandas', focus: 'Tabular wrangling, aggregation & feature prep' },
      { name: 'NumPy', focus: 'Vectorized numerical computing & linear algebra' },
      { name: 'Statistics', focus: 'Hypothesis testing, inference & distributions' },
      { name: 'Probability', focus: 'Stochastic reasoning & Bayesian foundations' },
      { name: 'Machine Learning', focus: 'Supervised/unsupervised modeling & evaluation' },
      { name: 'Streamlit', focus: 'Interactive Python data apps & dashboards' },
      { name: 'Plotly', focus: 'Dynamic interactive analytical visualizations' },
      { name: 'SQLite', focus: 'Lightweight relational persistence & querying' },
      { name: 'LaTeX', focus: 'IEEE SRS & academic SLR manuscript authoring' },
    ],
  },
  {
    id: 'fullstack-engineering',
    title: 'Full-Stack & Engineering',
    subtitle: 'Interactive interfaces, real-time systems, and CS fundamentals',
    accent: 'blue',
    skills: [
      { name: 'React', focus: 'Component architecture & interactive state UIs' },
      { name: 'TypeScript', focus: 'Type-safe frontend & simulation modeling' },
      { name: 'Vite', focus: 'Fast modern bundling & HMR dev workflows' },
      { name: 'Tailwind CSS', focus: 'Responsive design systems & glassmorphism' },
      { name: 'Framer Motion', focus: 'Layout transitions & micro-interactions' },
      { name: 'Firebase (Realtime DB & Firestore)', focus: 'Live multiplayer sync & cloud state' },
      { name: 'Git/GitHub', focus: 'Version control, branching & collaboration' },
      { name: 'Data Structures & Algorithms', focus: 'Problem solving & algorithmic efficiency' },
      { name: 'Operating Systems', focus: 'Scheduling, paging/TLB, mutexes & interrupts' },
    ],
  },
];
