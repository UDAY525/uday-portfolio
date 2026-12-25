export interface SnapIdentity {
  id: string
  prefix: string
  title: string
  subtitle: string
  code: string
  accent: 'gold' | 'cyan' | 'crimson'
  activeSide: 'left' | 'right' | 'both'
  layout: 'text-left' | 'text-right'
  image: string
  imageAlt: string
  floatTag: string
  tags: string[]
}

export interface ExperienceItem {
  id: string
  company: string
  role: string
  period: string
  location: string
  sector: string
  badge: string
  accent: 'crimson' | 'gold' | 'cyan'
  summary: string
  highlights: string[]
  tech: string[]
}

export interface ProjectItem {
  id: string
  code: string
  title: string
  category: 'Full-Stack' | 'Backend & AI' | 'Real-Time & Tools'
  tagline: string
  description: string
  tech: string[]
  github: string
  demo?: string
  featured?: boolean
  accent: 'crimson' | 'gold' | 'cyan'
  metric?: string
}

export interface SkillGroup {
  id: string
  code: string
  title: string
  subtitle: string
  accent: 'crimson' | 'gold' | 'cyan'
  skills: { name: string; tier: 'Core' | 'Proficient' | 'Working' }[]
}

export const PROFILE = {
  shortName: 'UDAY',
  fullName: 'Bikkina Uday Sathyanarayana',
  displayName: 'Uday Sathyanarayana',
  handle: 'UDAY525',
  email: 'udaysathyanarayanabikkina@gmail.com',
  phone: '901-471-6173',
  location: 'Hyderabad, India',
  currentRole: 'Associate Software Engineer, Platform Engineering',
  currentCompany: 'Mattel Technologies',
  education: 'NIT Silchar · B.Tech CS (9.39 / 10)',
  github: 'https://github.com/UDAY525',
  linkedin: 'https://www.linkedin.com/in/uday-b58812221',
  leetcode: 'https://leetcode.com/u/UDAY_SATHYANARAYANA/',
  leetcodeHandle: 'UDAY_SATHYANARAYANA',
  leetcodeStats: {
    total: 1139,
    easy: 280,
    medium: 625,
    hard: 234,
    ranking: '#24,084',
  },
  resume:
    'https://drive.google.com/file/d/10OpvI2Eb-pUS2BKHNdlrL41xrnvpf9fB/view?usp=drive_link',
  summary:
    'AI-native Full-Stack Software Engineer with 2+ years of experience building scalable APIs, commerce middleware, and high-conversion web platforms. Skilled in Node.js, GraphQL, React, and TypeScript—resolving 15+ production incidents and delivering a 15–20% conversion lift.',
}

export const SNAP_IDENTITIES: SnapIdentity[] = [
  {
    id: 'uday',
    prefix: 'I AM',
    title: 'UDAY',
    subtitle: 'Bikkina Uday Sathyanarayana · Platform Engineer at Mattel Technologies · NIT Silchar (9.39 CGPA)',
    code: '01 // IDENTITY',
    accent: 'gold',
    activeSide: 'both',
    layout: 'text-left',
    image: '/assets/hero-uday.webp',
    imageAlt: 'Animated cartoon illustration of Uday waving with glowing holographic panels',
    floatTag: 'HI THERE // 2+ YRS',
    tags: ['HYDERABAD, IN', 'OPEN TO IMPACT', 'AI-NATIVE BUILDER'],
  },
  {
    id: 'software-engineer',
    prefix: 'I AM A',
    title: 'SOFTWARE ENGINEER',
    subtitle: 'Reverse-engineering mission-critical systems, taming high-concurrency flash sales, and shipping resilient code.',
    code: '02 // SYSTEMS',
    accent: 'crimson',
    activeSide: 'left',
    layout: 'text-right',
    image: '/assets/hero-software.webp',
    imageAlt: 'Animated cartoon software engineer analyzing system architecture and gears',
    floatTag: '1,139 LEETCODE SOLVED',
    tags: ['15+ INCIDENTS RESOLVED', 'HIGH CONCURRENCY', 'SYSTEM DESIGN'],
  },
  {
    id: 'fullstack',
    prefix: 'I AM A',
    title: 'FULL-STACK ENGINEER',
    subtitle: 'Owning the entire arc from database schema and cloud infrastructure to SEO-optimized SSR interfaces that convert.',
    code: '03 // FULL ARMOR',
    accent: 'cyan',
    activeSide: 'both',
    layout: 'text-left',
    image: '/assets/hero-fullstack.webp',
    imageAlt: 'Animated cartoon full-stack engineer bridging UI screens and cloud servers',
    floatTag: '250+ FEATURES SHIPPED',
    tags: ['REACT & NEXT.JS', 'END-TO-END OWNER', '+15–20% CONVERSION'],
  },
  {
    id: 'backend',
    prefix: 'I AM A',
    title: 'BACKEND ENGINEER',
    subtitle: 'Engineering GraphQL federation layers, REST APIs, webhooks, Kafka/RabbitMQ pipelines, and Redis caching.',
    code: '04 // CORE ENGINE',
    accent: 'gold',
    activeSide: 'left',
    layout: 'text-right',
    image: '/assets/hero-backend.webp',
    imageAlt: 'Animated cartoon backend engineer orchestrating server towers and API streams',
    floatTag: '30% FASTER APIS',
    tags: ['NODE.JS & GRAPHQL', 'FASTAPI & SPRING BOOT', 'KAFKA & REDIS'],
  },
  {
    id: 'ai-engineer',
    prefix: 'I AM AN',
    title: 'AI ENGINEER',
    subtitle: 'Building agentic AI workflows, LLM-powered automation pipelines, event-driven triage systems, and intelligent tooling.',
    code: '05 // INTELLIGENCE',
    accent: 'cyan',
    activeSide: 'right',
    layout: 'text-left',
    image: '/assets/hero-ai.webp',
    imageAlt: 'Animated cartoon AI engineer working with holographic neural networks and AI orbs',
    floatTag: 'AGENTIC AI & LLMS',
    tags: ['OPENAI CODEX', 'GEMINI & INNGEST', 'AI WORKFLOWS'],
  },
]

