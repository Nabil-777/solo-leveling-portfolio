export interface HunterAttribute {
  code: string;
  score: number;
  label: string;
  accent: string;
}

export interface DungeonRaid {
  id: string;
  gateRank: string;
  status: string;
  organization: string;
  role: string;
  location: string;
  period: string;
  accent: string;
  summary: string;
  achievements: string[];
  stack: string[];
}

export interface ShadowSoldier {
  id: string;
  grade: string;
  codename: string;
  title: string;
  subtitle: string;
  metric: string;
  accent: string;
  description: string;
  details: string[];
  stack: string[];
  liveUrl?: string;
}

export interface SkillDomain {
  id: string;
  name: string;
  level: string;
  accent: string;
  skills: string[];
}

export const HUNTER = {
  id: '#1337-777',
  name: 'Nabil Baghoughi',
  jobClass: 'Shadow Full-Stack Architect',
  title: 'Monarch of the Grand Stack',
  rank: 'S',
  guild: '1337 / 42 Network',
  location: 'Casablanca, Morocco',
  phone: '+212 708 269 104',
  email: 'nabilbaghoughi3@gmail.com',
  website: 'https://nabilbaghoughi.tech',
  websiteLabel: 'nabilbaghoughi.tech',
  github: 'https://github.com/Nabil-777',
  githubLabel: 'github.com/Nabil-777',
  linkedin: 'https://linkedin.com/in/nabilbaghoughi',
  linkedinLabel: 'linkedin.com/in/nabilbaghoughi',
  languages: ['Arabic (Native)', 'English (B2)', 'French (B1)'],
  manifesto:
    'Full-Stack Software Engineer with a B.Sc. in Mathematical & Computer Sciences (USMBA) trained at 1337 Coding School (42 Network). Clearing multi-role enterprise SaaS dungeons, Multi-LLM AI raids, and zero-trust Keycloak SSO perimeters — backed by 193 passing automated tests.',
  counters: [
    { value: '15+', label: 'REST APIs Shipped', accent: '#38bdf8' },
    { value: '23+', label: 'Live AI Scrapers', accent: '#a855f7' },
    { value: '193', label: 'Passing Tests (100%)', accent: '#f5c451' },
  ],
};

export const ATTRIBUTES: HunterAttribute[] = [
  { code: 'INT', score: 96, label: 'Full-Stack · Next.js / NestJS / TypeScript', accent: '#38bdf8' },
  { code: 'STR', score: 94, label: 'Backend & Low-Level · Python / FastAPI / C++98', accent: '#8b5cf6' },
  { code: 'PER', score: 95, label: 'Multi-LLM AI · RAG · AES-256 Prompt Security', accent: '#a855f7' },
  { code: 'AGI', score: 92, label: 'Cloud & Ops · Docker / Linux / Nginx TLS / CI-CD', accent: '#22d3ee' },
  { code: 'VIT', score: 98, label: 'Reliability · 193 Automated Tests · Zero Regressions', accent: '#f5c451' },
];

