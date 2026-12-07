import amazonAwsImg from '../assets/Amazon AWS.jpg'
import carWashImg from '../assets/car-wash.png'
import middleclassImg from '../assets/middleclass-menswear.png'
import naanMudhalvanImg from '../assets/naan mudhalvan.png'
import networkSecurityImg from '../assets/network security.png'
import saiYogiImg from '../assets/sai yogi.png'
import sastikaMobilesImg from '../assets/sastika mobiles.png'
import specsBillingImg from '../assets/specs-billing.png'
import uiUxDesignImg from '../assets/UI & UX Design.png'

export type SkillId =
  | 'react'
  | 'typescript'
  | 'javascript'
  | 'tailwind'
  | 'node'
  | 'uiux'
  | 'hubspot'
  | 'workato'
  | 'git'
  | 'sql'
  | 'rest'
  | 'java'

export interface SkillItem {
  id: SkillId
  name: string
  category: 'Frontend' | 'Backend' | 'Design & Integration'
  level: string
  description: string
}

export interface ProjectItem {
  id: string
  title: string
  category: string
  summary: string
  techStack: string[]
  image?: string
  liveUrl?: string
  githubUrl?: string
  accentFrom: string
  accentTo: string
  iconType: 'textile' | 'crackers' | 'carwash' | 'dms' | 'ai'
  featured?: boolean
}

export interface ExperienceItem {
  id: string
  role: string
  company: string
  period: string
  location: string
  badge?: string
  summary: string
  highlights: string[]
}

export const profileInfo = {
  firstName: 'Hari Hara Sudhan',
  lastName: 'R',
  fullName: 'Hari Hara Sudhan R',
  role: 'Software Developer',
  availability: 'Available for Opportunities',
  email: 'hariharasudhanr735@gmail.com',
  phone: '+91 9360610120',
  phoneRaw: '9360610120',
  location: 'Sivakasi, Virudhunagar District, Tamil Nadu',
  aboutBio:
    "I'm Hari Hara Sudhan R, a dedicated developer skilled in React, TypeScript, JavaScript, Tailwind CSS, Node.js & Express, UI & UX Design, HubSpot, Workato, SQL, REST APIs, and Java. I love building innovative solutions and constantly learning new skills to grow in my career.",
  socials: [
    { name: 'GitHub', url: 'https://github.com/Hariharasudhan2003', key: 'github' as const },
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/hariharasudhan-r-b82720252',
      key: 'linkedin' as const,
    },
    {
      name: 'Instagram',
      url: 'https://www.instagram.com/hari_77_s_hhs?knvt=MXJ1bmRyYmpybXZ6Yw==',
      key: 'instagram' as const,
    },
    { name: 'WhatsApp', url: 'https://wa.me/919360610120', key: 'whatsapp' as const },
  ],
}

export const skillsData: SkillItem[] = [
  {
    id: 'react',
    name: 'React',
    category: 'Frontend',
    level: 'Advanced',
    description: 'Component-driven UI, hooks, state management, and responsive SPA architecture.',
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'Frontend',
    level: 'Advanced',
    description: 'Type-safe frontend & backend development with strict interfaces and generics.',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'Frontend',
    level: 'Advanced',
    description: 'Modern ES6+ syntax, async workflows, DOM APIs, and full-stack scripting.',
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    category: 'Frontend',
    level: 'Advanced',
    description: 'Utility-first responsive layouts, glassmorphic themes, and modern design systems.',
  },
  {
    id: 'node',
    name: 'Node.js & Express',
    category: 'Backend',
    level: 'Intermediate',
    description: 'Scalable TypeScript API servers, middleware, routing, and environment configuration.',
  },
  {
    id: 'uiux',
    name: 'UI & UX Design',
    category: 'Design & Integration',
    level: 'Advanced',
    description: 'Clean visual hierarchy, interactive prototypes, accessibility, and user-centric flows.',
  },
  {
    id: 'hubspot',
    name: 'HubSpot',
    category: 'Design & Integration',
    level: 'Intermediate',
    description: 'CRM workflows, custom API integrations, webhooks, and marketing automation.',
  },
  {
    id: 'workato',
    name: 'Workato',
    category: 'Design & Integration',
    level: 'Intermediate',
    description: 'Enterprise iPaaS recipes, automated data sync, and multi-app orchestration.',
  },
  {
    id: 'git',
    name: 'Git & GitHub',
    category: 'Design & Integration',
    level: 'Advanced',
    description: 'Version control, branching strategies, pull requests, and collaborative workflows.',
  },
  {
    id: 'sql',
    name: 'SQL',
    category: 'Backend',
    level: 'Advanced',
    description: 'Relational schema design, complex joins, indexing, and query optimization.',
  },
  {
    id: 'rest',
    name: 'REST API',
    category: 'Backend',
    level: 'Advanced',
    description: 'Designing, documenting, and integrating secure JSON-based web APIs.',
  },
  {
    id: 'java',
    name: 'Java',
    category: 'Backend',
    level: 'Intermediate',
    description: 'Object-oriented architecture, collections, problem solving, and backend fundamentals.',
  },
]

