export const CV_PDF_PATH = '/assets/aistudio/SANGWA_EMMANUEL_-_CV_4e543780.pdf';

export const PERSONAL_INFO = {
  name: 'Sangwa Emmanuel',
  role: 'Senior Backend Developer',
  location: 'Kigali, KK 3 · Rwanda',
  phone: '+250 784 113 888',
  email: 'sangwa22@gmail.com',
  linkedin: 'https://linkedin.com/in/sangwa-e',
  linkedinLabel: 'linkedin.com/in/sangwa-e',
  github: 'https://github.com/SANGWA-JAVA-APPS/guru',
  githubLabel: 'github.com/SANGWA-JAVA-APPS/guru',
  website: 'https://codeguru-pro.com',
  websiteLabel: 'codeguru-pro.com',
  summary:
    'Senior Backend Developer with 10 years of experience in Java, specializing in automating tasks and optimizing backend systems. Skilled in designing and implementing scalable microservices, optimizing database queries, and integrating third-party APIs. Experienced in leading development teams, mentoring junior developers, and driving system improvements.',
};

export interface ArchitectureNode {
  id: string;
  label: string;
  layer: string;
  x: number;
  y: number;
  protocol: string;
  description: string;
  technologies: string[];
}

export interface ArchitectureBlueprint {
  id: string;
  title: string;
  organization: string;
  period: string;
  summary: string;
  nodes: ArchitectureNode[];
  edges: { from: string; to: string }[];
}

