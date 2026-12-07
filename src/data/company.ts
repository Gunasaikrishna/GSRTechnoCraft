import {
  BadgeCheck,
  Blocks,
  BrainCircuit,
  Briefcase,
  Building2,
  ClipboardList,
  Code2,
  Factory,
  GraduationCap,
  HeartPulse,
  Landmark,
  Layers,
  LifeBuoy,
  Lightbulb,
  type LucideIcon,
  PenTool,
  Rocket,
  Search,
  ShieldCheck,
  ShoppingBag,
  TestTubeDiagonal,
  TrendingUp,
  Truck,
  UploadCloud,
  UserRoundCheck,
  Wrench,
} from 'lucide-react'

export interface IconItem {
  icon: LucideIcon
  title: string
  text: string
}

export const differentiators: IconItem[] = [
  { icon: Wrench, title: 'Customized Solutions', text: 'Every solution is designed around your goals, users and workflows, never a one-size-fits-all template.' },
  { icon: Lightbulb, title: 'Innovation-Driven Development', text: 'We apply modern frameworks and emerging technology where it creates real business value.' },
  { icon: BrainCircuit, title: 'AI-First Approach', text: 'We look for opportunities to automate and add intelligence at every stage of a project.' },
  { icon: TrendingUp, title: 'Scalable Technology', text: 'Cloud-ready architectures that grow smoothly with your users, data and ambitions.' },
  { icon: UserRoundCheck, title: 'Client-Centric Approach', text: 'Transparent communication, regular demos and decisions made together with you.' },
  { icon: Layers, title: 'End-to-End Development', text: 'Strategy, design, development, deployment and support delivered by one accountable team.' },
  { icon: LifeBuoy, title: 'Ongoing Technical Support', text: 'We stay with you after launch with maintenance, monitoring and continuous improvement.' },
  { icon: ShieldCheck, title: 'Focus on Quality & Security', text: 'Code reviews, testing and secure-by-default practices are part of every delivery.' },
]

export interface Industry extends IconItem {
  slug: string
  solutions: string[]
}

export const industries: Industry[] = [
  {
    slug: 'healthcare',
    icon: HeartPulse,
    title: 'Healthcare',
    text: 'Digital tools that help clinics, hospitals and wellness providers improve patient experience and operational efficiency.',
    solutions: ['Appointment booking and reminders via WhatsApp', 'Patient management and records portals', 'AI assistants for front-desk FAQs'],
  },
  {
    slug: 'education',
    icon: GraduationCap,
    title: 'Education',
    text: 'Platforms for schools, colleges, coaching centres and ed-tech ventures to teach, engage and administer at scale.',
    solutions: ['Learning management and student portals', 'Admissions CRM and enquiry automation', 'AI tutors and content generation tools'],
  },
  {
    slug: 'retail-ecommerce',
    icon: ShoppingBag,
    title: 'Retail & E-Commerce',
    text: 'Online stores, shopping apps and customer engagement tools that grow sales across channels.',
    solutions: ['Custom online stores and shopping apps', 'Inventory and order management', 'WhatsApp order updates and support'],
  },
  {
    slug: 'financial-services',
    icon: Landmark,
    title: 'Financial Services',
    text: 'Secure applications for advisory firms, lenders and fintech teams where accuracy and data protection are essential.',
    solutions: ['Customer onboarding and document processing', 'Lead and loan pipeline CRMs', 'Security assessments for applications'],
  },
  {
    slug: 'real-estate',
    icon: Building2,
    title: 'Real Estate',
    text: 'Tools that help developers, brokers and property managers capture leads and manage listings and tenants.',
    solutions: ['Property listing websites and apps', 'Lead capture with WhatsApp follow-ups', 'Site visit scheduling and broker CRMs'],
  },
  {
    slug: 'manufacturing',
    icon: Factory,
    title: 'Manufacturing',
    text: 'Software and analytics that bring visibility to production, quality and supply chains.',
    solutions: ['Production and workflow tracking systems', 'Predictive maintenance analytics', 'Surveillance and plant monitoring'],
  },
  {
    slug: 'logistics',
    icon: Truck,
    title: 'Logistics',
    text: 'Applications that keep shipments, fleets and warehouses coordinated and customers informed.',
    solutions: ['Shipment tracking portals and apps', 'Automated delivery notifications', 'Route, fleet and warehouse dashboards'],
  },
  {
    slug: 'startups-smes',
    icon: Rocket,
    title: 'Startups & SMEs',
    text: 'A technology partner that helps founders and growing businesses launch quickly and scale confidently.',
    solutions: ['MVP and SaaS product development', 'Business websites and automation', 'Affordable AI adoption roadmaps'],
  },
  {
    slug: 'professional-services',
    icon: Briefcase,
    title: 'Professional Services',
    text: 'Solutions for consultancies, legal, accounting and agency teams to manage clients and knowledge efficiently.',
    solutions: ['Client portals and practice management', 'AI document review and summarisation', 'Proposal and workflow automation'],
  },
]