export const projectsData: ProjectItem[] = [
  {
    id: 'middleclass-menswear',
    title: 'Middleclass Menswear',
    category: 'Textile Ecommerce',
    summary:
      'A full-featured menswear & textile e-commerce storefront with product catalogs, category filtering, shopping cart, and order management.',
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'REST API'],
    image: middleclassImg,
    liveUrl: 'https://middleclassmenswear.com/', // Paste live project URL here
    githubUrl: '', // Paste GitHub repo URL here
    accentFrom: '#1e3a8a',
    accentTo: '#0284c7',
    iconType: 'textile',
    featured: true,
  },
  {
    id: 'sai-yogi-crackers',
    title: 'Sai Yogi Crackers',
    category: 'Shop App',
    summary:
      'Interactive seasonal shop application featuring quick-order pricing tables, festival combos, and instant invoice estimates.',
    techStack: ['React', 'JavaScript', 'Node.js & Express', 'SQL'],
    image: saiYogiImg,
    liveUrl: 'https://saiyogi-crackers.gemshine.tech/', // Paste live project URL here
    githubUrl: '', // Paste GitHub repo URL here
    accentFrom: '#312e81',
    accentTo: '#0ea5e9',
    iconType: 'crackers',
    featured: true,
  },
  {
    id: 'car-wash',
    title: 'Car Wash',
    category: 'Service Website',
    summary:
      'Service booking platform allowing vehicle owners to schedule detailing packages, track slot availability, and manage bookings.',
    techStack: ['React', 'Tailwind CSS', 'UI & UX Design', 'REST API'],
    image: carWashImg,
    liveUrl: 'https://srcars.gemshine.tech/', // Paste live project URL here
    githubUrl: '', // Paste GitHub repo URL here
    accentFrom: '#0c4a6e',
    accentTo: '#22d3ee',
    iconType: 'carwash',
    featured: true,
  },
  {
    id: 'sastika-mobiles',
    title: 'Sastika Mobile Shop',
    category: 'Mobile Store Website',
    summary:
      'Modern smartphone & accessories storefront with brand filters, specifications comparison, and customer inquiry workflows.',
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'REST API'],
    image: sastikaMobilesImg,
    liveUrl: 'https://sastika-mobiles.gemshine.tech/', // Paste live project URL here
    githubUrl: '', // Paste GitHub repo URL here
    accentFrom: '#0f172a',
    accentTo: '#0369a1',
    iconType: 'dms',
    featured: true,
  },
  {
    id: 'specs-billing',
    title: 'Specs Billing',
    category: 'Billing System',
    summary:
      'Optical store billing and inventory management application with prescription tracking, itemized GST invoicing, and order history.',
    techStack: ['React', 'TypeScript', 'Node.js & Express', 'SQL'],
    image: specsBillingImg,
    liveUrl: 'https://specs-stock.gemshine.tech/login', // Paste live project URL here
    githubUrl: '', // Paste GitHub repo URL here
    accentFrom: '#0c4a6e',
    accentTo: '#0284c7',
    iconType: 'dms',
  },
  {
    id: 'phishing-ai',
    title: 'Data Management System- Eicher service',
    category: 'Billing System',
    summary:
      'The system helps manage service records, spare parts inventory, customer details, billing, and vehicle sales efficiently. Focused on simplifying business operations, improving data accuracy, and providing an organized management workflow.',
    techStack: ['JavaScript', 'REST API', 'SQL', 'React'],
    liveUrl: '', // Paste live project URL here
    githubUrl: '', // Paste GitHub repo URL here
    accentFrom: '#172554',
    accentTo: '#06b6d4',
    iconType: 'ai',
  },
]