export const ARCHITECTURE_BLUEPRINTS: ArchitectureBlueprint[] = [
  {
    id: 'airtel-momo',
    title: 'Telecom & MoMo Payment Middleware',
    organization: '4C Group — Airtel Rwanda',
    period: 'Sept 2025 – July 2026',
    summary:
      'Mission-critical middleware supporting Mobile Money (MoMo), P2P, P2M digital payments, API orchestration, and high-availability production monitoring.',
    nodes: [
      {
        id: 'gateway',
        label: 'API Gateway',
        layer: 'Ingress Layer',
        x: 75,
        y: 80,
        protocol: 'HTTPS / REST',
        description:
          'Routes incoming telecom, P2P, and P2M payment requests with authentication, rate control, and payload validation.',
        technologies: ['Java', 'API Integration', 'Spring Cloud'],
      },
      {
        id: 'orchestrator',
        label: 'MoMo Orchestrator',
        layer: 'Core Middleware',
        x: 245,
        y: 80,
        protocol: 'ISO / Async',
        description:
          'Coordinates digital payment flows, third-party bank handshakes, and transaction state reconciliation across Airtel Rwanda services.',
        technologies: ['Java', 'Spring Boot', 'Microservices'],
      },
      {
        id: 'monitoring',
        label: 'Incident & Ops Monitor',
        layer: 'Observability',
        x: 160,
        y: 205,
        protocol: 'Telemetry',
        description:
          'Investigates transaction failures, tracks system bottlenecks across cloud and on-premises infrastructure, and maintains high service availability.',
        technologies: ['Linux', 'Docker', 'Kubernetes'],
      },
      {
        id: 'ledger',
        label: 'Enterprise Ledger',
        layer: 'Persistence',
        x: 345,
        y: 205,
        protocol: 'JDBC / SQL',
        description:
          'Stores high-volume financial transaction records with optimized database queries for reliable settlement and audit trails.',
        technologies: ['SQL', 'MySQL', 'Performance Tuning'],
      },
    ],
    edges: [
      { from: 'gateway', to: 'orchestrator' },
      { from: 'orchestrator', to: 'ledger' },
      { from: 'orchestrator', to: 'monitoring' },
      { from: 'gateway', to: 'monitoring' },
    ],
  },
  {
    id: 'rubavu-port',
    title: 'Rubavu Port Operations Platform',
    organization: 'CodeGuru — Rubavu',
    period: 'Dec 2024 – Aug 2025',
    summary:
      'End-to-end maritime port operations platform launched within weeks to digitize vessel berthing, truck logistics, cargo handling, and billing.',
    nodes: [
      {
        id: 'portal',
        label: 'Operations UI',
        layer: 'Client Layer',
        x: 75,
        y: 80,
        protocol: 'ReactJS / HTTP',
        description:
          'Operational dashboard used by port officers to coordinate vessel arrivals, truck dispatch, and cargo handoffs in real time.',
        technologies: ['ReactJS', 'REST APIs'],
      },
      {
        id: 'berthing',
        label: 'Port Core API',
        layer: 'Spring Boot',
        x: 250,
        y: 80,
        protocol: 'REST / JSON',
        description:
          'Manages vessel berthing schedules, exit clearances, cargo movement between trucks, vessels, and warehouses, and automated invoicing.',
        technologies: ['Java', 'Spring Boot'],
      },
      {
        id: 'billing',
        label: 'Payment & Billing',
        layer: 'Settlement',
        x: 160,
        y: 205,
        protocol: 'Transactional',
        description:
          'Generates port fee invoices, tracks payment verification for vessels and cargo consignments, and enforces exit clearance rules.',
        technologies: ['Java', 'API Design'],
      },
      {
        id: 'mysql',
        label: 'Port Operations DB',
        layer: 'Data Store',
        x: 345,
        y: 205,
        protocol: 'Relational SQL',
        description:
          'Centralized relational store tracking vessel manifests, truck logs, warehouse inventory, and financial invoices.',
        technologies: ['MySQL', 'SQL Indexing'],
      },
    ],
    edges: [
      { from: 'portal', to: 'berthing' },
      { from: 'berthing', to: 'billing' },
      { from: 'berthing', to: 'mysql' },
      { from: 'billing', to: 'mysql' },
    ],
  },
  {
    id: 'magerwa-revenue',
    title: 'Border Cargo & Bank Reconciliation',
    organization: 'Magerwa — Kigali',
    period: 'Sept 2021 – Mar 2024',
    summary:
      'Multi-border cargo data consolidation, automated revenue projection engine, and direct bank-integrated payment portal that improved customer experience by 87%.',
    nodes: [
      {
        id: 'borders',
        label: 'Border Posts Feed',
        layer: 'Multi-Site Input',
        x: 75,
        y: 80,
        protocol: 'Batch / API',
        description:
          'Ingests and consolidates customs cargo manifests from distributed border posts into unified reporting pipelines.',
        technologies: ['Java', 'SQL'],
      },
      {
        id: 'forecast',
        label: 'Revenue Engine',
        layer: 'Analytics Core',
        x: 250,
        y: 80,
        protocol: 'Indexed SQL',
        description:
          'Runs revenue projection calculations over consolidated cargo volumes using performant indexed queries for financial planning.',
        technologies: ['Java', 'MySQL', 'Docker'],
      },
      {
        id: 'bank',
        label: 'Bank Payment Portal',
        layer: 'Integration',
        x: 160,
        y: 205,
        protocol: 'Bank API / USSD',
        description:
          'Connects directly with banking channels to streamline financial reconciliation, eliminate manual processing, and boost customer UX by 87%.',
        technologies: ['Java', 'ReactJS', 'Docker'],
      },
      {
        id: 'reports',
        label: 'Executive Reports',
        layer: 'Frontend View',
        x: 345,
        y: 205,
        protocol: 'HTTPS',
        description:
          'Provides finance and operations leadership with consolidated border cargo insights and real-time payment reconciliation status.',
        technologies: ['ReactJS', 'MySQL'],
      },
    ],
    edges: [
      { from: 'borders', to: 'forecast' },
      { from: 'forecast', to: 'reports' },
      { from: 'forecast', to: 'bank' },
      { from: 'bank', to: 'reports' },
    ],
  },
];

