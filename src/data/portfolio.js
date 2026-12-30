export const siteConfig = {
  name: 'Raman Daksh',
  role: 'Backend / Platform Engineer',
  email: 'ramandaksh6161@gmail.com',
  location: 'Dehradun, India · International remote / relocation',
  github: 'https://github.com/dakshraman',
  linkedin: 'https://linkedin.com/in/dakshraman',
  instagram: 'https://instagram.com/dakshraman',
  telegram: 'https://t.me/dakshraman',
  availability: 'Open to international remote work and visa-sponsored relocation',
  tagline: 'Backend / Platform Engineer — Laravel/PHP APIs, Linux deployment and developer tools, with Flutter integration as a secondary skill.',
  description:
    'Backend / Platform Engineer with professional engineering experience since May 2024 (~2.5 years). Laravel/PHP APIs, databases, Linux deployment and open-source developer tools; Flutter integration as a secondary skill.',
};

export const experiences = [
  {
    role: 'PHP Developer',
    company: 'Inside Softwares',
    period: 'Dec 2025 – Present',
    location: 'Dehradun, India · On-site · Full-time',
    description:
      'Backend development in PHP/Laravel: REST APIs, PostgreSQL/MySQL schema work, Redis caching and queues, authentication, payments, webhooks and third-party API integration. Changes ship with feature tests, query/N+1 checks and a review checklist before deployment.',
    technologies: ['PHP', 'Laravel', 'PostgreSQL', 'Redis', 'REST APIs'],
  },
  {
    role: 'Laravel Developer',
    company: 'Ak Software Solutions',
    period: 'Apr 2025 – Nov 2025',
    location: 'On-site · Full-time',
    description:
      'Delivered Laravel, MySQL and Vue.js applications: modular migrations, indexing, role-based permissions, Linux VPS hosting with Nginx reverse proxies, TLS and scheduled jobs.',
    technologies: ['Laravel', 'MySQL', 'Vue.js', 'Linux', 'Nginx'],
  },
  {
    role: 'Technology Executive',
    company: 'PEARL ORGANISATION',
    period: 'May 2024 – Apr 2025',
    location: 'Dehradun, India · On-site · Full-time',
    description:
      'Built Laravel JSON APIs synchronising an e-commerce site and mobile app, plus mobile integrations: real-time messaging, push notifications, location queries, API contracts and offline-first SQLite caching.',
    technologies: ['Laravel', 'Flutter', 'Dart', 'REST APIs'],
  },
  {
    role: 'Reputation Manager',
    company: 'ZENVISTA MEDITECH PRIVATE LIMITED',
    period: 'May 2022 – Nov 2022',
    location: 'Rudrapur, India · Full-time',
    description:
      'Digital operations and reputation management: analytics, technical data tracking and search visibility. (Pre-engineering role.)',
    technologies: ['Analytics', 'SEO', 'Operations'],
  },
];

export const projects = [
  {
    title: 'CloudDeck — Self-Hosted Hosting Control Panel',
    description: 'Open-source control panel (Go daemon + Next.js) managing 4 PHP runtime versions (8.1–8.4), MariaDB, Postfix/Dovecot email, PowerDNS and automated Let\'s Encrypt TLS.',
    tags: ['Go', 'Next.js', 'Linux', 'DevOps'],
    category: 'Cloud / DevOps',
    link: 'https://clouddeck.dakshraman.in',
    github: 'https://github.com/dakshraman/clouddeck',
    icon: 'cloud',
  },
  {
    title: 'Borrow Nearby',
    description: 'Neighbourhood lending marketplace: Flutter app (iOS/Android, one codebase) with Laravel API, PostGIS radius search, WebSocket chat and offline-first SQLite caching.',
    tags: ['Flutter', 'Laravel', 'PostGIS', 'WebSockets'],
    category: 'Mobile + Backend',
    link: 'https://borrownearby.in',
    icon: 'local',
  },
  {
    title: 'Advanced School ERP',
    description: 'Laravel + PostgreSQL campus platform: admissions, fee reconciliation, gradebooks, payroll and 5-role RBAC.',
    tags: ['Laravel', 'PostgreSQL', 'RBAC'],
    category: 'Backend',
    link: 'https://erp-web-lctn.onrender.com/',
    icon: 'enterprise',
  },
  {
    title: 'Laravel AI Debugger',
    description: 'Open-source CLI package: runtime diagnostics for stack traces and SQL context, with secret/PII sanitisation before any external analysis.',
    tags: ['Laravel', 'PHP', 'CLI', 'Developer Tools'],
    category: 'Developer Tools',
    github: 'https://github.com/dakshraman/laravel-ai-debugger',
    icon: 'toolkit',
  },
  {
    title: 'Laravel Browser Guard',
    description: 'Open-source middleware: TLS/browser fingerprinting and Redis sliding-window rate limiting without a database hit per request.',
    tags: ['Laravel', 'Redis', 'Middleware'],
    category: 'Developer Tools',
    github: 'https://github.com/dakshraman/laravel-browser-guard',
    icon: 'toolkit',
  },
  {
    title: 'Devkit',
    description: 'TypeScript toolkit with 0 external runtime dependencies: token generation, payload validation and HTTP contracts for Node, Bun and Workers.',
    tags: ['TypeScript', 'Node.js', 'Bun'],
    category: 'Developer Tools',
    link: 'https://devkit.dakshraman.in',
    github: 'https://github.com/dakshraman/devkit',
    icon: 'toolkit',
  },
];

