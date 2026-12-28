export type ProjectCategory =
  | 'all'
  | 'ai-security'
  | 'fintech-voice'
  | 'fullstack-saas'
  | 'automation-web';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  tier: 'flagship' | 'product';
  category: Exclude<ProjectCategory, 'all'>;
  domains: string[];
  summary: string;
  architectureHighlights: string[];
  engineering: string[];
  liveUrl?: string;
  liveLabel?: string;
  githubUrl?: string;
  relatedUrl?: string;
  relatedLabel?: string;
  note?: string;
  schematicType: 'governance' | 'ledger' | 'triage' | 'voice' | 'crm' | 'resume' | 'intel' | 'web' | 'agent';
}

export interface CapabilityItem {
  number: string;
  title: string;
  description: string;
  ctaLabel?: string;
  ctaHref?: string;
  engagementType?: string;
}

export interface ToolkitRow {
  category: string;
  items: string[];
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  summary: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
}

export interface AwardItem {
  title: string;
  year: string;
  organization?: string;
}

export interface RoleFitItem {
  id: string;
  title: string;
  summary: string;
  relatedProjectIds: string[];
  coreStack: string[];
}

export const PROFILE = {
  name: 'Sulisumen Peter',
  brandWordmark: 'SULISUMEN PETER',
  headlineKicker: 'Software & Intelligent Systems Engineering',
  headline: 'Intelligent systems engineered to work reliably.',
  lead: 'I design and build software products, AI-powered applications, and automated business systems, owning the full path from architecture and APIs to deployment and handover.',
  location: 'Lagos, Nigeria',
  availability: 'Open to worldwide remote roles, projects & partnerships',
  email: 'sulisumennyibangs@gmail.com',
  phone: '+234 703 277 9814',
  whatsappUrl: 'https://wa.me/2347032779814',
  linkedinUrl: 'https://www.linkedin.com/in/sulisumen-peter/',
  githubUrl: 'https://github.com/sulisumenpeter',
  websiteUrl: 'https://sulisumen.com.ng/',
  lisumenqRootUrl: 'https://lisumenq.sulisumen.com.ng/',
  businessChatUrl: 'https://lisumenq.sulisumen.com.ng/chat/sulisumen',
  lisumenqUrl: 'https://lisumenq.sulisumen.com.ng/ai-sales-assistant',
  automationDriveUrl:
    'https://drive.google.com/drive/folders/1bk5Rvz3cPuF7hM4FX3sSwpz6thBF9PHj?usp=sharing',
  pdfUrl: '/assets/aistudio/Sulisumen_Peter_Professional_Portfolio_2026_a32bc580.pdf',
  headshotUrl: '/assets/aistudio/perfect_dc7a925a.jpg',
};

export const HERO_METRICS = [
  { value: '10+', label: 'Years Across IT', context: 'Consulting, systems & delivery' },
  { value: '100+', label: 'Projects Delivered', context: 'Web, SaaS, AI & automation' },
  { value: '500+', label: 'Owners Trained', context: 'Digital skills & adoption' },
  { value: '5', label: 'African Countries', context: 'Cross-border advisory reach' },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    number: '01',
    title: 'Software & Web Development',
    description:
      'Responsive websites, frontend interfaces, full-stack applications, SaaS products, dashboards, authentication, validation, and maintainable application architecture.',
  },
  {
    number: '02',
    title: 'Backend & API Engineering',
    description:
      'Python, FastAPI, Node.js, REST APIs, webhooks, relational database design, third-party integrations, deterministic business logic, and data processing pipelines.',
  },
  {
    number: '03',
    title: 'Applied AI & Agentic Systems',
    description:
      'LLM-powered applications, structured tool calling, multi-agent workflows, model routing with fallbacks, retrieval pipelines, evaluation harnesses, and AI product features.',
  },
  {
    number: '04',
    title: 'Automation & Systems Integration',
    description:
      'End-to-end operational workflows with n8n, Make, and Zapier connecting CRMs, lead ingestion pipelines, notifications, executive reporting, and external APIs.',
  },
  {
    number: '05',
    title: 'Cybersecurity & Responsible AI',
    description:
      'Security-aware system design, role-based access control, deterministic policy gateways, AI risk scoring, adversarial red-teaming, governance controls, and audit trails.',
  },
  {
    number: '06',
    title: 'Data, Cloud & Handover',
    description:
      'PostgreSQL, Supabase, Airtable, Docker, Vercel, Netlify, Railway, Git/GitHub workflows, clear technical documentation, and practical user handover.',
  },
  {
    number: '07',
    title: 'Video Clipping',
    description:
      'Turn podcasts, interviews, webinars, and talking-head videos into short, captioned clips for TikTok, Instagram Reels, and YouTube Shorts. I find the strongest moments, tighten the pacing, and deliver vertical clips ready to post. No timestamps needed.',
    ctaLabel: 'Get Two Free Sample Clips',
    ctaHref: '#contact',
    engagementType: 'Video Clipping',
  },
  {
    number: '08',
    title: 'Search & AI Visibility',
    description: 'Technical SEO, answer engine optimization (AEO), generative engine optimization (GEO), search-ready service pages, structured data and visibility measurement.',
    ctaLabel: 'Explore Search & AI Visibility',
    ctaHref: '/search-ai-visibility/',
  },
];