export interface ExperienceItem {
  id: string;
  company: string;
  location: string;
  role: string;
  period: string;
  focus: string;
  highlights: { title?: string; text: string }[];
  stack: string[];
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: '4c-group',
    company: '4C Group',
    location: 'Kigali',
    role: 'Software Engineer',
    period: 'September 2025 – July 2026',
    focus: 'Telecommunications & Fintech Systems for Airtel Rwanda',
    highlights: [
      {
        text: 'Develops and supports telecommunications and fintech solutions for Airtel Rwanda, including Mobile Money (MoMo), P2P, P2M, digital payment platforms, and other telecom services.',
      },
      {
        text: 'Monitors production systems, investigates transaction failures, and troubleshoots application and infrastructure issues to ensure high service availability.',
      },
      {
        text: 'Designs and integrates APIs, middleware, and enterprise systems supporting secure financial transactions and telecommunications services.',
      },
      {
        text: 'Supports cloud and on-premises infrastructure, system monitoring, incident management, and performance optimization for mission-critical platforms.',
      },
      {
        text: 'Collaborates with cross-functional teams to deliver scalable, secure, and reliable software solutions using modern software engineering and DevOps practices.',
      },
    ],
    stack: ['Java', 'Spring Boot', 'Microservices', 'API Integration', 'Docker', 'Kubernetes', 'Linux'],
  },
  {
    id: 'codeguru-rubavu',
    company: 'CODEGURU',
    location: 'Rubavu',
    role: 'Software Engineer',
    period: 'December 2024 – August 2025',
    focus: 'Rubavu Port Management System',
    highlights: [
      {
        text: 'Built a port management system using Java Spring Boot, ReactJS, and MySQL to streamline Rubavu Port operations. Launched core functionality swiftly, enabling operations to begin within weeks.',
      },
      {
        text: 'Manages vessel berthing, payments, and exits.',
      },
      {
        text: 'Tracks truck logistics, cargo handling, and invoices.',
      },
      {
        text: 'Oversees cargo movement across truck, vessel, and warehouse workflows alongside billing.',
      },
    ],
    stack: ['Java', 'Spring Boot', 'ReactJS', 'MySQL', 'API Design'],
  },
  {
    id: 'codeguru-kigali',
    company: 'CODEGURU',
    location: 'Kigali',
    role: 'Software Engineer',
    period: 'March 2024 – December 2024',
    focus: 'AI-Enhanced Code Generator Architecture',
    highlights: [
      {
        title: 'Defined Modular Structure',
        text: 'Outlined the main functional modules for the AI-enhanced code generator, organizing components to handle specific aspects such as code generation, API design, and user interface.',
      },
      {
        title: 'Established API Standards',
        text: 'Developed guidelines to ensure consistency, clarity, and ease of use in the generated APIs, addressing endpoint organization, naming conventions, and response formatting.',
      },
      {
        title: 'Ensured Reusability and Extensibility',
        text: 'Designed components to be modular and reusable, allowing users to easily extend and customize generated applications with minimal setup.',
      },
    ],
    stack: ['Java', 'ReactJS', 'MySQL', 'Docker', 'API Standards'],
  },
  {
    id: 'magerwa',
    company: 'MAGERWA',
    location: 'Kigali',
    role: 'Software Engineer',
    period: 'September 2021 – March 2024',
    focus: 'Border Cargo Analytics & Bank Payment Integration',
    highlights: [
      {
        text: 'Developed a reporting feature to consolidate cargo data from various border posts, providing comprehensive insights for revenue forecasting.',
      },
      {
        text: 'Implemented calculations to project revenue based on consolidated data, enabling more accurate financial planning.',
      },
      {
        text: 'Added a payment portal integrated with the bank, streamlining financial reconciliation and reducing manual processing.',
      },
      {
        text: 'Improved customer experience by 87% through enhanced payment options, making transactions faster and more accessible.',
      },
    ],
    stack: ['Java', 'ReactJS', 'MySQL', 'Docker', 'SQL Optimization'],
  },
  {
    id: 'toyota-rwanda',
    company: 'TOYOTA RWANDA',
    location: 'Kigali',
    role: 'Software Engineer',
    period: 'March 2019 – September 2021',
    focus: 'Automotive Inventory & Partner Search Platform',
    highlights: [
      {
        text: 'Built a Car Parts Locator system to help sales partners quickly locate car parts, enhancing efficiency in part identification and inventory management.',
      },
      {
        text: 'Improved user experience with streamlined search and categorization features across automotive parts catalogs.',
      },
    ],
    stack: ['Java', 'Spring Boot', 'ReactJS', 'NextJS', 'MySQL'],
  },
  {
    id: 'progress-mih',
    company: 'PROGRESS MIH',
    location: 'Kigali',
    role: 'Software Engineer',
    period: 'March 2016 – September 2019',
    focus: 'Real-Time Queuing, USSD Civic Reporting & Budget Tracking',
    highlights: [
      {
        text: 'Developed a notification system to display incoming and served customers, linked to a clocking system to track service duration, improving customer flow and wait-time management with real-time updates.',
      },
      {
        text: 'Created a system to generate detailed reports on the status of distributed cows (sick, deceased, newly born), facilitating livestock tracking and efficient veterinary resource allocation.',
      },
      {
        text: 'Designed a USSD-based reporting system alerting veterinarians to citizen-reported cow health issues, ensuring timely emergency response via mobile accessibility.',
      },
      {
        text: 'Developed a centralized reporting tool to monitor budget consumption per project, track progress by location, and record materials used for accountability.',
      },
    ],
    stack: ['Java', 'MySQL', 'PHP', 'jQuery', 'USSD'],
  },
];