export const skills = [
  'PHP', 'Laravel', 'REST APIs', 'MySQL', 'PostgreSQL', 'Redis',
  'Linux', 'Nginx', 'Docker', 'CI/CD', 'Flutter (integration)', 'Vue.js',
];

export const aboutStats = [
  { value: 'May 2024', label: 'Professional Engineering Since (~2.5 yrs)' },
  { value: 'MCA', label: 'Computer Applications' },
];

export const aboutText = [
  'Backend / Platform Engineer with professional engineering experience since May 2024 (~2.5 years): PHP/Laravel APIs, MySQL/PostgreSQL, Redis queues and Linux deployment. Flutter app integration is a secondary skill, not the headline.',
  'I use AI coding assistants for implementation and debugging, with a human-owned process around them: PHPUnit/Pest feature tests for changed behaviour, a code-review checklist (auth, validation, N+1 queries, error handling), query profiling before optimising, and rollback/incident notes on deploys. I only quote performance numbers I have actually measured.',
  'MCA, Uttaranchal University (2022–2024); BCA, Kumaun University (2019–2022). Based in Dehradun, India — async-first for remote work, with overlap hours agreed per team; open to visa-sponsored relocation.',
];

export const services = [
  {
    slug: 'laravel-development',
    title: 'Backend APIs (Laravel/PHP)',
    description: 'Laravel backends and REST APIs: schema design, authentication, queues, payments and webhooks — shipped with feature tests and query checks, not adjectives.',
    features: ['REST API Development', 'Auth & RBAC', 'Queue & Job Processing', 'Payment Integrations'],
    icon: 'laravel',
    seoDescription: 'Backend / platform engineering with Laravel and PHP: REST APIs, admin panels, queues and payment integrations.',
  },
  {
    slug: 'devops',
    title: 'Platform & Deployment',
    description: 'Linux deployment done plainly: Nginx, Docker, CI/CD, TLS and scheduled jobs, with rollback steps documented before release.',
    features: ['CI/CD Pipelines', 'Docker & Containers', 'Linux / Nginx / TLS', 'Deploy & Rollback Notes'],
    icon: 'devops',
    seoDescription: 'Platform and deployment work: Docker, CI/CD pipelines, Linux/Nginx servers and TLS automation.',
  },
  {
    slug: 'flutter-app-development',
    title: 'Flutter Integration (Secondary)',
    description: 'Flutter clients against APIs I build or document: one codebase for iOS and Android, offline-first caching where it earns its keep.',
    features: ['API Integration', 'State Management', 'Offline-First Caching', 'Store Deployment'],
    icon: 'flutter',
    seoDescription: 'Flutter app development and API integration for iOS and Android from a single Dart codebase.',
  },
  {
    slug: 'it-consulting',
    title: 'Codebase & API Audit',
    description: 'A focused review of an existing Laravel codebase: slow queries and N+1s, auth and rate-limiting gaps, and a prioritised fix list.',
    features: ['Query & N+1 Profiling', 'Auth / Rate-Limit Review', 'Prioritised Fix List', 'Written Report'],
    icon: 'consulting',
    seoDescription: 'Laravel codebase and API audits: query profiling, security checks and prioritised fixes.',
  },
];