export const IMPACT_METRICS = [
  { value: '1,139', label: 'LeetCode Solved', detail: '280E · 625M · 234H · Rank #24K', accent: 'cyan' as const, href: 'https://leetcode.com/u/UDAY_SATHYANARAYANA/' },
  { value: '250+', label: 'Features Shipped', detail: 'Discovery, checkout & post-order', accent: 'gold' as const },
  { value: '15–20%', label: 'Conversion Lift', detail: 'Headless SSR funnel redesign', accent: 'crimson' as const },
  { value: '9.39', label: 'CGPA / 10', detail: 'B.Tech CS · NIT Silchar', accent: 'gold' as const },
]

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'mattel',
    company: 'Mattel Technologies',
    role: 'Associate Software Engineer, Platform Engineering',
    period: 'Sept 2026 – Present',
    location: 'Hyderabad',
    sector: 'FLIGHT LOG 01 // ACTIVE',
    badge: 'CURRENT ROLE',
    accent: 'crimson',
    summary:
      'Leading platform ownership for flagship global e-commerce properties—Mattel Creations and American Girl—stabilizing revenue-critical journeys under peak flash-sale traffic.',
    highlights: [
      'Led agency-to-in-house transition for 2 flagship e-commerce platforms (Mattel Creations, American Girl), reverse-engineering 6+ undocumented, business-critical workflows across offers, promotions, checkout, orders, and automations.',
      'Resolved 15+ production defects and incidents spanning offer eligibility, promotion logic, checkout validation, and order synchronization.',
      'Supported 10+ high-traffic campaign and flash-sale events, mitigating revenue-impacting issues across cart, checkout, and order-processing services under high concurrency.',
      'Restored commerce data synchronization across REST APIs, GraphQL services, and webhooks, eliminating manual intervention for promotion and order updates.',
    ],
    tech: ['REST APIs', 'GraphQL', 'Webhooks', 'Node.js', 'E-Commerce Architecture', 'Incident Response'],
  },
  {
    id: 'incnut',
    company: 'IncNut Digital',
    role: 'Software Developer',
    period: 'Sept 2024 – Sept 2026',
    location: 'Hyderabad',
    sector: 'FLIGHT LOG 02 // COMMERCE',
    badge: '2 YEARS',
    accent: 'gold',
    summary:
      'Architected headless commerce infrastructure, automated discount engines, and SEO-optimized SSR storefronts powering SkinKraft and Vedix.',
    highlights: [
      'Built a shared GraphQL and Shopify Storefront API layer serving product, cart, and checkout data—eliminating duplicate requests and improving TTFB.',
      'Engineered an automated offer engine that evaluated cart eligibility and applied optimal discounts at checkout, raising offer utilization and AOV.',
      'Developed post-order middleware and internal tooling to trace order workflows, surface state exceptions, and synchronize downstream systems.',
      'Architected SEO-optimized SSR experiences with React, Shopify Hydrogen, and GraphQL, driving 20%+ higher engagement and 15–20% conversion lift.',
      'Modernized legacy applications into modular React & TypeScript architectures, boosting developer velocity by 30% and shipping 250+ production features.',
    ],
    tech: ['React', 'TypeScript', 'Shopify Hydrogen', 'GraphQL', 'SSR', 'Node.js', 'PostHog'],
  },
  {
    id: 'brane',
    company: 'Brane Enterprise',
    role: 'Software Engineer',
    period: 'June 2024 – Sept 2024',
    location: 'Hyderabad',
    sector: 'FLIGHT LOG 03 // API CORE',
    badge: 'BACKEND',
    accent: 'cyan',
    summary:
      'Built modular backend services powering course delivery, assessments, progress tracking, and role-based administration.',
    highlights: [
      'Engineered scalable Node.js and Express.js REST APIs for course delivery, assessments, progress tracking, and admin workflows.',
      'Implemented secure authentication, RBAC, modular service layers, and caching strategies—improving API response times by 30%.',
    ],
    tech: ['Node.js', 'Express.js', 'REST APIs', 'RBAC', 'Caching', 'MongoDB'],
  },
  {
    id: 'nit-silchar',
    company: 'National Institute of Technology Silchar',
    role: 'Bachelor of Technology in Computer Science',
    period: 'Graduated May 2024',
    location: 'Silchar, Assam',
    sector: 'ORIGIN // ACADEMY',
    badge: 'GPA 9.39 / 10',
    accent: 'gold',
    summary:
      'Built strong foundations in computer science, data structures, algorithms, distributed systems, and full-stack software engineering.',
    highlights: [
      'Graduated with a stellar 9.39 / 10 cumulative GPA in Computer Science.',
      'Shipped multiple full-stack web platforms, real-time collaborative tools, and AI-powered prototypes during undergraduate studies.',
    ],
    tech: ['C', 'C++', 'Java', 'Python', 'Data Structures', 'Algorithms', 'DBMS', 'OS'],
  },
]