export type ProjectCategory = 'all' | 'fintech' | 'logistics' | 'enterprise';

export interface UssdStep {
  step: number;
  screen: string;
  options?: string[];
  inputHint?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  year: string;
  organization: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  featured?: boolean;
  summary: string;
  impact: string;
  architectureNotes: string[];
  stack: string[];
  visualType: 'port' | 'ussd' | 'sql' | 'codegen' | 'parts' | 'queue' | 'budget' | 'vet';
  ussdFlow?: UssdStep[];
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'port-management',
    title: 'Port Management System',
    year: '2024 – 2025',
    organization: 'CodeGuru · Rubavu Port',
    category: 'logistics',
    categoryLabel: 'Logistics & Ports',
    featured: true,
    summary:
      'Comprehensive operational platform streamlining Rubavu Port vessel berthing, truck logistics, cargo movement, and billing—launched into live operations within weeks.',
    impact: 'Rapid core launch enabling end-to-end vessel, truck, and warehouse coordination',
    architectureNotes: [
      'Spring Boot REST APIs orchestrating vessel berthing schedules, berth fee calculations, and port exit clearances.',
      'Unified tracking across truck gate-in, cargo transfer (truck/vessel/warehouse), and automated invoice generation.',
      'ReactJS operator console backed by normalized MySQL transactional schemas.',
    ],
    stack: ['Java', 'Spring Boot', 'ReactJS', 'MySQL'],
    visualType: 'port',
  },
  {
    id: 'ussd-invoice-payment',
    title: 'USSD Invoice Payment & Integration',
    year: '2023',
    organization: 'Magerwa · Bank Integration',
    category: 'fintech',
    categoryLabel: 'Fintech & USSD',
    featured: true,
    summary:
      'USSD mobile payment app and bank-integrated portal enabling instant invoice lookup, mobile settlement, and automated financial reconciliation.',
    impact: '87% improvement in customer payment experience and faster reconciliation',
    architectureNotes: [
      'Stateless session state machine in Java handling telecom USSD menu hops with low-latency timeout safety.',
      'Direct bank integration API automating payment confirmation and eliminating manual invoice reconciliation.',
      'Supports accessible feature-phone and smartphone payments without internet dependency.',
    ],
    stack: ['Java', 'USSD Gateway', 'Bank APIs', 'MySQL', 'Docker'],
    visualType: 'ussd',
    ussdFlow: [
      {
        step: 1,
        screen: 'MAGERWA PAYMENT\n1. Pay Cargo Invoice\n2. Check Invoice Status\n3. Recent Receipts\n0. Exit',
        options: ['1', '2', '3'],
      },
      {
        step: 2,
        screen: 'Enter Invoice Reference:\n(e.g. INV-2023-8841)',
        inputHint: 'INV-2023-8841',
      },
      {
        step: 3,
        screen: 'Invoice: INV-2023-8841\nAmount: 145,000 RWF\nBorder: Rubavu Post\n1. Confirm & Pay via Bank/MoMo\n2. Cancel',
        options: ['1', '2'],
      },
      {
        step: 4,
        screen: 'Payment Confirmed.\nRef: TXN-994021\nStatus: Reconciled with Bank.\nReceipt sent via SMS.',
      },
    ],
  },
  {
    id: 'cargo-reporting',
    title: 'Cargo Reporting & Revenue Forecasting',
    year: '2023',
    organization: 'Magerwa · Border Operations',
    category: 'logistics',
    categoryLabel: 'Logistics & Ports',
    summary:
      'High-performance cargo consolidation and revenue projection system unifying data from multiple border posts using performant indexed SQL queries.',
    impact: 'Accurate multi-border financial forecasting and consolidated executive reporting',
    architectureNotes: [
      'Composite SQL indexing strategies reducing multi-border aggregation query latency across historical cargo ledgers.',
      'Automated revenue projection models built in Java with containerized deployment via Docker.',
    ],
    stack: ['Java', 'SQL', 'MySQL', 'ReactJS', 'Docker'],
    visualType: 'sql',
  },
  {
    id: 'ai-code-generator',
    title: 'AI-Enhanced Code Generator',
    year: '2024',
    organization: 'CodeGuru · Kigali',
    category: 'enterprise',
    categoryLabel: 'Enterprise Platforms',
    summary:
      'Modular code generation architecture defining standardized API endpoint conventions, reusable templates, and extensible full-stack scaffolding.',
    impact: 'Standardized REST API output and rapid customizable application generation',
    architectureNotes: [
      'Defined core modular separation across code generation engines, API specification builders, and UI layers.',
      'Enforced endpoint naming, response envelopes, and extensible component contracts across Java and ReactJS outputs.',
    ],
    stack: ['Java', 'ReactJS', 'MySQL', 'Docker'],
    visualType: 'codegen',
  },
  {
    id: 'car-parts-locator',
    title: 'Car Parts Locator System',
    year: '2019 – 2021',
    organization: 'Toyota Rwanda · Kigali',
    category: 'enterprise',
    categoryLabel: 'Enterprise Platforms',
    summary:
      'Partner-facing automotive parts search and inventory categorization system enabling sales partners to identify and locate OEM parts rapidly.',
    impact: 'Streamlined partner search workflows and faster inventory part identification',
    architectureNotes: [
      'Built Spring Boot search APIs paired with ReactJS and NextJS frontends for responsive part lookup.',
      'Structured category hierarchies and SKU indexing in MySQL for accurate availability matching.',
    ],
    stack: ['Java', 'Spring Boot', 'ReactJS', 'NextJS', 'MySQL'],
    visualType: 'parts',
  },
  {
    id: 'customer-notification',
    title: 'Customer Notification & Clocking System',
    year: '2016 – 2019',
    organization: 'Progress MIH · Kigali',
    category: 'enterprise',
    categoryLabel: 'Enterprise Platforms',
    summary:
      'Real-time customer queue display linked to a service duration clocking engine to monitor wait times and improve customer throughput.',
    impact: 'Real-time visibility into incoming vs. served customers and wait-time SLA tracking',
    architectureNotes: [
      'Java service linking ticket issuance, counter clocking timestamps, and live lobby display notifications.',
    ],
    stack: ['Java', 'Real-Time Updates'],
    visualType: 'queue',
  },
  {
    id: 'ussd-veterinary',
    title: 'USSD Livestock & Veterinary Alert System',
    year: '2016 – 2019',
    organization: 'Progress MIH · Kigali',
    category: 'fintech',
    categoryLabel: 'Fintech & USSD',
    summary:
      'Citizen-accessible USSD reporting and livestock health tracking platform alerting veterinarians to emergency cow health incidents and tracking herd status.',
    impact: 'Timely emergency veterinary dispatch and structured tracking of sick, deceased, and newborn livestock',
    architectureNotes: [
      'USSD mobile intake flow allowing rural citizens to report livestock emergencies without smartphones.',
      'Automated veterinary alerting and categorized herd reporting in Java and MySQL.',
    ],
    stack: ['Java', 'MySQL', 'USSD'],
    visualType: 'vet',
    ussdFlow: [
      {
        step: 1,
        screen: 'VETERINARY ALERT\n1. Report Sick Cow\n2. Report Newborn Calf\n3. Emergency Dispatch\n0. Exit',
        options: ['1', '2', '3'],
      },
      {
        step: 2,
        screen: 'Select Sector Location:\n1. Gasabo\n2. Kicukiro\n3. Nyarugenge',
        options: ['1', '2', '3'],
      },
      {
        step: 3,
        screen: 'Alert Logged (#VET-412).\nNearest veterinarian notified.\nResponse team dispatched.',
      },
    ],
  },
  {
    id: 'budget-tracking',
    title: 'Budget Consumption Tracking System',
    year: '2016 – 2019',
    organization: 'Progress MIH · Kigali',
    category: 'enterprise',
    categoryLabel: 'Enterprise Platforms',
    summary:
      'Centralized project reporting tool monitoring budget consumption per project, tracking progress by location, and auditing materials utilized.',
    impact: 'Improved financial transparency and material accountability across regional projects',
    architectureNotes: [
      'Location-aware material ledger and project expenditure variance reporting built with PHP, jQuery, and MySQL.',
    ],
    stack: ['PHP', 'jQuery', 'MySQL'],
    visualType: 'budget',
  },
];