export const faqItems = [
  {
    question: 'How much does it cost to hire you?',
    answer: 'Fixed-price quotes for scoped work, or a weekly rate for embedded work — agreed in writing before starting. Share the scope and I will quote against it; I do not publish an hourly rate card.',
  },
  {
    question: 'Do you work with international clients across different countries and timezones?',
    answer: 'Based in Dehradun, India (IST). I work async-first — written updates, recorded walkthroughs, reviewed pull requests — with a small agreed overlap window for meetings, set per team and time zone. I do not promise fixed daily overlap with US hours.',
  },
  {
    question: 'How long does a typical project take?',
    answer: 'Depends on scope. A small API or audit is days to a few weeks; larger systems are estimated in milestones during the proposal stage, with a staging build you can test each week.',
  },
  {
    question: 'Do you provide DevOps and deployment services?',
    answer: 'Yes — CI/CD, Docker, Linux/Nginx servers and TLS, included with backend projects or as a standalone piece of work.',
  },
  {
    question: 'Do you provide ongoing maintenance after project delivery?',
    answer: 'Yes, on a monthly retainer agreed in advance: bug fixes, dependency/security updates and small changes.',
  },
  {
    question: 'What technologies do you specialize in?',
    answer: 'Core: PHP/Laravel backend APIs, MySQL/PostgreSQL, Redis, Linux deployment. Secondary: Flutter integration and Vue.js front ends where a project needs them.',
  },
  {
    question: 'How do we get started?',
    answer: 'Contact me via email or the contact form. We\'ll have a free discovery call to discuss your project, requirements, timeline, and budget. From there, I\'ll provide a detailed proposal and we can begin.',
  },
];

export const highlights = [
  {
    title: 'CloudDeck',
    description: 'A self-hosted control panel for PHP, Nginx, MariaDB, PowerDNS and automated TLS.',
    tags: ['Go', 'Next.js', 'DevOps', 'Linux'],
    github: 'https://clouddeck.dakshraman.in',
    backend: 'https://github.com/dakshraman/clouddeck',
    accent: '#0071E3',
    icon: 'cloud',
  },
  {
    title: 'Devkit',
    description: 'TypeScript toolkit with 0 external runtime dependencies: tokens, payload validation, HTTP contracts.',
    tags: ['TypeScript', 'Developer Tools', 'SDK'],
    github: 'https://devkit.dakshraman.in',
    accent: '#5E6AD2',
    icon: 'toolkit',
  },
  {
    title: 'Borrow Nearby',
    description: 'Neighbourhood lending marketplace: Flutter app, Laravel API, PostGIS radius search, WebSocket chat.',
    tags: ['Flutter', 'Laravel', 'API', 'Mobile'],
    github: 'https://borrownearby.in',
    accent: '#22C55E',
    icon: 'local',
  },
  {
    title: 'Advanced School ERP',
    description: 'Laravel + PostgreSQL campus platform: admissions, fee reconciliation, gradebooks, payroll, 5-role RBAC.',
    tags: ['ERP', 'Full Stack', 'Laravel'],
    github: 'https://erp-web-lctn.onrender.com/',
    accent: '#F59E0B',
    icon: 'enterprise',
  },
];

export const navLinks = [
  { label: 'Featured', href: '#highlights' },
  { label: 'Work', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: 'Experience', href: '#experience' },
  { label: 'About', href: '#about' },
  { label: 'Blog', href: '#blog' },
  { label: 'GitHub', href: '#github' },
  { label: 'Contact', href: '#contact' },
];