export interface ProcessStep extends IconItem {
  deliverables: string[]
}

export const processSteps: ProcessStep[] = [
  {
    icon: ClipboardList,
    title: 'Understand Requirements',
    text: 'We listen first: your goals, users, constraints and what success looks like for the project.',
    deliverables: ['Discovery call and workshop', 'Documented requirements', 'Initial scope and priorities'],
  },
  {
    icon: Search,
    title: 'Research & Planning',
    text: 'We evaluate options, choose the right technology and plan a realistic roadmap with clear milestones.',
    deliverables: ['Solution architecture', 'Technology recommendation', 'Timeline and estimate'],
  },
  {
    icon: PenTool,
    title: 'UI/UX Design',
    text: 'User journeys, wireframes and visual designs that are reviewed with you before any code is written.',
    deliverables: ['User flows and wireframes', 'High-fidelity designs', 'Clickable prototype'],
  },
  {
    icon: Code2,
    title: 'Development',
    text: 'Agile sprints with regular demos, clean and documented code, and continuous integration.',
    deliverables: ['Sprint demos', 'Staging environment', 'Version-controlled source code'],
  },
  {
    icon: TestTubeDiagonal,
    title: 'Testing & Quality Assurance',
    text: 'Functional, performance, security and device testing so issues are found before your users find them.',
    deliverables: ['Test plans and reports', 'Bug fixes and regression checks', 'User acceptance testing'],
  },
  {
    icon: UploadCloud,
    title: 'Deployment',
    text: 'Secure production deployment with monitoring, backups and a smooth launch plan.',
    deliverables: ['Production release', 'Domain, SSL and hosting setup', 'Launch checklist'],
  },
  {
    icon: Blocks,
    title: 'Maintenance & Support',
    text: 'Ongoing updates, monitoring and enhancements to keep your product secure, fast and evolving.',
    deliverables: ['Monitoring and updates', 'Support on agreed terms', 'Improvement roadmap'],
  },
]

/**
 * Technology capabilities.
 * NOTE: confirm this list with the GSR Technocraft team before publishing
 * and remove anything the company does not actively offer.
 */
export const technologyGroups: { title: string; items: string[] }[] = [
  { title: 'Frontend', items: ['React', 'Next.js', 'JavaScript', 'TypeScript'] },
  { title: 'Backend', items: ['Node.js', 'Python', 'FastAPI', 'Java'] },
  { title: 'Mobile', items: ['React Native', 'Flutter', 'Android', 'iOS'] },
  { title: 'AI & Machine Learning', items: ['Python', 'OpenAI APIs', 'LangChain', 'LangGraph', 'Machine Learning', 'Generative AI'] },
  { title: 'Database', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis'] },
  { title: 'Cloud & DevOps', items: ['AWS', 'Docker', 'CI/CD', 'Cloud Deployment'] },
]

export const values: IconItem[] = [
  { icon: BadgeCheck, title: 'Integrity', text: 'Honest advice, realistic estimates and transparent communication, even when the answer is “you don’t need this”.' },
  { icon: Lightbulb, title: 'Innovation', text: 'Curiosity about new technology, balanced with the discipline to use it only where it helps.' },
  { icon: ShieldCheck, title: 'Quality', text: 'Reliable, secure and well-tested software that we are proud to put our name on.' },
  { icon: UserRoundCheck, title: 'Partnership', text: 'We treat your goals as our own and build long-term relationships, not one-off transactions.' },
]
