export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  duration?: string;
  current?: boolean;
  teamSize?: string;
  highlights: string[];
  stack: string[];
}

export interface SubModule {
  name: string;
  description: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: 'AI & Automation' | 'IoT & Real-Time' | 'E-Commerce' | 'FinTech & Microservices';
  summary: string;
  highlights: string[];
  subModules?: SubModule[];
  techStack: string[];
}

export interface SkillCategory {
  id: string;
  label: string;
  group: 'Backend & Data' | 'Cloud & DevOps' | 'AI & Real-Time' | 'Frontend' | 'Security & Analytics' | 'Workflow & Other';
  items: string[];
}

export const PROFILE = {
  name: 'Sivaneshan',
  title: 'Software Engineer',
  tagline: 'Production Systems (15L+ Users) • Agentic Workflows • Cloud & IoT',
  location: 'Coimbatore, Tamil Nadu',
  phone: '8056374967',
  email: 'sivaneshanms3@gmail.com',
  linkedin: 'https://www.linkedin.com/in/sivaneshan-s-b811b321a',
  summary:
    'Software Engineer with over 4 years of experience maintaining production applications serving 15L+ users. Deep expertise in agentic workflows, backend architecture, cloud infrastructure, and cross-border collaboration—including working alongside a Chinese engineering team on a real-time IoT project.',
  metrics: [
    { label: 'Prod Scale', value: '15L+ Users', detail: 'Maintaining high-traffic prod app' },
    { label: 'AI & Agents', value: 'Agentic', detail: 'Claude Code & agentic workflows' },
    { label: 'Experience', value: '4+ Yrs', detail: 'Sep 2022 – Present' },
    { label: 'Problem Solving', value: '100+ DSA', detail: 'Data Structures & Algorithms' },
  ],
  languages: ['English', 'Tamil', 'Malayalam'],
  education: {
    degree: 'UG — B.Com E-commerce',
    institution: 'PSG College of Arts and Science, Coimbatore',
    period: 'June 2019 – May 2022',
  },
} as const;

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'orane-healthcare',
    role: 'Software Engineer',
    company: 'Orane Healthcare Pvt. Ltd.',
    period: 'Sep 2026 – Present',
    current: true,
    teamSize: '15L+ Users Production App',
    highlights: [
      'Maintaining and scaling a production healthcare application serving 15L+ users with high availability and reliability.',
      'Designing and integrating agentic workflows and AI-assisted engineering pipelines using Claude Code.',
      'Building and maintaining fullstack services across Node.js, Astro.js, React.js, and PHP.',
    ],
    stack: [
      'Agentic Workflows',
      'Claude Code',
      'Node.js',
      'Astro.js',
      'React.js',
      'PHP',
    ],
  },
  {
    id: 'dossier-nexus',
    role: 'Backend Developer',
    company: 'Dossier Nexus Academia Pvt. Ltd.',
    period: 'Nov 2024 – Sep 2026',
    teamSize: '3-member team',
    highlights: [
      'Led backend development of dossier.nexus with robust APIs, AI.DNA integration, AI credits subscription system, and secure RBAC for reliable, high-performance workflows.',
      'Worked with a 3-member team to build scalable modules like dynamic websites, registrations, AI insights, and digital certificates.',
    ],
    stack: [
      'Node.js',
      'React.js',
      'PostgreSQL',
      'Claude API',
      'Docker',
      'Razorpay',
      'Grafana',
      'Prometheus',
      'Cloudflare',
      'GitHub Actions',
    ],
  },
  {
    id: 'briston-innovation',
    role: 'Software Developer',
    company: 'Briston Innovation Labs',
    period: 'Sep 2022 – Nov 2024',
    duration: '2 yrs 2 months',
    teamSize: 'Managed 5 team members',
    highlights: [
      'Lead backend developer and managed 5 team members across production deliveries.',
      'Collaborated with a Chinese engineering team to lead backend development on an IoT real-time communication project (ArcticFoxID).',
      'Leveraged a diverse tech stack including Node.js, PostgreSQL, MongoDB, Vue, React, and AWS to build and deploy scalable applications.',
      'Integrated real-time communication, IoT, and payment solutions, while optimizing performance with tools like PageSpeed and Lighthouse.',
    ],
    stack: [
      'Node.js',
      'TypeScript',
      'PostgreSQL',
      'MongoDB',
      'Vue.js',
      'React.js',
      'AWS',
      'MQTT',
      'WebSockets',
      'Lighthouse',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'dossier-nexus-project',
    number: '01',
    title: 'Dossier.nexus',
    subtitle: 'AI Powered Event Management Automation',
    category: 'AI & Automation',
    summary:
      'Create and set up an event within 5 minutes. Automatically generates a website, registration forms, and check-ins, and manages registrations in sheets, announcements, and the central dashboard.',
    highlights: [
      'Automated 5-minute event provisioning with dynamic website & form generation',
      'Subscription engine with AI credits top-up system & Razorpay billing',
      'Robust Role-Based Access Control (RBAC), AI integration & image compression',
      'Production observability powered by Grafana, Prometheus & Cloudflare',
    ],
    techStack: [
      'Node.js',
      'React.js',
      'PostgreSQL',
      'Docker',
      'Claude API integration',
      'Razorpay',
      'SquareBrothers Server (App & DB hosting)',
      'Grafana',
      'Prometheus',
      'Cloudflare',
      'GitHub Actions',
    ],
  },
  {
    id: 'arcticfox-id',
    number: '02',
    title: 'ArcticFoxID',
    subtitle: 'IoT Real-time Communication Mobile App — Backend',
    category: 'IoT & Real-Time',
    summary:
      'Led the backend team in collaboration with a Chinese development team to power real-time IoT communication, location awareness, and emergency response workflows.',
    highlights: [
      'Real-time messaging across individual and group chats via MQTT & persistent services',
      'Scheduled reminders, geofencing boundaries, and instant SOS alert pipelines',
      'Voice/audio synthesis integration using Amazon Polly and AWS media storage',
      'Cross-border collaboration leading backend architecture and API contracts',
    ],
    techStack: [
      'Node.js',
      'TypeScript',
      'PostgreSQL',
      'AWS (EC2, RDS, S3, Amazon Polly)',
      'MQTT',
      'FTP',
      'Vercel',
    ],
  },
  {
    id: 'vayalagro',
    number: '03',
    title: 'Vayalagro',
    subtitle: 'Agro-based E-commerce — Website, Admin Panel & Mobile App Backend',
    category: 'E-Commerce',
    summary:
      'End-to-end agricultural marketplace enabling sellers to onboard products, equipment, and livestock while admins publish daily market commodity prices and track user analytics.',
    highlights: [
      'Multi-category seller onboarding for agro products, equipment, and livestock',
      'Admin operations portal for daily market price updates of commodities',
      'Backend-driven user analytics, versioned APIs, and CloudFront CDN asset delivery',
      'Code quality & SEO instrumentation via SonarQube, GA, GTM & Search Console',
    ],
    techStack: [
      'Vue.js',
      'Pinia (Vuex)',
      'Node.js',
      'PostgreSQL',
      'AWS (RDS, S3, CloudFront)',
      'API Versioning',
      'Heroku',
      'Namecheap',
      'Cloudflare',
      'SonarQube',
      'Google Analytics',
      'Google Tag Manager',
      'Google Search Console',
    ],
  },
  {
    id: 'axlerate',
    number: '04',
    title: 'Axlerate',
    subtitle: 'Outsourced Product Suite — Microservices & FinTech Integrations',
    category: 'FinTech & Microservices',
    summary:
      'Multi-module backend platform spanning real-time inventory/invoicing, compliant property transfer escrow workflows, and automated government & credit ID verification.',
    highlights: [
      'Microservices architecture combining Node.js and Laravel with API caching & rate limiting',
      'High-assurance third-party API integrations for payments, compliance, and KYC checks',
    ],
    subModules: [
      {
        name: 'Invoice Management',
        description:
          'A backend solution for managing inventory and invoices, enabling real-time stock tracking, invoice generation, and secure data management.',
      },
      {
        name: 'Escrow (Castler)',
        description:
          'A platform designed to facilitate secure property transfers through an escrow system. Ensures compliance, manages payments, and streamlines transfers between buyers, sellers, and agents in a transparent and safe environment.',
      },
      {
        name: 'Paysprint — ID Verification',
        description:
          'Automated verification workflows to validate Aadhar, driving license, CIBIL score, and other government IDs.',
      },
    ],
    techStack: [
      'Docker',
      'Microservices',
      'Node.js',
      'Laravel',
      'MySQL',
      'PostgreSQL',
      'AWS (EC2, S3)',
      'API Caching',
      'Rate Limiter',
      'Third Party API Integration',
    ],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'backend',
    label: 'Backend',
    group: 'Backend & Data',
    items: [
      'Node.js',
      'Express.js',
      'TypeScript',
      'Python',
      'PHP',
      'Laravel (PHP)',
      'PostgreSQL',
      'MySQL',
      'MongoDB',
      'REST API',
      'GraphQL',
      'Sequelize',
      'Mongoose',
      'Redis',
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend',
    group: 'Frontend',
    items: ['React.js', 'Astro.js', 'Vue.js', 'Pinia', 'Vuex'],
  },
  {
    id: 'cloud',
    label: 'Cloud Services',
    group: 'Cloud & DevOps',
    items: [
      'AWS (EC2, RDS, S3, IAM, CloudFront, Lambda, Amazon Polly)',
      'Microsoft Azure (Virtual Machine, Storage, ARM, Terraform, Bicep)',
      'GCP (OAuth, google-tts)',
      'Firebase',
      'FTP',
    ],
  },
  {
    id: 'hosting',
    label: 'Web Hosting',
    group: 'Cloud & DevOps',
    items: ['Hostinger', 'GoDaddy', 'Namecheap', 'Heroku', 'Vercel', 'Netlify', 'Render'],
  },
  {
    id: 'realtime',
    label: 'Real-time Communication',
    group: 'AI & Real-Time',
    items: ['WebSockets', 'MQTT', 'socket.io'],
  },
  {
    id: 'ai',
    label: 'AI Integration',
    group: 'AI & Real-Time',
    items: [
      'Agentic Workflows',
      'Claude Code',
      'Multi-agent systems',
      'Anthropic AI (Claude APIs)',
      'Cohere',
      'Chroma',
      'vectorDB',
    ],
  },
  {
    id: 'perf',
    label: 'Web Performance Optimization',
    group: 'Security & Analytics',
    items: ['SEO', 'PageSpeed', 'Lighthouse', 'Caching'],
  },
  {
    id: 'analytics',
    label: 'Analytics & Monitoring',
    group: 'Security & Analytics',
    items: [
      'Grafana',
      'Prometheus',
      'Google Analytics',
      'Google Tag Manager',
      'Google Search Console',
      'New Relic',
      'Microsoft Clarity',
    ],
  },
  {
    id: 'payments',
    label: 'Payment Integration',
    group: 'Backend & Data',
    items: ['Razorpay'],
  },
  {
    id: 'cicd',
    label: 'CI/CD & Version Control',
    group: 'Cloud & DevOps',
    items: ['Git', 'GitHub', 'GitHub Actions', 'Docker', 'Bitbucket', 'SonarQube', 'CodiumAI'],
  },
  {
    id: 'security',
    label: 'Security',
    group: 'Security & Analytics',
    items: ['Cloudflare', 'Rate Limiting', 'JWT', 'OAuth', 'Multi-Factor Authentication'],
  },
  {
    id: 'dsa',
    label: 'Problem Solving',
    group: 'Workflow & Other',
    items: ['100+ Data Structures and Algorithms (DSA) problems solved'],
  },
  {
    id: 'other',
    label: 'Other Skills & Tools',
    group: 'Workflow & Other',
    items: [
      'Notifications',
      'OTP Services (2FA, JioDLT)',
      'DB Migrations',
      'API Versioning',
      'FTP',
      'Swagger',
      'Jira',
      'Notion',
      'Figma',
      'Slack',
      'Cursor',
      'Copilot',
      'Codex',
      'Antigravity',
      'Windsurf',
    ],
  },
];