export const experienceData: ExperienceItem[] = [
  {
    id: 'gemshine-infotech',
    role: 'Software Developer',
    company: 'GemShine Infotech',
    period: '2025 – Present',
    location: 'India',
    summary: 'Worked on web applications, automation solutions and HubSpot integrations.',
    highlights: [
      'Built responsive full-stack web applications using React, TypeScript, Tailwind CSS, and Node.js & Express.',
      'Engineered automated CRM synchronization and lead workflows with HubSpot and Workato.',
      'Designed clean REST APIs and optimized SQL queries for production business applications.',
    ],
  },
  {
    id: 'gemshine-training',
    role: 'Professional Training',
    company: 'GemShine Infotech',
    period: '3 Months',
    location: 'India',
    summary:
      'Completed intensive 3-month professional software training across frontend, backend, REST APIs, and CRM automation.',
    highlights: [
      'Trained hands-on in React.js, TypeScript, JavaScript, Tailwind CSS, and Node.js & Express.',
      'Built practical modules integrating SQL databases, HubSpot CRM, and automated workflows.',
    ],
  },
  {
    id: 'elysium-intern',
    role: 'Junior Software Developer Intern',
    company: 'Elysium',
    period: 'Paid Internship',
    badge: 'With Payment',
    location: 'Tamil Nadu, India',
    summary:
      'Worked as a paid Junior Software Developer Intern building real-world web modules, UI workflows, and database integrations.',
    highlights: [
      'Developed responsive UI components and interactive web pages using modern JavaScript and CSS.',
      'Collaborated on backend logic, SQL queries, and clean Git & GitHub version control workflows.',
    ],
  },
]

export const achievementsData: string[] = [
  'Junior Software Developer – 2 Months Training (Naan Mudhalvan Vetri Nichayam)',
  'UI & UX Design using Figma tool',
  'Hands-on Experience in HubSpot & Workato',
]

export interface CertificateItem {
  id: string
  title: string
  issuer: string
  category: 'Development' | 'Cloud & Security' | 'Automation & CRM'
  date: string
  credentialId: string
  summary: string
  skills: string[]
  image?: string
}

export const certificatesData: CertificateItem[] = [
  {
    id: 'amazon-aws',
    title: 'Amazon AWS',
    issuer: 'Amazon Web Services (AWS)',
    category: 'Cloud & Security',
    date: '2025',
    credentialId: 'AWS-CERT-2025',
    summary:
      'Completed AWS cloud certification covering core cloud architecture, EC2 compute, S3 storage, IAM security best practices, and scalable deployment concepts.',
    skills: ['AWS Cloud', 'IAM & Security', 'Cloud Architecture', 'Deployment'],
    image: amazonAwsImg,
  },
  {
    id: 'naan-mudhalvan-jsd',
    title: 'Junior Software Developer (2 Months Training)',
    issuer: 'Naan Mudhalvan – Vetri Nichayam',
    category: 'Development',
    date: '2025',
    credentialId: 'NM-VN-JSD-2025',
    summary:
      'Completed intensive 2-month industry-readiness program covering full-stack web development, SQL database design, Java fundamentals, and Git & GitHub team workflows.',
    skills: ['React.js', 'JavaScript', 'SQL', 'Node.js', 'Git & GitHub'],
    image: naanMudhalvanImg,
  },
  {
    id: 'network-security',
    title: 'Network Security',
    issuer: 'Cnetworq',
    category: 'Cloud & Security',
    date: 'Nov 2022',
    credentialId: 'CN-NETSEC-2022',
    summary:
      'Completed Network Security training covering TCP/IP fundamentals, firewall configurations, vulnerability assessment, threat mitigation, and secure network protocols.',
    skills: ['Network Security', 'Firewalls & Protocols', 'Threat Mitigation', 'TCP/IP'],
    image: networkSecurityImg,
  },
  {
    id: 'frontend-uiux-track',
    title: 'UI & UX Design',
    issuer: 'Design & Prototyping Certification',
    category: 'Development',
    date: '2024',
    credentialId: 'UIUX-FIGMA-2024',
    summary:
      'Successfully completed a UI/UX Design program using Figma, focusing on clean, modern, and user-friendly interfaces, wireframing, interactive prototyping, and color systems.',
    skills: ['Figma', 'Wireframing', 'Prototype', 'UI & UX Design'],
    image: uiUxDesignImg,
  },
  {
    id: 'hubspot-workato-integration',
    title: 'CRM & Workflow Automation (HubSpot & Workato)',
    issuer: 'GemShine Infotech Practical Certification',
    category: 'Automation & CRM',
    date: '2025',
    credentialId: 'GS-HW-2025',
    summary:
      'Hands-on implementation of automated HubSpot CRM pipelines, REST API webhooks, and multi-app Workato integration recipes for enterprise operations.',
    skills: ['HubSpot', 'Workato', 'Workflow', 'REST API'],
  },
]