export const blogs = [
  {
    slug: 'building-scalable-rest-apis-with-laravel',
    title: 'Building Scalable REST APIs with Laravel',
    excerpt: 'Designing RESTful APIs with Laravel, Redis caching and queue-based processing — patterns, trade-offs and what to measure.',
    date: '2025-06-15',
    readTime: '8 min read',
    tags: ['Laravel', 'API', 'Backend'],
    featured: true,
  },
  {
    slug: 'server-side-events-vs-websockets-laravel-reverb',
    title: 'Server-Sent Events (SSE) vs WebSockets: Real-Time with Laravel Reverb',
    excerpt: 'When to use Server-Sent Events over WebSockets. A practical guide to implementing lightweight real-time updates using Laravel Reverb without the overhead of two-way communication.',
    date: '2026-09-18',
    readTime: '7 min read',
    tags: ['Laravel', 'Reverb', 'WebSockets', 'SSE'],
    featured: false,
  },
  {
    slug: 'top-searched-it-topics',
    title: 'Top Searched IT Topics in 2026: What Developers Need to Learn',
    excerpt: 'From Agentic AI coding assistants and WebAssembly to Server-Driven UI and edge computing. Here are the most searched and highly demanded topics in IT right now.',
    date: '2026-09-15',
    readTime: '6 min read',
    tags: ['Tech Trends', 'AI', 'Career'],
    featured: false,
  },
  {
    slug: 'flutter-state-management-bloc-vs-provider-2025',
    title: 'Flutter State Management: BLoC vs Provider in 2025',
    excerpt: 'An honest comparison of BLoC and Provider patterns for Flutter apps, with real-world benchmarks and when to use each.',
    date: '2025-04-22',
    readTime: '6 min read',
    tags: ['Flutter', 'Dart', 'Architecture'],
    featured: false,
    },
  {
    slug: 'how-i-built-ai-debugging-tool-for-laravel',
    title: 'How I Built an AI Debugging Tool for Laravel',
    excerpt: 'The story behind laravel-ai-debugger — using CLI tools and intelligent error analysis to speed up Laravel development.',
    date: '2025-03-10',
    readTime: '5 min read',
    tags: ['Laravel', 'AI', 'Open Source'],
    featured: false,
    },
  {
    slug: 'securing-laravel-apps-beyond-the-basics',
    title: 'Securing Laravel Apps: Beyond the Basics',
    excerpt: 'Advanced security practices for Laravel — CSP headers, rate limiting, browser fingerprinting, and bot detection strategies.',
    date: '2025-01-18',
    readTime: '7 min read',
    tags: ['Laravel', 'Security', 'PHP'],
    featured: false,
    },
  {
    slug: 'cross-platform-deployment-flutter-to-ios-android',
    title: 'Cross-Platform Deployment: Flutter to iOS & Android',
    excerpt: 'A step-by-step guide to deploying your first Flutter app to both App Store and Play Store, including CI/CD setup.',
    date: '2024-11-05',
    readTime: '10 min read',
    tags: ['Flutter', 'DevOps', 'Mobile'],
    featured: false,
    },
  {
    slug: 'firebase-for-laravel-real-time-features',
    title: 'Firebase for Laravel: Real-Time Features Made Easy',
    excerpt: 'Integrating Firebase into Laravel projects for real-time notifications, authentication, and file storage.',
    date: '2024-09-20',
    readTime: '6 min read',
    tags: ['Firebase', 'Laravel', 'Real-Time'],
    featured: false,
    },
  {
    slug: 'laravel-reverb-vs-other-websockets',
    title: 'Laravel Reverb vs Pusher vs Soketi: Choosing the Right WebSocket',
    excerpt: 'A practical comparison of Laravel Reverb, Pusher, Soketi, and native WebSockets for real-time Laravel apps — with benchmarks, cost analysis, and deployment trade-offs.',
    date: '2025-06-28',
    readTime: '7 min read',
    tags: ['Laravel', 'WebSocket', 'Reverb', 'Real-Time'],
    featured: false,
    },
  {
    slug: 'laravel-vs-django-2025',
    title: 'Laravel vs Django in 2025: Which Backend Framework Should You Choose?',
    excerpt: 'An honest, data-driven comparison of Laravel and Django for modern web development — covering performance, ecosystem, learning curve, hosting costs, and real-world use cases.',
    date: '2025-07-01',
    readTime: '9 min read',
    tags: ['Laravel', 'Django', 'Python', 'PHP', 'Backend'],
    featured: false,
    },
  {
    slug: 'how-to-hire-freelance-laravel-developer',
    title: 'How to Hire a Freelance Laravel Developer in 2025: Complete Guide',
    excerpt: 'A practical guide for founders and agencies on vetting, hiring, and working with freelance Laravel developers — including red flags, interview questions, and rate benchmarks.',
    date: '2025-07-04',
    readTime: '8 min read',
    tags: ['Laravel', 'Freelance', 'Hiring', 'Web Development', 'Business'],
    featured: false,
    },
  {
    slug: 'laravel-performance-optimization-guide',
    title: 'Laravel Performance Optimization: 10 Proven Techniques',
    excerpt: 'A comprehensive guide to optimizing Laravel applications — from query optimization and caching strategies to queue tuning and Octane deployment.',
    date: '2025-07-04',
    readTime: '11 min read',
    tags: ['Laravel', 'Performance', 'PHP', 'Backend', 'Optimization'],
    featured: false,
    },
  {
    slug: 'ai-powered-development-tools-2025',
    title: 'AI-Powered Development Tools in 2025: What Actually Works?',
    excerpt: 'A practical review of AI coding tools — GitHub Copilot, Cursor, Claude, and ChatGPT — with real benchmarks on productivity gains, code quality, and when to use each.',
    date: '2025-07-04',
    readTime: '9 min read',
    tags: ['AI', 'Development', 'Tools', 'Productivity', 'GitHub Copilot'],
    featured: false,
    },
];

// No testimonials published: previous quotes had no verifiable source.
export const testimonials = []
