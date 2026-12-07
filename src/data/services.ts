import {
  BrainCircuit,
  Cctv,
  Code2,
  Globe,
  type LucideIcon,
  MessagesSquare,
  ShieldCheck,
  ShoppingCart,
  Smartphone,
  Users,
} from 'lucide-react'
import type { ServiceOption } from '@shared/contact-schema'

export interface Service {
  slug: string
  title: string
  /** Short label used in navigation and footers */
  navLabel: string
  icon: LucideIcon
  /** Maps the page to the contact form's service option */
  formOption: ServiceOption
  featured?: boolean
  cardSummary: string
  /** Headline features shown on cards / services overview */
  features: string[]
}

export const services: Service[] = [
  /* ------------------------------------------------------------------ */
  {
    slug: 'ai-solutions',
    title: 'AI Applications & AI Solutions',
    navLabel: 'AI Solutions',
    icon: BrainCircuit,
    formOption: 'AI Applications & AI Solutions',
    featured: true,
    cardSummary:
      'Generative AI, RAG, AI agents and machine learning built into practical applications that automate work and sharpen decisions.',
    features: [
      'Custom AI Application Development',
      'Generative AI Solutions',
      'AI Chatbots and Virtual Assistants',
      'Retrieval-Augmented Generation (RAG)',
      'AI Agent Development',
      'Multi-Agent Systems',
      'Intelligent Document Processing',
      'AI Workflow Automation',
      'Machine Learning Solutions',
      'Predictive Analytics',
      'AI-Powered Business Applications',
      'Enterprise AI Integration',
    ],
  },
  /* ------------------------------------------------------------------ */
  {
    slug: 'whatsapp-automation',
    title: 'WhatsApp AI Automation',
    navLabel: 'WhatsApp AI Automation',
    icon: MessagesSquare,
    formOption: 'WhatsApp AI Automation',
    featured: true,
    cardSummary:
      'AI-powered WhatsApp chatbots that answer customers, capture leads, book appointments and sync every conversation with your CRM.',
    features: [
      'WhatsApp Business Automation',
      'AI-Powered Chatbots',
      'Automated Customer Support',
      'Lead Generation Automation',
      'Appointment Booking',
      'Automated Notifications',
      'AI-Powered Conversational Assistants',
      'CRM and WhatsApp Integration',
      'Business Workflow Automation',
    ],
  },
  /* ------------------------------------------------------------------ */
  {
    slug: 'mobile-app-development',
    title: 'Mobile Application Development',
    navLabel: 'Mobile App Development',
    icon: Smartphone,
    formOption: 'Mobile Application Development',
    cardSummary:
      'Android, iOS and cross-platform apps with polished UI/UX, secure APIs and long-term maintenance.',
    features: [
      'Android App Development',
      'iOS App Development',
      'Cross-platform Applications',
      'UI/UX Design',
      'API Integration',
      'App Maintenance and Support',
      'App Performance Optimization',
    ],
  },
  /* ------------------------------------------------------------------ */
  {
    slug: 'web-development',
    title: 'Web Application Development',
    navLabel: 'Web App Development',
    icon: Globe,
    formOption: 'Web Application Development',
    cardSummary:
      'Business websites, SaaS platforms and enterprise web applications engineered for speed, security and scale.',
    features: [
      'Custom Web Application Development',
      'Business Websites',
      'Enterprise Web Applications',
      'SaaS Application Development',
      'Full-Stack Development',
      'API Development and Integration',
      'Progressive Web Applications',
    ],
  },
  /* ------------------------------------------------------------------ */
  {
    slug: 'crm-development',
    title: 'CRM Development',
    navLabel: 'CRM Development',
    icon: Users,
    formOption: 'CRM Development',
    cardSummary:
      'Custom CRM software for leads, sales pipelines, customers and teams, with automation and analytics built around how you sell.',
    features: [
      'Custom CRM Software',
      'Customer Management',
      'Lead Management',
      'Sales Pipeline Management',
      'Employee Management',
      'Workflow Automation',
      'Analytics and Reporting',
    ],
  },
  /* ------------------------------------------------------------------ */
  {
    slug: 'ecommerce-development',
    title: 'E-Commerce Application Development',
    navLabel: 'E-Commerce Development',
    icon: ShoppingCart,
    formOption: 'E-Commerce Development',
    cardSummary:
      'Custom online stores and shopping apps with secure payments, inventory, order management and admin dashboards.',
    features: [
      'Custom E-Commerce Websites',
      'Online Shopping Applications',
      'Payment Gateway Integration',
      'Inventory Management',
      'Order Management',
      'Admin Dashboards',
      'Customer Management',
    ],
  },
  /* ------------------------------------------------------------------ */
  {
    slug: 'custom-software-development',
    title: 'Custom Software Development',
    navLabel: 'Custom Software',
    icon: Code2,
    formOption: 'Custom Software Development',
    cardSummary:
      'Business software, workflow systems, dashboards and integrations designed around your exact operations.',
    features: [
      'Business Software',
      'Enterprise Applications',
      'Workflow Management Systems',
      'Custom Dashboards',
      'Database Applications',
      'Third-Party Integrations',
    ],
  },
  /* ------------------------------------------------------------------ */
  {
    slug: 'cybersecurity',
    title: 'Cybersecurity Solutions',
    navLabel: 'Cybersecurity',
    icon: ShieldCheck,
    formOption: 'Cybersecurity Solutions',
    cardSummary:
      'Authorised security assessments, application and network security, data protection and secure development practices.',
    features: [
      'Security Assessment',
      'Vulnerability Assessment',
      'Application Security',
      'Network Security',
      'Data Protection',
      'Security Monitoring',
      'Secure Software Development',
    ],
  },
  /* ------------------------------------------------------------------ */
  {
    slug: 'surveillance-solutions',
    title: 'Surveillance Solutions',
    navLabel: 'Surveillance Solutions',
    icon: Cctv,
    formOption: 'Surveillance Solutions',
    cardSummary:
      'CCTV and IP camera systems with remote monitoring, smart analytics and integration with your security operations.',
    features: [
      'CCTV Surveillance Solutions',
      'IP Camera Systems',
      'Remote Monitoring',
      'Video Surveillance Integration',
      'Smart Surveillance Solutions',
      'Security Monitoring Systems',
    ],
  },
]

export const getService = (slug: string) => services.find((s) => s.slug === slug)