export const DUNGEONS: DungeonRaid[] = [
  {
    id: 'ads',
    gateRank: 'S-Rank Gate',
    status: 'Cleared',
    organization: 'ADS — Ahlan Digital Solution',
    role: 'Full-Stack Software Engineer Intern',
    location: 'Casablanca, Morocco',
    period: 'Jan 2026 – Jun 2026',
    accent: '#f5c451',
    summary:
      'Engineered and shipped a multi-role enterprise Timesheet & Billing SaaS platform across 15+ REST API endpoints and 3 permission tiers.',
    achievements: [
      'Consolidated 100% of team timesheet approvals and billing exports into one automated Next.js + NestJS workflow across Admin, Manager, and Employee roles.',
      'Integrated centralized Keycloak SSO (OIDC/OAuth2) and granular RBAC middleware with 100% authenticated route protection and zero unauthorized cross-role access.',
      'Designed 10+ normalized PostgreSQL tables and indexed relational queries via Prisma ORM with 100% peer-reviewed PR coverage and zero release regressions.',
    ],
    stack: ['Next.js', 'React', 'Tailwind CSS', 'NestJS', 'TypeScript', 'Prisma ORM', 'PostgreSQL', 'Keycloak SSO/RBAC'],
  },
  {
    id: '1337',
    gateRank: 'S-Rank Crucible',
    status: 'Active',
    organization: '1337 Coding School (42 Network · UM6P)',
    role: 'Software Engineering',
    location: 'Benguerir, Morocco',
    period: 'Oct 2022 – Present',
    accent: '#8b5cf6',
    summary:
      'Peer-to-peer systems gauntlet mastering low-level C/C++ networking, isolated Linux/Docker TLS infrastructure, and real-time distributed web engineering.',
    achievements: [
      'Built single-threaded non-blocking C++98 IRC server supporting 100+ concurrent TCP clients via POSIX poll() multiplexing (ft_irc).',
      'Co-developed real-time multiplayer platform with Django REST, WebSockets (<200ms sync), PostgreSQL, and OAuth2 + 2FA (ft_transcendence).',
      'Architected reproducible 4-container Docker Compose stack on Linux with Nginx TLS 1.3 reverse proxy and isolated bridge networking (Inception).',
    ],
    stack: ['C / C++98', 'POSIX Sockets', 'Docker & Compose', 'Nginx TLS 1.3', 'Django REST', 'WebSockets', 'Linux'],
  },
  {
    id: 'usmba',
    gateRank: 'A-Rank Origin',
    status: 'Cleared',
    organization: 'Polydisciplinary Faculty of Taza (USMBA)',
    role: 'Bachelor of Science in Mathematical & Computer Sciences',
    location: 'Taza, Morocco',
    period: 'Sep 2022 – Jun 2025',
    accent: '#38bdf8',
    summary:
      'Graduated with strong analytical foundations in discrete mathematics, linear algebra, algorithmic complexity, data structures, and relational theory.',
    achievements: [
      'Earned B.Sc. in Mathematical and Computer Sciences at Sidi Mohamed Ben Abdellah University (USMBA).',
      'Applied formal mathematical modeling and algorithmic analysis to production database schemas, cryptography, and backend architecture.',
    ],
    stack: ['Mathematics', 'Algorithms', 'Data Structures', 'SQL & Relational Theory', 'CS Foundations'],
  },
];