export const SEARCH_VISIBILITY_PLATFORMS = ['Google', 'Bing', 'AI-powered search and assistants'];
export const SEARCH_VISIBILITY_PILLARS = [
  { code: 'SEO', fullName: 'Search engine optimization', title: 'Be discoverable in search', summary: 'Improve crawlability, indexability, relevance and usability.', focusPlatforms: 'Traditional search engines' },
  { code: 'AEO', fullName: 'Answer engine optimization', title: 'Answer real customer questions', summary: 'Make service information clear and accessible with relevant structured data.', focusPlatforms: 'Search answers and assistants' },
  { code: 'GEO', fullName: 'Generative engine optimization', title: 'Make business facts easy to understand', summary: 'Use consistent verified public information and accessible content.', focusPlatforms: 'AI-powered search experiences' },
];
export const SEARCH_VISIBILITY_DELIVERABLES = [
  { number: '01', title: 'Visibility audit', description: 'Identify technical barriers, content gaps and index coverage.' },
  { number: '02', title: 'Technical SEO', description: 'Improve sitemaps, metadata, canonical URLs, redirects and crawl controls.' },
  { number: '03', title: 'Search-ready service pages', description: 'Create clear and helpful pages for prospective customers.' },
  { number: '04', title: 'Structured business information', description: 'Implement relevant schema markup and consistent verified business facts.' },
  { number: '05', title: 'AI discovery readiness', description: 'Make public content accessible to appropriate search crawlers.' },
  { number: '06', title: 'Measurement and handover', description: 'Monitor indexing, impressions and clicks; document practical next steps.' },
];
export const SEARCH_VISIBILITY_FAQS = [
  { question: 'Can you guarantee rankings or AI citations?', answer: 'No. Search and AI platforms control their own results; we improve the factors a site owner can control and measure what is observable.' },
  { question: 'Do I need a new website?', answer: 'Not necessarily. We start by reviewing your current site and scope improvements based on what it needs.' },
  { question: 'How long will results take?', answer: 'That depends on the technical work, competition, and how search platforms crawl and index the site.' },
  { question: 'How much does it cost?', answer: 'Pricing depends on website size and the scope of improvements. A quote is agreed before implementation.' },
];