export const PROJECTS: ProjectItem[] = [
  {
    id: 'blood-connect',
    code: 'PRJ-01',
    title: 'Blood Connect',
    category: 'Full-Stack',
    tagline: 'Role-Based Blood Bank & Inventory Platform',
    description:
      'Architected a full-stack blood-bank platform with JWT/OAuth2 authentication and RBAC for donor, hospital, and admin workflows. Features optimized MongoDB queries, real-time inventory analytics, Recharts visualizations, and transactional request-approval flows.',
    tech: ['Next.js', 'TypeScript', 'MongoDB', 'NextAuth', 'TanStack Query', 'Recharts', 'Zod'],
    github: 'https://github.com/UDAY525/next-commercial-bank-v1',
    demo: 'https://next-commercial-bank-v1.vercel.app',
    featured: true,
    accent: 'crimson',
    metric: 'RBAC + OAuth2',
  },
  {
    id: 'stock-report-ai',
    code: 'PRJ-02',
    title: 'Signalist Stock Report AI',
    category: 'Backend & AI',
    tagline: 'AI-Driven Equity Insights & Alert Pipeline',
    description:
      'Full-stack stock intelligence app powered by Next.js, Inngest event-driven background jobs, Better Auth, and MongoDB. Automates scheduled market summaries and email briefings via Nodemailer.',
    tech: ['Next.js', 'TypeScript', 'Inngest', 'MongoDB', 'Better Auth', 'Nodemailer', 'Radix UI'],
    github: 'https://github.com/UDAY525/the-stock-report-ai',
    demo: 'https://signalist-stock-report-ai.vercel.app',
    featured: true,
    accent: 'cyan',
    metric: 'Event-Driven AI',
  },
  {
    id: 'prod-ecom-backend',
    code: 'PRJ-03',
    title: 'Production-Grade Ecom Core',
    category: 'Backend & AI',
    tagline: 'Modular Commerce Backend Architecture',
    description:
      'Beyond-CRUD e-commerce backend built with TypeScript, Express, PostgreSQL, and Docker Compose. Enforces strict Zod validation, JWT auth, Helmet security headers, and structured Pino logging across clean domain modules.',
    tech: ['TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Docker', 'Zod', 'Pino', 'JWT'],
    github: 'https://github.com/UDAY525/production-grade-backend-ecom',
    featured: true,
    accent: 'gold',
    metric: 'Docker + Postgres',
  },
  {
    id: 'goclean',
    code: 'PRJ-04',
    title: 'GoClean AI',
    category: 'Backend & AI',
    tagline: 'Corporate Smart Waste Management Platform',
    description:
      'An AI-assisted waste management solution combining Google Gemini generative vision, Neon Serverless PostgreSQL with Drizzle ORM, Google Maps routing, and Web3Auth onboarding.',
    tech: ['Next.js', 'TypeScript', 'Gemini AI', 'Drizzle ORM', 'Neon DB', 'Google Maps', 'Web3Auth'],
    github: 'https://github.com/UDAY525/GoClean',
    featured: true,
    accent: 'cyan',
    metric: 'Gemini Vision',
  },
  {
    id: 'twaigo-slack',
    code: 'PRJ-05',
    title: 'Twaigo Workspace',
    category: 'Full-Stack',
    tagline: 'Kanban Board & Project Ticket Collaboration',
    description:
      'Modern team operations suite featuring auth flows, project overviews, Jira-style drag-and-drop Kanban boards, and validated ticket management with React Hook Form and Zod.',
    tech: ['Next.js', 'TypeScript', 'React Hook Form', 'Zod', 'Tailwind CSS'],
    github: 'https://github.com/UDAY525/twaigo-slack',
    accent: 'gold',
    metric: 'Kanban Engine',
  },
  {
    id: 'live-code-editor',
    code: 'PRJ-06',
    title: 'Live Shared Code Editor',
    category: 'Real-Time & Tools',
    tagline: 'Real-Time Collaborative Code Streaming',
    description:
      'Enter your name and broadcast code live with instant synchronization. Containerized full-stack architecture with separate frontend/backend services, Dockerfile, and GitHub Actions CI/CD.',
    tech: ['JavaScript', 'Node.js', 'Docker', 'GitHub Actions', 'WebSockets'],
    github: 'https://github.com/UDAY525/live-shared-code-editor',
    accent: 'cyan',
    metric: 'Dockerized Live',
  },
  {
    id: 'shortwise',
    code: 'PRJ-07',
    title: 'Shortwise Extension',
    category: 'Real-Time & Tools',
    tagline: 'Local-First YouTube Shorts Productivity Tracker',
    description:
      'Privacy-first Manifest V3 Chrome extension with zero external dependencies. Tracks daily and 7-day YouTube Shorts counts via an in-page corner widget, goal controls, and history export.',
    tech: ['JavaScript', 'Chrome MV3', 'HTML', 'Local Storage API'],
    github: 'https://github.com/UDAY525/shortwise-productivity',
    accent: 'gold',
    metric: 'Zero Dependencies',
  },
  {
    id: 'credit-store-monorepo',
    code: 'PRJ-08',
    title: 'Credit Store Monorepo',
    category: 'Full-Stack',
    tagline: 'Full-Stack pnpm Workspace Architecture',
    description:
      'Scalable monorepo unifying frontend, backend, and shared TypeScript packages under pnpm workspaces for cohesive type safety and streamlined builds.',
    tech: ['TypeScript', 'pnpm Workspaces', 'Monorepo', 'Node.js', 'React'],
    github: 'https://github.com/UDAY525/credit-store-monorepo',
    accent: 'crimson',
    metric: 'Monorepo',
  },
  {
    id: 'ai-moderator',
    code: 'PRJ-09',
    title: 'AI Ticket Moderator',
    category: 'Backend & AI',
    tagline: 'Automated Triage & Assistant Pipeline',
    description:
      'Split frontend and backend workflow platform leveraging Inngest orchestration for automated AI ticket classification, moderation, and smart responder assistance.',
    tech: ['JavaScript', 'Inngest', 'Node.js', 'AI Workflows', 'REST APIs'],
    github: 'https://github.com/UDAY525/ai-moderator-inngest',
    accent: 'cyan',
    metric: 'Async Pipeline',
  },
  {
    id: 'space-monkey-duel',
    code: 'PRJ-10',
    title: 'Space Monkey — Duel',
    category: 'Real-Time & Tools',
    tagline: 'HTML5 Canvas Physics Artillery Game',
    description:
      'Two-player turn-based browser game built with TypeScript and HTML5 Canvas featuring original illustrated characters, dynamic wind physics, angle/power controls, and automated rule tests.',
    tech: ['TypeScript', 'HTML5 Canvas', 'Vite', 'Unit Testing'],
    github: 'https://github.com/UDAY525/idiegame-studio',
    accent: 'crimson',
    metric: '60fps Canvas',
  },
  {
    id: 'stripe-mern',
    code: 'PRJ-11',
    title: 'Stripe MERN E-Commerce',
    category: 'Full-Stack',
    tagline: 'Full-Stack Storefront with Stripe Checkout',
    description:
      'Responsive e-commerce web application built on the MERN stack with secure auth, password reset flows, categorized browsing, Stripe payment checkout, and admin product management.',
    tech: ['MongoDB', 'Express', 'React', 'Node.js', 'Stripe API'],
    github: 'https://github.com/UDAY525/Stripe-MERN-Ecommerce',
    demo: 'https://drive.google.com/file/d/1bV49jpaVoh9AiG85P9yGIX-D2yxZiXF2/view?usp=sharing',
    accent: 'gold',
    metric: 'Stripe Payments',
  },
]

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    code: 'SEC-01',
    title: 'Languages',
    subtitle: 'Polyglot systems & web foundations',
    accent: 'gold',
    skills: [
      { name: 'TypeScript', tier: 'Core' },
      { name: 'JavaScript', tier: 'Core' },
      { name: 'Java', tier: 'Proficient' },
      { name: 'Python', tier: 'Proficient' },
      { name: 'C++', tier: 'Proficient' },
      { name: 'C', tier: 'Working' },
    ],
  },
  {
    id: 'frontend',
    code: 'SEC-02',
    title: 'Frontend & SSR',
    subtitle: 'High-conversion interfaces & storefronts',
    accent: 'cyan',
    skills: [
      { name: 'React.js', tier: 'Core' },
      { name: 'Next.js', tier: 'Core' },
      { name: 'Shopify Hydrogen', tier: 'Core' },
      { name: 'Remix', tier: 'Proficient' },
      { name: 'Redux', tier: 'Proficient' },
      { name: 'Tailwind CSS', tier: 'Core' },
      { name: 'PostHog', tier: 'Working' },
    ],
  },
  {
    id: 'backend',
    code: 'SEC-03',
    title: 'Backend & APIs',
    subtitle: 'Distributed services & event pipelines',
    accent: 'crimson',
    skills: [
      { name: 'Node.js', tier: 'Core' },
      { name: 'Express.js', tier: 'Core' },
      { name: 'GraphQL', tier: 'Core' },
      { name: 'REST APIs', tier: 'Core' },
      { name: 'Webhooks', tier: 'Core' },
      { name: 'FastAPI', tier: 'Proficient' },
      { name: 'Spring Boot', tier: 'Working' },
      { name: 'Microservices', tier: 'Proficient' },
    ],
  },
  {
    id: 'data',
    code: 'SEC-04',
    title: 'Data & Messaging',
    subtitle: 'Persistence, streaming & low-latency cache',
    accent: 'gold',
    skills: [
      { name: 'MongoDB', tier: 'Core' },
      { name: 'PostgreSQL', tier: 'Core' },
      { name: 'MySQL', tier: 'Proficient' },
      { name: 'Redis', tier: 'Core' },
      { name: 'Apache Kafka', tier: 'Proficient' },
      { name: 'RabbitMQ', tier: 'Proficient' },
    ],
  },
  {
    id: 'cloud-ai',
    code: 'SEC-05',
    title: 'Cloud, DevOps & AI',
    subtitle: 'Containerized shipping & agentic workflows',
    accent: 'cyan',
    skills: [
      { name: 'Docker', tier: 'Core' },
      { name: 'AWS', tier: 'Proficient' },
      { name: 'GCP', tier: 'Proficient' },
      { name: 'Git', tier: 'Core' },
      { name: 'GitHub', tier: 'Core' },
      { name: 'OpenAI Codex', tier: 'Core' },
      { name: 'Agentic AI', tier: 'Core' },
    ],
  },
]

export const MARQUEE_ROW_1 = [
  'TYPESCRIPT',
  'REACT.JS',
  'NEXT.JS',
  'GRAPHQL',
  'NODE.JS',
  'SHOPIFY HYDROGEN',
  'TAILWIND CSS',
  'REDUX',
  'REMIX',
]

export const MARQUEE_ROW_2 = [
  'POSTGRESQL',
  'MONGODB',
  'REDIS',
  'APACHE KAFKA',
  'RABBITMQ',
  'DOCKER',
  'FASTAPI',
  'SPRING BOOT',
  'AGENTIC AI',
]