export interface SkillGroup {
  title: string;
  description: string;
  items: { name: string; focus: string }[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Backend & Distributed Architecture',
    description: 'Core server-side engineering, API standards, and high-throughput transactional services.',
    items: [
      { name: 'Java (10+ Years)', focus: 'Core language & JVM optimization' },
      { name: 'Spring Boot & Spring Cloud', focus: 'Microservices & REST APIs' },
      { name: 'API Integration & Middleware', focus: 'Bank, MoMo & USSD gateways' },
      { name: 'PHP', focus: 'Legacy enterprise reporting systems' },
    ],
  },
  {
    title: 'Infrastructure, DevOps & Data',
    description: 'Containerized deployments, query tuning, and mission-critical production monitoring.',
    items: [
      { name: 'SQL & MySQL', focus: 'Indexed queries & schema optimization' },
      { name: 'Docker & Kubernetes', focus: 'Container orchestration & portability' },
      { name: 'Linux Proficiency', focus: 'Server administration & troubleshooting' },
      { name: 'Git', focus: 'Version control & team workflows' },
    ],
  },
  {
    title: 'Frontend & Full-Stack Delivery',
    description: 'Responsive operational dashboards and customer-facing web portals.',
    items: [
      { name: 'ReactJS', focus: 'Operational & reporting interfaces' },
      { name: 'NextJS', focus: 'Searchable partner & catalog web apps' },
      { name: 'jQuery', focus: 'Interactive enterprise reporting forms' },
    ],
  },
];

export const EDUCATION = [
  {
    school: 'Saint Joseph Integrated Technical College',
    award: 'Bachelor in IT',
    period: 'Ongoing (Completing in January)',
  },
  {
    school: 'IPRC Kigali',
    award: 'Advanced Diploma in Computer Engineering',
    period: '2012 – 2016',
  },
  {
    school: 'High School Diploma',
    award: 'A Level Diploma in IT and Management',
    period: '2007 – 2010',
  },
];

export const LANGUAGES = [
  { name: 'Kinyarwanda', level: 'Native', ratio: 100 },
  { name: 'English', level: 'Fluent', ratio: 95 },
  { name: 'French', level: 'Medium', ratio: 62 },
  { name: 'German', level: 'Beginner', ratio: 28 },
];

export const REFERENCES = [
  {
    name: 'Aubain Consolateur',
    organization: 'Bank of Kigali',
    phone: '+250 785 346 72',
  },
  {
    name: 'Serge Paluku',
    organization: 'Toyota Rwanda Ltd',
    phone: '+250 787 283 185',
  },
  {
    name: 'Theophile Murasanyi',
    organization: 'Magerwa Ltd',
    phone: '+250 788 651 220',
  },
];