export const TOOLKIT: ToolkitRow[] = [
  {
    category: 'Languages & Frameworks',
    items: ['Python', 'TypeScript', 'JavaScript', 'React', 'Next.js', 'Node.js', 'FastAPI'],
  },
  {
    category: 'Applied AI & Agents',
    items: ['Gemini', 'OpenAI', 'Claude', 'Groq', 'LangChain', 'LangGraph', 'CrewAI'],
  },
  {
    category: 'Data & Storage',
    items: ['PostgreSQL', 'Supabase', 'SQL', 'Oracle Database', 'SQL Server', 'Airtable'],
  },
  {
    category: 'Automation & Integrations',
    items: ['n8n', 'Make.com', 'Zapier', 'REST APIs', 'Webhooks', 'Paystack', 'Twilio', 'WhatsApp', 'Model Context Protocol (MCP)'],
  },
  {
    category: 'Cloud & Delivery',
    items: ['Docker', 'Vercel', 'Railway', 'Netlify', 'Git / GitHub', 'Linux', 'Microsoft 365'],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Problem to Architecture',
    description:
      'Translate ambiguous business or operational goals into explicit technical requirements, data models, and an implementable architecture.',
  },
  {
    number: '02',
    title: 'End-to-End Engineering',
    description:
      'Build the actual working product across user interfaces, backend APIs, databases, third-party integrations, and automation logic.',
  },
  {
    number: '03',
    title: 'Guardrailed AI & Security',
    description:
      'Apply AI where it creates measurable leverage while keeping business rules, permissions, verification, and failure paths deterministic.',
  },
  {
    number: '04',
    title: 'Deploy, Document & Handover',
    description:
      'Test thoroughly, ship to production infrastructure, and leave clear documentation so teams can operate and evolve the system confidently.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'redteam-ai-labs',
    index: '01',
    title: 'RedTeam AI Labs',
    tier: 'flagship',
    category: 'ai-security',
    domains: ['AI Governance', 'AI Security', 'Adversarial Testing'],
    summary:
      'An AI governance and assurance platform for evaluating AI systems and agent workflows with deterministic risk scoring, compliance framework mapping, adversarial red-teaming, and tamper-evident audit evidence.',
    architectureHighlights: [
      'AI-system inventory paired with deterministic likelihood-impact risk scoring.',
      'Control mapping aligned to NIST AI RMF, EU AI Act, ISO/IEC 42001, and OECD AI Principles.',
      'Automated adversarial evaluation suites covering prompt injection, jailbreaks, data leakage, hallucinations, and bias.',
      'Incident remediation workflows, tamper-evident audit logs, and expanding runtime assurance for LLM and MCP agents.',
    ],
    engineering: [
      'Next.js',
      'Supabase / PostgreSQL',
      'Gemini API',
      'Node.js',
      'Adversarial Evaluation',
      'Playwright',
    ],
    liveUrl: 'https://red-team-ai-labs.vercel.app/',
    liveLabel: 'Live Platform',
    githubUrl: 'https://github.com/sulisumenpeter/RedTeam-AI-Labs',
    schematicType: 'governance',
  },
  {
    id: 'ledgersync',
    index: '02',
    title: 'LedgerSync',
    tier: 'flagship',
    category: 'fintech-voice',
    domains: ['Fintech', 'Backend Engineering', 'Financial Automation'],
    summary:
      'A multi-currency financial reconciliation platform built to match payment records, internal ledger entries, and bank settlements with deterministic rules and full resolution auditability.',
    architectureHighlights: [
      'FastAPI-powered matching engine supporting multi-currency transaction reconciliation.',
      'Automated discrepancy detection and structured exception classification for operations teams.',
      'Complete audit trail recording both automated matches and human-verified resolutions.',
      'Connected operational dashboard and n8n workflow integrations for finance teams.',
    ],
    engineering: [
      'Python',
      'FastAPI',
      'n8n',
      'Airtable',
      'REST APIs',
      'Financial Data Processing',
    ],
    liveUrl: 'https://ledgersync-reconciliation-platform.vercel.app/',
    liveLabel: 'Live Platform',
    githubUrl: 'https://github.com/sulisumenpeter/ledgersync-reconciliation-platform',
    schematicType: 'ledger',
  },
  {
    id: 'afritriage',
    index: '03',
    title: 'AfriTriage',
    tier: 'flagship',
    category: 'fintech-voice',
    domains: ['Health Technology', 'Voice AI', 'African Language Access'],
    summary:
      'A voice-first healthcare intake prototype engineered for code-switched African speech, transforming spoken symptom descriptions into structured triage records with human-review safeguards.',
    architectureHighlights: [
      'Speech-to-text transcription calibrated for speakers switching naturally between local African languages and English.',
      'Structured extraction of symptoms, duration, severity, clinical red flags, and missing intake fields.',
      'Deterministic urgency classification that routes uncertain or failed extractions directly to human review.',
      'Accessible web intake experience built to lower barriers to early triage communication.',
    ],
    engineering: [
      'Speech-to-Text',
      'Sahara',
      'Gemini',
      'Deterministic Triage Logic',
      'Web Application',
      'Human-Review Routing',
    ],
    liveUrl: 'https://afritriage.vercel.app/',
    liveLabel: 'Live Application',
    githubUrl: 'https://github.com/sulisumenpeter/afritriage',
    note: 'Prototype only; not a clinically validated diagnostic system or replacement for professional care.',
    schematicType: 'triage',
  },
  {
    id: 'aegisvoice',
    index: '04',
    title: 'AegisVoice',
    tier: 'flagship',
    category: 'ai-security',
    domains: ['Secure Voice Interface', 'Financial Operations', 'API Engineering'],
    summary:
      'A voice interface for financial operations engineered around a strict security boundary: interpreting spoken intent is never equivalent to authorizing an execution.',
    architectureHighlights: [
      'Architectural separation between natural-language voice intent parsing and action authorization.',
      'Deterministic security gateway enforcing role-based access control (RBAC) before sensitive operations.',
      'Policy and risk verification checks designed to prevent unauthorized or ambiguous voice commands.',
      'FastAPI backend integrated with AssemblyAI for accurate operational transcription.',
    ],
    engineering: [
      'FastAPI',
      'AssemblyAI',
      'Role-Based Access Control',
      'Deterministic Security Gateway',
      'Policy Controls',
    ],
    liveUrl: 'https://aegisvoice.vercel.app/',
    liveLabel: 'Live Platform',
    relatedUrl: 'https://red-team-ai-labs.vercel.app/',
    relatedLabel: 'Related: RedTeam AI Labs',
    schematicType: 'voice',
  },
  {
    id: 'clientbridge-crm',
    index: '05',
    title: 'ClientBridge CRM',
    tier: 'product',
    category: 'fullstack-saas',
    domains: ['Full-Stack CRM', 'AI Integration'],
    summary:
      'An AI-assisted lead ingestion and CRM automation platform linking web lead capture directly to automated qualification analysis, CRM record updates, and team alerts.',
    architectureHighlights: [
      'Automated ingestion from web capture into structured prospect records without manual copy-paste handoffs.',
      'Gemini-powered lead context analysis paired with webhook-driven Make.com automations.',
      'Synchronized Airtable and Google Sheets operational views for sales visibility.',
    ],
    engineering: ['Next.js', 'Make.com', 'Gemini', 'Webhooks', 'Airtable', 'Google Sheets'],
    liveUrl: 'https://clientbridge-crm.vercel.app/',
    liveLabel: 'Live Application',
    githubUrl: 'https://github.com/sulisumenpeter/clientbridge-crm',
    schematicType: 'crm',
  },
  {
    id: 'cvscan-ai',
    index: '06',
    title: 'CVScan AI',
    tier: 'product',
    category: 'fullstack-saas',
    domains: ['SaaS', 'Document Processing', 'Career Tech'],
    summary:
      'An AI resume analysis SaaS that benchmarks CVs against target job descriptions, surfaces keyword gaps, and generates tailored interview questions and cover letters.',
    architectureHighlights: [
      'End-to-end document parsing with structured match scoring and missing-keyword detection.',
      'Authenticated user workspace with saved analysis history and reusable outputs.',
      'Multi-provider LLM routing with automatic fallback handling for resilient uptime.',
    ],
    engineering: ['Next.js', 'Document Parsing', 'Authentication', 'Multi-LLM Routing', 'Vercel'],
    liveUrl: 'https://cvscanai.vercel.app/',
    liveLabel: 'Live Application',
    githubUrl: 'https://github.com/sulisumenpeter/cvscanai',
    schematicType: 'resume',
  },
  {
    id: 'adintelix',
    index: '07',
    title: 'AdIntelix',
    tier: 'product',
    category: 'fullstack-saas',
    domains: ['Advertising Intelligence', 'Data Products', 'Executive Reporting'],
    summary:
      'An advertising intelligence platform converting raw campaign and lead telemetry into transparent executive reports that distinguish model estimates from verified revenue outcomes.',
    architectureHighlights: [
      'Decision-grade reporting that prevents false conclusions, such as separating missing revenue fields from poor lead fit.',
      'Distinguishes ad-fatigue warnings from verified campaign underperformance.',
      'Executive-ready KPI framing focused on clarity over vanity dashboards.',
    ],
    engineering: ['Data Analysis', 'AI-Assisted Reporting', 'Lead Scoring', 'Campaign Intelligence'],
    note: 'Active product in development; private architecture without a public demo URL.',
    schematicType: 'intel',
  },
  {
    id: 'apexrise-consulting',
    index: '08',
    title: 'ApexRise Consulting Website',
    tier: 'product',
    category: 'automation-web',
    domains: ['Client Web Development', 'Business Website'],
    summary:
      'A production corporate website designed and deployed for a management consulting organization, demonstrating clean web craft alongside backend and AI systems engineering.',
    architectureHighlights: [
      'Clear service positioning, responsive layout architecture, and fast production delivery.',
      'Built for business credibility, straightforward navigation, and client lead inquiries.',
    ],
    engineering: ['Modern Web Stack', 'Responsive Architecture', 'Production Deployment'],
    liveUrl: 'https://apexriseconsult.com/',
    liveLabel: 'Live Website',
    schematicType: 'web',
  },
  {
    id: 'autonomous-job-agent',
    index: '09',
    title: 'Autonomous Job-Hunting Agent',
    tier: 'product',
    category: 'automation-web',
    domains: ['Agentic Workflow', 'Research', 'Outreach Automation'],
    summary:
      'An n8n multi-step agentic workflow orchestrating job discovery, company intelligence, recruiter enrichment, personalized email drafting, and live application tracking.',
    architectureHighlights: [
      'Connects scraping, web research, contact enrichment, and email outreach in a unified pipeline.',
      'Uses Groq-hosted Llama 3.3 for low-latency analysis and message personalization.',
      'Replaces fragmented manual job-search tasks with structured status tracking.',
    ],
    engineering: ['n8n', 'Apify', 'Groq Llama 3.3', 'Tavily', 'Prospeo', 'Hunter.io', 'Gmail'],
    liveUrl:
      'https://drive.google.com/drive/folders/1bk5Rvz3cPuF7hM4FX3sSwpz6thBF9PHj?usp=sharing',
    liveLabel: 'Automation Collection',
    schematicType: 'agent',
  },
];