export const SHADOW_ARMY: ShadowSoldier[] = [
  {
    id: 'jobradar',
    grade: 'Shadow Commander',
    codename: 'Live Production',
    title: 'JobRadar v2.0',
    subtitle: 'Multi-LLM Job Intelligence & Automation Platform',
    metric: '23+ Live Scrapers · 193 Passing Tests',
    accent: '#a855f7',
    description:
      'Production web & AI intelligence platform aggregating 23+ live job-board scrapers with encrypted Multi-LLM orchestration and automated CI/CD.',
    details: [
      'Built OpenAPI 3.1/Swagger APIs, Pino structured logging, rate limiting, and bilingual EN/FR analytics dashboards.',
      'Architected Multi-LLM orchestration (Groq, Gemini, OpenAI-compatible APIs) with prompt-injection defense and an AES-256-GCM encrypted BYOK key vault.',
      'Containerized Node 22 API in Docker with a 500MB persistent volume on Railway behind Vercel reverse-proxy rewrites.',
    ],
    stack: ['Node.js', 'Express', 'SvelteKit 5', 'Python', 'SQLite', 'Docker', 'Railway', 'Vercel', 'OpenAPI 3.1', 'Multi-LLM'],
    liveUrl: 'https://job-radar-five-lake.vercel.app',
  },
  {
    id: 'transcendence',
    grade: 'Shadow Marshal',
    codename: '1337 / 42 Network',
    title: 'ft_transcendence',
    subtitle: 'Real-Time Multiplayer Full-Stack Platform',
    metric: '<200ms State Sync · 100% OAuth2 + 2FA',
    accent: '#38bdf8',
    description:
      'Real-time multiplayer web application engineered with Django REST APIs, PostgreSQL, and low-latency WebSockets across 4 containerized services.',
    details: [
      'Delivered under-200ms multiplayer state synchronization via bidirectional WebSockets.',
      'Enforced 100% OAuth2 + Two-Factor Authentication account security across containerized backend and frontend services.',
    ],
    stack: ['Python', 'Django REST', 'TypeScript', 'PostgreSQL', 'WebSockets', 'OAuth2 / 2FA', 'Docker'],
  },
  {
    id: 'inception',
    grade: 'Shadow Knight',
    codename: '1337 / 42 Network',
    title: 'Inception',
    subtitle: 'Containerized Linux, Nginx & HTTPS Infrastructure',
    metric: '4 Isolated Containers · TLS 1.3',
    accent: '#10b981',
    description:
      'Reproducible Linux infrastructure built from scratch with Docker Compose, custom Dockerfiles, Nginx TLS 1.3 reverse proxy, and isolated bridge networking.',
    details: [
      'Engineered 4 isolated containers (Nginx TLS 1.3, WordPress/PHP-FPM, MariaDB) with persistent named volumes.',
      'Automated 100% reproducible environment bootstrapping using hardened Bash setup scripts.',
    ],
    stack: ['Docker', 'Docker Compose', 'Linux', 'Nginx TLS 1.3', 'MariaDB', 'WordPress', 'Bash'],
  },
  {
    id: 'ft-irc',
    grade: 'Shadow Assassin',
    codename: '1337 / 42 Network',
    title: 'ft_irc',
    subtitle: 'Non-Blocking C++98 TCP/IP Network Server',
    metric: '100+ Concurrent Clients · RFC Compliant',
    accent: '#f5c451',
    description:
      'Single-threaded non-blocking IRC network server written in strict C++98 using raw POSIX sockets and poll() I/O multiplexing.',
    details: [
      'Handled 100+ simultaneous TCP client connections without thread locks via non-blocking event-loop poll() multiplexing.',
      'Implemented strict RFC-compliant channel management, operator modes, private messaging, and partial packet buffering.',
    ],
    stack: ['C++98', 'POSIX Sockets', 'poll() Multiplexing', 'TCP/IP', 'Linux Systems'],
  },
];

export const SKILL_TREE: SkillDomain[] = [
  {
    id: 'frontend',
    name: 'Frontend Mastery',
    level: 'LV. MAX',
    accent: '#38bdf8',
    skills: ['Next.js', 'React', 'TypeScript', 'JavaScript (ES6+)', 'SvelteKit 5', 'Tailwind CSS', 'HTML5 / CSS3'],
  },
  {
    id: 'backend',
    name: 'Backend & Systems',
    level: 'LV. MAX',
    accent: '#8b5cf6',
    skills: ['Node.js', 'NestJS', 'Express.js', 'Python', 'FastAPI', 'Django REST', 'C / C++98', 'REST / Zod'],
  },
  {
    id: 'security',
    name: 'Databases & Security',
    level: 'LV. MAX',
    accent: '#10b981',
    skills: ['PostgreSQL', 'Prisma ORM', 'SQLite / MySQL', 'Supabase', 'Keycloak SSO', 'OIDC / OAuth2', 'RBAC & JWT', 'AES-256-GCM'],
  },
  {
    id: 'cloud',
    name: 'Cloud & Infrastructure',
    level: 'LV. 95',
    accent: '#22d3ee',
    skills: ['Docker', 'Docker Compose', 'Linux (Ubuntu/Debian)', 'Nginx (HTTPS/TLS)', 'Vercel', 'Railway', 'GitHub Actions CI/CD', 'Bash'],
  },
  {
    id: 'ai',
    name: 'AI & Real-Time',
    level: 'LV. 96',
    accent: '#a855f7',
    skills: ['Multi-LLM Orchestration', 'RAG', 'Prompt Security', 'OpenAPI 3.1 / Swagger', 'WebSockets', 'Structured Logging (Pino)', 'Rate Limiting'],
  },
  {
    id: 'qa',
    name: 'Testing & Armament QA',
    level: 'LV. 98',
    accent: '#f5c451',
    skills: ['Vitest', 'Playwright E2E', 'Supertest', 'Node Test Runner', 'c8 Code Coverage', 'Unit & Integration Testing', 'Agile / Scrum'],
  },
];