export const ENTREPRENEURSHIP_IMPACT = [
  { value: '100+', label: 'Technology projects' },
  { value: '500+', label: 'Business owners trained' },
  { value: '200+', label: 'CAC filings supported' },
  { value: '$5,000', label: 'Seed funding received' },
];

export const ROLE_FITS: RoleFitItem[] = [
  {
    id: 'applied-ai',
    title: 'Intelligent Systems Engineer',
    summary:
      'Build and integrate LLM-powered applications, structured extraction pipelines, multi-provider model APIs, and production AI product features.',
    relatedProjectIds: ['redteam-ai-labs', 'afritriage', 'cvscan-ai'],
    coreStack: ['Python', 'TypeScript', 'Gemini', 'OpenAI', 'Claude', 'LangGraph'],
  },
  {
    id: 'ai-automation',
    title: 'Automation & Integration Engineer',
    summary:
      'Design resilient end-to-end workflows uniting CRMs, webhooks, third-party APIs, enrichment tools, and AI decision nodes for real operational leverage.',
    relatedProjectIds: ['clientbridge-crm', 'autonomous-job-agent', 'ledgersync'],
    coreStack: ['n8n', 'Make.com', 'Zapier', 'Webhooks', 'Airtable', 'REST APIs'],
  },
  {
    id: 'fullstack',
    title: 'Full-Stack Software Engineer',
    summary:
      'Deliver complete web applications, SaaS platforms, responsive client sites, authentication flows, relational databases, and polished UI architecture.',
    relatedProjectIds: ['cvscan-ai', 'clientbridge-crm', 'apexrise-consulting'],
    coreStack: ['React', 'Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Supabase'],
  },
  {
    id: 'backend',
    title: 'Backend & API Engineer',
    summary:
      'Develop Python/FastAPI and Node.js backend services, deterministic business engines, data reconciliation pipelines, and secure integration APIs.',
    relatedProjectIds: ['ledgersync', 'aegisvoice', 'redteam-ai-labs'],
    coreStack: ['Python', 'FastAPI', 'Node.js', 'PostgreSQL', 'Docker', 'SQL'],
  },
  {
    id: 'ai-governance',
    title: 'AI Safety & Governance Engineer',
    summary:
      'Contribute to adversarial testing, prompt-injection evaluation, deterministic risk scoring, RBAC policy gateways, and audit-ready AI compliance controls.',
    relatedProjectIds: ['redteam-ai-labs', 'aegisvoice', 'afritriage'],
    coreStack: ['NIST AI RMF', 'EU AI Act', 'ISO 42001', 'Adversarial Testing', 'RBAC'],
  },
  {
    id: 'solutions',
    title: 'Solutions Engineer / Technical Consultant',
    summary:
      'Bridge technical architecture and executive stakeholders by turning messy operational bottlenecks into scoped blueprints, working software, and trained teams.',
    relatedProjectIds: ['adintelix', 'ledgersync', 'apexrise-consulting'],
    coreStack: ['System Architecture', 'Client Discovery', 'Technical Handover', 'Training'],
  },
];

export const WHY_CONSIDER_ME = [
  'Contribute across software engineering, AI integration, automation, and IT operations rather than being siloed in a single layer.',
  'Track record of shipped websites, SaaS apps, APIs, AI systems, and workflows backed by live deployments and public GitHub repositories.',
  'Fluency in both operational realities and engineering trade-offs, communicating clearly with engineers and business stakeholders alike.',
  'Cybersecurity-first discipline across permissions, deterministic policy controls, adversarial testing, and auditability.',
  'Proven delivery leadership through founding a consultancy and training 500+ learners across five African countries.',
];
