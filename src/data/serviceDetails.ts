/**
 * Long-form content for each service detail page.
 * Kept separate from services.ts so the navigation/menus don't ship this text in the main bundle.
 */
export interface TextItem {
  title: string
  text: string
}

export interface ServiceDetailContent {
  seo: { title: string; description: string; serviceType: string }
  hero: { eyebrow: string; title: string; description: string }
  intro: string[]
  problems: TextItem[]
  offerings: TextItem[]
  benefits: TextItem[]
  technologies: string[]
  process: TextItem[]
  faqs: { q: string; a: string }[]
  whatsappMessage: string
}

export const serviceDetails: Record<string, ServiceDetailContent> = {
  'ai-solutions': {
    seo: {
      title: 'AI Development Company – Generative AI, RAG & AI Agents',
      description:
        'Custom AI application development by GSR Technocraft: generative AI solutions, RAG systems, AI agents, multi-agent systems, intelligent document processing and machine learning.',
      serviceType: 'Artificial Intelligence Development',
    },
    hero: {
      eyebrow: 'AI Applications & AI Solutions',
      title: 'Practical AI that works inside your business, not just in a demo.',
      description:
        'We design and build generative AI applications, retrieval-augmented assistants, autonomous AI agents and machine learning models that connect to your data and systems, so teams spend less time on repetitive work and more time on decisions that matter.',
    },
    intro: [
      'Most organisations already sit on the raw material for AI: documents, emails, tickets, product data and years of operational records. The challenge is turning that material into tools people trust and actually use every day. GSR Technocraft focuses on that last mile: well-scoped AI features with clear guardrails, measurable outcomes and a path to production.',
      'We work across the modern AI stack, from large language models and vector search to classical machine learning, and choose the simplest approach that solves the problem. Where a rules engine or a well-designed form is the better answer, we will tell you.',
    ],
    problems: [
      { title: 'Knowledge is trapped in documents', text: 'Policies, manuals and contracts are hard to search, so staff answer the same questions repeatedly or make decisions on outdated information.' },
      { title: 'Manual, repetitive processing', text: 'Teams copy data between invoices, forms and systems by hand, which is slow, costly and error-prone.' },
      { title: 'AI pilots that never reach production', text: 'Prototypes impress in a meeting but lack data security, evaluation, monitoring and integration with real systems.' },
      { title: 'Decisions made on gut feeling', text: 'Historical data exists, but nobody has the time or tooling to turn it into forecasts and early warnings.' },
    ],
    offerings: [
      { title: 'Custom AI Application Development', text: 'End-to-end AI products with a usable interface, secure backend, access control and analytics.' },
      { title: 'Generative AI Solutions', text: 'Content drafting, summarisation, classification and extraction powered by large language models, tuned with careful prompting and evaluation.' },
      { title: 'AI Chatbots & Virtual Assistants', text: 'Assistants for customers or employees that answer from approved knowledge and hand over to humans when needed.' },
      { title: 'Retrieval-Augmented Generation (RAG)', text: 'Assistants grounded in your own documents and databases, with source citations so answers can be verified.' },
      { title: 'AI Agent Development', text: 'Agents that plan and take actions through tools and APIs, such as looking up records, creating tickets or drafting replies, within defined permissions.' },
      { title: 'Multi-Agent Systems', text: 'Coordinated specialist agents for complex workflows such as research, review and approval chains, orchestrated with frameworks like LangGraph.' },
      { title: 'Intelligent Document Processing', text: 'Extract structured data from invoices, forms, IDs and contracts, with validation rules and human review for low-confidence results.' },
      { title: 'AI Workflow Automation', text: 'Insert AI steps into existing business processes: triage, routing, enrichment and drafting, connected to your CRM and tools.' },
      { title: 'Machine Learning Solutions', text: 'Classification, recommendation and anomaly-detection models trained on your data and deployed behind reliable APIs.' },
      { title: 'Predictive Analytics', text: 'Forecasting demand, churn, risk or maintenance needs so teams can act before problems surface.' },
      { title: 'AI-Powered Business Applications', text: 'Add intelligent search, recommendations and assistants to the web and mobile apps your customers already use.' },
      { title: 'Enterprise AI Integration', text: 'Connect AI capabilities to ERPs, CRMs, data warehouses and identity systems with logging, rate limits and cost controls.' },
    ],
    benefits: [
      { title: 'Hours returned to your team', text: 'Automate reading, sorting, drafting and data entry so people focus on judgement and relationships.' },
      { title: 'Answers grounded in your data', text: 'RAG and citations keep responses tied to approved sources instead of generic internet knowledge.' },
      { title: 'Responsible by design', text: 'Access control, data minimisation, human-in-the-loop review and evaluation suites are built in from the start.' },
      { title: 'Built to scale and evolve', text: 'Model-agnostic architecture means you can switch or upgrade models as the AI landscape changes.' },
    ],
    technologies: ['Python', 'FastAPI', 'OpenAI APIs', 'LangChain', 'LangGraph', 'Vector databases', 'PostgreSQL', 'React', 'Docker', 'AWS'],
    process: [
      { title: 'Use-case discovery', text: 'Identify where AI creates measurable value, the data available and the risks to manage.' },
      { title: 'Data & feasibility check', text: 'Review data quality, privacy constraints and build a small proof-of-concept against real examples.' },
      { title: 'Evaluation-led build', text: 'Develop the application with test sets that measure accuracy, safety and cost on every iteration.' },
      { title: 'Integration & guardrails', text: 'Connect to your systems with authentication, logging, fallbacks and human review where required.' },
      { title: 'Launch & monitor', text: 'Roll out gradually, track quality and usage, and refine prompts, retrieval and models over time.' },
    ],
    faqs: [
      { q: 'Will our data be used to train public AI models?', a: 'We design solutions so your data is processed under the provider terms you approve, typically API offerings that do not use customer data for training by default. Where data must stay in-house, we can evaluate self-hosted or open-weight models.' },
      { q: 'What is RAG and why does it matter?', a: 'Retrieval-Augmented Generation lets an AI model look up relevant passages from your own documents before answering. It keeps answers current, specific to your business and verifiable through source references.' },
      { q: 'How do you measure whether an AI solution works?', a: 'We agree on success criteria up front, such as accuracy on a test set, time saved per task or resolution rate, and build an evaluation suite that is run before every release.' },
      { q: 'Can AI be added to our existing software?', a: 'Yes. Many of our AI projects are integrations: adding an assistant, smart search or automated document processing to an existing web app, CRM or internal tool through APIs.' },
      { q: 'Do we need a large dataset to get started?', a: 'Not for most generative AI use cases. Assistants and document processing can start with your existing documents and a modest set of examples. Predictive models usually need meaningful historical data, which we assess during discovery.' },
    ],
    whatsappMessage: 'Hello GSR Technocraft, I would like to discuss an AI application / AI solution for my business.',
  },
  'whatsapp-automation': {
    seo: {
      title: 'WhatsApp AI Automation & WhatsApp Chatbot Development',
      description:
        'WhatsApp AI automation by GSR Technocraft: AI chatbots on the WhatsApp Business Platform for customer support, lead generation, appointment booking, notifications and CRM integration.',
      serviceType: 'WhatsApp Business Automation',
    },
    hero: {
      eyebrow: 'WhatsApp AI Automation',
      title: 'Turn WhatsApp into your always-on sales and support channel.',
      description:
        'Your customers are already on WhatsApp. We build AI-powered assistants on the official WhatsApp Business Platform that reply instantly, qualify leads, book appointments and keep your CRM up to date, around the clock and in a conversational style your customers prefer.',
    },
    intro: [
      'For many businesses, WhatsApp is where enquiries, orders and support requests arrive first, and where they are most often missed. Manual replies do not scale, and simple keyword bots frustrate customers. GSR Technocraft builds conversational assistants that understand natural language, follow your business rules and escalate to a human whenever the conversation needs one.',
      'We integrate through the official WhatsApp Business Platform (Cloud API) and approved providers, follow WhatsApp messaging and opt-in policies, and connect conversations to the systems your team already uses, so every chat becomes structured, trackable data.',
    ],
    problems: [
      { title: 'Missed and delayed replies', text: 'Enquiries arriving after hours or during busy periods go unanswered, and prospects move on to competitors.' },
      { title: 'Repetitive questions overload staff', text: 'Pricing, timings, order status and location questions consume hours of manual typing every day.' },
      { title: 'Leads lost inside chat threads', text: 'Contact details and requirements stay buried in phones instead of reaching the sales pipeline.' },
      { title: 'No visibility or follow-up', text: 'Managers cannot see response times, conversation outcomes or which campaigns generate business.' },
    ],
    offerings: [
      { title: 'WhatsApp Business Automation', text: 'Set up and automate the official WhatsApp Business Platform with approved message templates and opt-in flows.' },
      { title: 'AI-Powered Chatbots', text: 'Chatbots that understand free-form questions, not just menu numbers, and respond in your brand tone.' },
      { title: 'Automated Customer Support', text: 'Instant answers to frequent questions, order and ticket status lookups, and smooth hand-off to live agents.' },
      { title: 'Lead Generation Automation', text: 'Qualify enquiries with smart questions, capture details and route hot leads to the right salesperson.' },
      { title: 'Appointment Booking', text: 'Let customers check availability, book, reschedule and receive confirmations without a phone call.' },
      { title: 'Automated Notifications', text: 'Order updates, payment reminders, delivery alerts and renewal notices sent through approved templates.' },
      { title: 'AI Conversational Assistants', text: 'Knowledge-grounded assistants that answer from your catalogue, policies and FAQs using retrieval-augmented AI.' },
      { title: 'CRM & WhatsApp Integration', text: 'Sync contacts, conversations and lead stages with your CRM or a custom dashboard built by our team.' },
      { title: 'Business Workflow Automation', text: 'Trigger internal workflows such as creating tickets, updating inventory or alerting managers from chat events.' },
    ],
    benefits: [
      { title: 'Respond in seconds, 24/7', text: 'Every enquiry receives an immediate, helpful reply, even outside business hours.' },
      { title: 'More qualified leads', text: 'Structured qualification means sales teams spend time on prospects who are ready to buy.' },
      { title: 'Lower support workload', text: 'Routine questions are resolved automatically; agents focus on complex or high-value conversations.' },
      { title: 'Measurable conversations', text: 'Dashboards show volumes, response times, resolutions and conversions, so improvements are based on data.' },
    ],
    technologies: ['WhatsApp Business Platform (Cloud API)', 'Node.js', 'Python', 'OpenAI APIs', 'LangChain', 'PostgreSQL', 'Redis', 'Webhooks & REST APIs'],
    process: [
      { title: 'Conversation mapping', text: 'Document the questions, journeys and hand-off rules your customers and team need.' },
      { title: 'Platform setup', text: 'Configure the WhatsApp Business account, phone number, templates and compliance requirements.' },
      { title: 'Assistant & integration build', text: 'Develop the AI assistant, knowledge base and integrations with CRM, calendar or order systems.' },
      { title: 'Testing with real scenarios', text: 'Test edge cases, languages, escalations and template approvals before going live.' },
      { title: 'Go-live & optimisation', text: 'Launch, monitor conversation analytics and continuously improve answers and flows.' },
    ],
    faqs: [
      { q: 'Do you use the official WhatsApp API?', a: 'Yes. We build on the official WhatsApp Business Platform (Cloud API) or approved Business Solution Providers. Unofficial automation tools risk number bans, so we do not use them.' },
      { q: 'Are there WhatsApp charges in addition to development?', a: 'Meta charges per conversation or message category under its current WhatsApp Business pricing, and some providers add platform fees. We explain the expected running costs during planning so there are no surprises.' },
      { q: 'Can the chatbot hand over to a human?', a: 'Yes. Conversations can be escalated to a live agent automatically, for example on request, on negative sentiment or for specific topics, with the full chat history visible to the agent.' },
      { q: 'Can it work in regional languages?', a: 'Modern language models handle many languages, including major Indian languages. We test the languages you need during development and tune responses accordingly.' },
      { q: 'Can it connect to our existing CRM?', a: 'In most cases, yes, through the CRM API. If you do not have a CRM, we can build a lightweight lead dashboard or a full custom CRM.' },
    ],
    whatsappMessage: 'Hello GSR Technocraft, I am interested in WhatsApp AI automation for my business.',
  },
  'mobile-app-development': {
    seo: {
      title: 'Mobile App Development – Android, iOS & Cross-Platform',
      description:
        'Mobile app development by GSR Technocraft: native Android and iOS apps, React Native and Flutter cross-platform apps, UI/UX design, API integration, maintenance and performance optimisation.',
      serviceType: 'Mobile Application Development',
    },
    hero: {
      eyebrow: 'Mobile Application Development',
      title: 'Mobile apps your customers keep on their home screen.',
      description:
        'From the first wireframe to the app store listing, we design and develop fast, intuitive Android and iOS applications, built natively or with cross-platform frameworks, backed by secure APIs and ready to grow with your user base.',
    },
    intro: [
      'A mobile app is often the most personal touchpoint a customer has with your brand. It needs to load quickly, feel natural on every device and work reliably even on unstable networks. GSR Technocraft builds apps with that standard in mind, combining thoughtful product design with clean, testable code.',
      'We help you choose the right approach for your budget and goals: native development for maximum device integration and performance, or React Native and Flutter for a single codebase that serves both platforms.',
    ],
    problems: [
      { title: 'Two platforms, double the cost', text: 'Building separate Android and iOS apps can stretch budgets and timelines for growing businesses.' },
      { title: 'Poor reviews and low retention', text: 'Slow screens, crashes and confusing navigation drive users to uninstall within days.' },
      { title: 'Disconnected from business systems', text: 'Apps that do not integrate with payments, CRM or inventory create manual work behind the scenes.' },
      { title: 'Apps that age quickly', text: 'New OS versions, device sizes and store policies break apps that lack a maintenance plan.' },
    ],
    offerings: [
      { title: 'Android App Development', text: 'Native Android apps in Kotlin following Material Design and Google Play guidelines.' },
      { title: 'iOS App Development', text: 'Native iPhone and iPad apps in Swift aligned with Apple Human Interface Guidelines and App Store review rules.' },
      { title: 'Cross-platform Applications', text: 'React Native and Flutter apps that share most of their code across Android and iOS without compromising the experience.' },
      { title: 'UI/UX Design', text: 'User research, journeys, wireframes and high-fidelity prototypes that are validated before development begins.' },
      { title: 'API Integration', text: 'Secure connections to payment gateways, maps, notifications, analytics, CRMs and your own backend.' },
      { title: 'App Maintenance & Support', text: 'OS-update compatibility, bug fixes, security patches and feature releases on an agreed schedule.' },
      { title: 'App Performance Optimization', text: 'Profiling and tuning of startup time, memory usage, network calls and battery consumption.' },
    ],
    benefits: [
      { title: 'Faster time to market', text: 'Cross-platform options and reusable components shorten the path from idea to store launch.' },
      { title: 'Experiences users enjoy', text: 'Design-led development produces intuitive flows that improve engagement and ratings.' },
      { title: 'Secure by default', text: 'Encrypted storage, secure authentication and protected APIs safeguard user data.' },
      { title: 'Built for growth', text: 'Modular architecture makes it straightforward to add features, users and integrations.' },
    ],
    technologies: ['React Native', 'Flutter', 'Kotlin (Android)', 'Swift (iOS)', 'TypeScript', 'Node.js', 'Firebase', 'REST & GraphQL APIs'],
    process: [
      { title: 'Product discovery', text: 'Define users, core features, platforms and success metrics for the first release.' },
      { title: 'UX & UI design', text: 'Create wireframes and clickable prototypes and refine them with your feedback.' },
      { title: 'Agile development', text: 'Build in short sprints with regular test builds you can install on your own device.' },
      { title: 'Testing on real devices', text: 'Functional, performance and compatibility testing across screen sizes and OS versions.' },
      { title: 'Store launch & support', text: 'Prepare store listings, manage submission and provide ongoing maintenance.' },
    ],
    faqs: [
      { q: 'Should I choose native or cross-platform development?', a: 'Cross-platform (React Native or Flutter) suits most business apps and reduces cost and time. Native development is preferable for apps that rely heavily on advanced device features, complex animations or maximum performance. We recommend an approach after understanding your requirements.' },
      { q: 'Will you publish the app on Google Play and the App Store?', a: 'Yes. We prepare builds, screenshots and listing content and manage the submission process. The apps are published under your own developer accounts so you retain full ownership.' },
      { q: 'Can you take over an existing app?', a: 'Yes. We start with a code and architecture review, then propose a plan to stabilise, improve or rebuild depending on the condition of the codebase.' },
      { q: 'Do you provide support after launch?', a: 'We offer maintenance plans covering OS updates, bug fixes, monitoring and new feature development.' },
    ],
    whatsappMessage: 'Hello GSR Technocraft, I would like to discuss a mobile app development project.',
  },
  'web-development': {
    seo: {
      title: 'Web Application Development – Custom, SaaS & Enterprise',
      description:
        'Web application development by GSR Technocraft: custom web apps, business websites, SaaS platforms, enterprise applications, full-stack development, APIs and progressive web apps.',
      serviceType: 'Web Application Development',
    },
    hero: {
      eyebrow: 'Web Application Development',
      title: 'Web applications engineered for performance, security and growth.',
      description:
        'We build everything from high-converting business websites to multi-tenant SaaS platforms and complex enterprise portals, using modern full-stack technologies that keep your product fast today and maintainable for years.',
    },
    intro: [
      'The web is where most businesses win or lose customer trust. A slow, outdated or insecure web application costs revenue and credibility. GSR Technocraft approaches every web project as a product: clear requirements, solid architecture, accessible design and automated quality checks.',
      'Whether you need a corporate website that ranks well on Google, a customer portal, or a subscription SaaS product with billing and role-based access, we design the frontend, backend, database and deployment as one coherent system.',
    ],
    problems: [
      { title: 'Websites that do not convert', text: 'Visitors arrive but leave because pages are slow, unclear or do not work well on mobile.' },
      { title: 'Spreadsheets running the business', text: 'Critical processes rely on shared files and email instead of a reliable web application.' },
      { title: 'Legacy systems holding you back', text: 'Old platforms are difficult to change, integrate or secure, slowing down every new initiative.' },
      { title: 'Scaling a SaaS idea', text: 'Founders need multi-tenancy, subscriptions, security and analytics without building everything from scratch.' },
    ],
    offerings: [
      { title: 'Custom Web Application Development', text: 'Tailored applications that model your exact workflows, roles and data.' },
      { title: 'Business Websites', text: 'Fast, SEO-friendly corporate and marketing websites with clear calls to action and content management.' },
      { title: 'Enterprise Web Applications', text: 'Portals and internal platforms with single sign-on, audit trails, granular permissions and integrations.' },
      { title: 'SaaS Application Development', text: 'Multi-tenant products with subscription billing, onboarding, admin consoles and usage analytics.' },
      { title: 'Full-Stack Development', text: 'React and Next.js frontends with Node.js, Python or Java backends and well-designed databases.' },
      { title: 'API Development & Integration', text: 'Documented REST and GraphQL APIs and integrations with payment, ERP, CRM and third-party services.' },
      { title: 'Progressive Web Applications', text: 'Installable, offline-capable web apps that feel native on mobile without app-store friction.' },
    ],
    benefits: [
      { title: 'Speed that improves conversions', text: 'Optimised loading and Core Web Vitals help both users and search rankings.' },
      { title: 'Maintainable codebases', text: 'Typed code, automated tests and documentation make future changes faster and safer.' },
      { title: 'Security built in', text: 'Input validation, secure authentication, OWASP-aligned practices and least-privilege access.' },
      { title: 'Cloud-ready scalability', text: 'Containerised deployments and CI/CD pipelines that grow with your traffic.' },
    ],
    technologies: ['React', 'Next.js', 'TypeScript', 'Node.js', 'Python / FastAPI', 'Java', 'PostgreSQL', 'MongoDB', 'Docker', 'AWS'],
    process: [
      { title: 'Requirements & scope', text: 'Define user roles, features, integrations and a prioritised roadmap.' },
      { title: 'Architecture & design', text: 'Choose the stack, model the data and design responsive interfaces.' },
      { title: 'Iterative development', text: 'Deliver working features in sprints with staging environments for review.' },
      { title: 'Quality assurance', text: 'Automated and manual testing for functionality, security, accessibility and performance.' },
      { title: 'Deployment & growth', text: 'Production deployment with monitoring, backups and an ongoing improvement plan.' },
    ],
    faqs: [
      { q: 'Which technology stack do you recommend?', a: 'For most projects we recommend React or Next.js on the frontend with Node.js or Python on the backend and PostgreSQL as the database. The final choice depends on your team, integrations and scale requirements.' },
      { q: 'Will my website be SEO-friendly?', a: 'Yes. We implement semantic HTML, metadata, structured data, sitemaps, fast loading and mobile-friendly layouts as standard on public-facing websites.' },
      { q: 'Can you build a SaaS MVP?', a: 'Yes. We help founders define a focused minimum viable product, then build it with the foundations (authentication, billing, multi-tenancy) needed to scale after launch.' },
      { q: 'Who owns the source code?', a: 'Ownership terms are set out in the project agreement. Our standard approach is that the client owns the custom source code delivered for their project once it has been paid for.' },
    ],
    whatsappMessage: 'Hello GSR Technocraft, I would like to discuss a web application / website project.',
  },
  'crm-development': {
    seo: {
      title: 'Custom CRM Software Development',
      description:
        'Custom CRM software development by GSR Technocraft: lead and customer management, sales pipelines, employee management, workflow automation and analytics tailored to your business.',
      serviceType: 'CRM Software Development',
    },
    hero: {
      eyebrow: 'CRM Development',
      title: 'A CRM built around the way your team actually sells.',
      description:
        'Off-the-shelf CRMs force your process into their template. We build custom CRM software that mirrors your sales stages, approvals and service workflows, and connects with WhatsApp, email, your website and accounting tools.',
    },
    intro: [
      'Customer relationships are the backbone of every business, yet many teams still track leads in spreadsheets, notebooks and personal phones. Information gets lost when people change roles, follow-ups slip and managers lack a clear view of the pipeline.',
      'GSR Technocraft designs CRM systems that fit your exact sales cycle and team structure, without paying for dozens of features you never use. You get one source of truth for customers, automated follow-ups and reports that show what is working.',
    ],
    problems: [
      { title: 'Leads slipping through the cracks', text: 'Enquiries from calls, website, WhatsApp and walk-ins are captured inconsistently, so follow-ups are missed.' },
      { title: 'Generic CRMs that do not fit', text: 'Teams work around rigid software, or stop using it altogether, because it does not match their process.' },
      { title: 'Rising per-user licence costs', text: 'Subscription fees grow with every new salesperson and add-on module.' },
      { title: 'No reliable reporting', text: 'Management cannot see conversion rates, team performance or forecasted revenue with confidence.' },
    ],
    offerings: [
      { title: 'Custom CRM Software', text: 'A CRM designed around your stages, fields, roles and approval rules, on web and mobile.' },
      { title: 'Customer Management', text: 'Complete customer profiles with history, documents, communications and service requests in one place.' },
      { title: 'Lead Management', text: 'Automatic lead capture from website forms, WhatsApp and campaigns, with assignment rules and scoring.' },
      { title: 'Sales Pipeline Management', text: 'Visual pipelines, quotations, follow-up reminders and deal forecasting.' },
      { title: 'Employee Management', text: 'Team roles, targets, attendance or field-visit tracking and activity logs.' },
      { title: 'Workflow Automation', text: 'Automatic tasks, reminders, approvals and notifications triggered by customer events.' },
      { title: 'Analytics & Reporting', text: 'Dashboards for conversion, revenue, source performance and individual productivity, with exports.' },
    ],
    benefits: [
      { title: 'Higher conversion rates', text: 'Timely, automated follow-ups mean fewer lost opportunities.' },
      { title: 'Complete ownership', text: 'No per-seat licensing lock-in; the system and its data are yours.' },
      { title: 'Adoption by the team', text: 'Software that matches real workflows is software people actually use.' },
      { title: 'Decisions backed by data', text: 'Accurate, real-time reporting for managers and leadership.' },
    ],
    technologies: ['React', 'TypeScript', 'Node.js', 'Python', 'PostgreSQL', 'Redis', 'WhatsApp Business Platform', 'REST APIs'],
    process: [
      { title: 'Process workshop', text: 'Map your lead sources, sales stages, roles and reports with your team.' },
      { title: 'Data model & prototype', text: 'Design the data structure and a clickable prototype of key screens.' },
      { title: 'Build & integrate', text: 'Develop the CRM and connect it to your website, WhatsApp, email and other tools.' },
      { title: 'Data migration & training', text: 'Import existing customers and leads, then train users and administrators.' },
      { title: 'Rollout & enhancements', text: 'Launch in phases, gather feedback and keep improving automation and reports.' },
    ],
    faqs: [
      { q: 'Why build a custom CRM instead of using an existing one?', a: 'A custom CRM makes sense when your process is distinctive, when licence costs grow with your team, or when you need deep integration with other in-house systems. If an off-the-shelf CRM fits well, we will say so and can integrate with it instead.' },
      { q: 'Can you migrate data from spreadsheets or another CRM?', a: 'Yes. We clean, de-duplicate and import data from spreadsheets and most CRMs that support exports or APIs.' },
      { q: 'Will the CRM work on mobile?', a: 'Yes. CRMs we build are responsive by default, and we can add a dedicated mobile app for field teams if needed.' },
      { q: 'Can the CRM capture leads from WhatsApp?', a: 'Yes. We can integrate the CRM with WhatsApp AI automation so that qualified chat leads are created and assigned automatically.' },
    ],
    whatsappMessage: 'Hello GSR Technocraft, I would like to discuss a custom CRM development project.',
  },
  'ecommerce-development': {
    seo: {
      title: 'E-Commerce Website & Shopping App Development',
      description:
        'E-commerce development by GSR Technocraft: custom online stores, shopping apps, payment gateway integration, inventory and order management, admin dashboards and customer management.',
      serviceType: 'E-Commerce Development',
    },
    hero: {
      eyebrow: 'E-Commerce Development',
      title: 'Online stores built to sell, and simple to run.',
      description:
        'We create custom e-commerce websites and shopping apps with fast product discovery, smooth checkout and secure payments, plus the inventory, order and customer tools your team needs behind the scenes.',
    },
    intro: [
      'Selling online is about more than listing products. Shoppers expect quick search, accurate stock, multiple payment options and timely delivery updates, while your team needs reliable tools to manage catalogues, orders and returns.',
      'GSR Technocraft builds e-commerce platforms that balance both sides. We develop custom stores when you need unique workflows (B2B pricing, subscriptions, multi-vendor or regional logistics) and integrate trusted payment gateways and shipping partners.',
    ],
    problems: [
      { title: 'Abandoned carts', text: 'Slow pages, complicated checkout and limited payment options cause shoppers to leave.' },
      { title: 'Stock and order chaos', text: 'Inventory across warehouses, stores and marketplaces falls out of sync, causing overselling.' },
      { title: 'Template limitations', text: 'Generic platforms cannot support B2B pricing, custom bundles or unique fulfilment rules.' },
      { title: 'Limited customer insight', text: 'No clear view of repeat buyers, lifetime value or which products drive profit.' },
    ],
    offerings: [
      { title: 'Custom E-Commerce Websites', text: 'Brand-led storefronts with fast search, filters, product variants and SEO-friendly pages.' },
      { title: 'Online Shopping Applications', text: 'Android and iOS shopping apps with wishlists, push notifications and order tracking.' },
      { title: 'Payment Gateway Integration', text: 'Secure integration of popular gateways supporting UPI, cards, net banking and wallets, depending on the provider you choose.' },
      { title: 'Inventory Management', text: 'Real-time stock across locations, low-stock alerts, batch and variant tracking.' },
      { title: 'Order Management', text: 'Order workflows from payment to packing, shipping, delivery, returns and refunds.' },
      { title: 'Admin Dashboards', text: 'Sales, product and customer analytics with role-based access for your staff.' },
      { title: 'Customer Management', text: 'Accounts, order history, segments, coupons and loyalty features to drive repeat purchases.' },
    ],
    benefits: [
      { title: 'Smoother checkout', text: 'Fewer steps and trusted payment options help more visitors complete their purchase.' },
      { title: 'Operational control', text: 'Inventory, orders and customers managed in one connected system.' },
      { title: 'Freedom to customise', text: 'Your pricing models, promotions and workflows, without platform restrictions.' },
      { title: 'Secure transactions', text: 'Payment data is handled by the gateway and is never stored on your servers.' },
    ],
    technologies: ['React', 'Next.js', 'Node.js', 'React Native', 'Flutter', 'PostgreSQL', 'Redis', 'Payment gateway APIs', 'AWS'],
    process: [
      { title: 'Commerce strategy', text: 'Define catalogue structure, pricing rules, payment and shipping requirements.' },
      { title: 'Store design', text: 'Design product, cart and checkout experiences optimised for mobile shoppers.' },
      { title: 'Platform development', text: 'Build the storefront, admin dashboard and integrations with payments and logistics.' },
      { title: 'Transaction testing', text: 'End-to-end testing of orders, payments, refunds, taxes and notifications in sandbox mode.' },
      { title: 'Launch & growth', text: 'Go live, monitor performance and add features such as loyalty, reviews or marketplaces.' },
    ],
    faqs: [
      { q: 'Which payment gateways can you integrate?', a: 'We can integrate most established payment gateways that offer developer APIs. The choice depends on your business registration, target markets and fees; we help you compare options.' },
      { q: 'Do you store card details?', a: 'No. Payments are processed by the payment gateway using its hosted or tokenised flows, so sensitive card data does not touch your servers.' },
      { q: 'Can you build a multi-vendor marketplace?', a: 'Yes. We can build marketplaces with vendor onboarding, commission rules, vendor dashboards and payouts, subject to your payment provider supporting split settlements.' },
      { q: 'Can the store connect to my existing billing or ERP software?', a: 'Usually, yes, through APIs or scheduled data synchronisation. We assess the integration options during planning.' },
    ],
    whatsappMessage: 'Hello GSR Technocraft, I would like to discuss an e-commerce website / shopping app project.',
  },
  'custom-software-development': {
    seo: {
      title: 'Custom Software Development Company',
      description:
        'Custom software development by GSR Technocraft: business software, enterprise applications, workflow management systems, custom dashboards, database applications and third-party integrations.',
      serviceType: 'Custom Software Development',
    },
    hero: {
      eyebrow: 'Custom Software Development',
      title: 'Software shaped around your business, not the other way round.',
      description:
        'When off-the-shelf tools fall short, we design and build custom software that digitises your workflows, unifies your data and connects the systems your teams rely on every day.',
    },
    intro: [
      'Every organisation has processes that make it unique: approval chains, pricing logic, compliance checks, production schedules. Forcing those into generic software leads to workarounds, duplicate data entry and frustration.',
      'GSR Technocraft builds custom business software that captures how you really work, from internal tools used by a small team to enterprise applications used across departments, with security, auditability and maintainability treated as first-class requirements.',
    ],
    problems: [
      { title: 'Disconnected tools', text: 'Data lives in separate apps and spreadsheets that do not talk to each other.' },
      { title: 'Manual approvals and paperwork', text: 'Requests move through email and paper, with no tracking or accountability.' },
      { title: 'No real-time visibility', text: 'Leaders wait for weekly reports compiled by hand instead of seeing live numbers.' },
      { title: 'Outgrown legacy software', text: 'Old desktop systems are hard to access remotely, integrate or support.' },
    ],
    offerings: [
      { title: 'Business Software', text: 'Applications for operations, billing, HR, procurement, field service and more.' },
      { title: 'Enterprise Applications', text: 'Multi-department platforms with role-based access, audit trails and integrations.' },
      { title: 'Workflow Management Systems', text: 'Digital forms, approvals, escalations and SLAs that replace email and paper processes.' },
      { title: 'Custom Dashboards', text: 'Live KPI dashboards that bring together data from multiple sources.' },
      { title: 'Database Applications', text: 'Well-structured databases with secure web interfaces for data entry, search and reporting.' },
      { title: 'Third-Party Integrations', text: 'Connect ERPs, accounting, payment, messaging and government or partner APIs.' },
    ],
    benefits: [
      { title: 'Exact fit', text: 'Every screen and rule reflects your real operations.' },
      { title: 'Less manual work', text: 'Automation removes duplicate entry and speeds up approvals.' },
      { title: 'Single source of truth', text: 'Unified, accurate data across teams and locations.' },
      { title: 'Long-term flexibility', text: 'Modular architecture makes future changes straightforward.' },
    ],
    technologies: ['React', 'TypeScript', 'Node.js', 'Python', 'Java', 'PostgreSQL', 'MySQL', 'Docker', 'CI/CD'],
    process: [
      { title: 'Process analysis', text: 'Observe current workflows and identify bottlenecks and automation opportunities.' },
      { title: 'Solution design', text: 'Define modules, data model, integrations and a phased delivery plan.' },
      { title: 'Incremental delivery', text: 'Ship usable modules early so your team benefits sooner.' },
      { title: 'Validation & training', text: 'Test with real users and data, then train staff and administrators.' },
      { title: 'Support & evolution', text: 'Maintain, monitor and extend the software as your business changes.' },
    ],
    faqs: [
      { q: 'How long does custom software take to build?', a: 'It depends on scope. A focused internal tool can take a few weeks, while multi-module enterprise systems are delivered in phases over several months. We provide an estimate after the discovery stage.' },
      { q: 'Can you integrate with the software we already use?', a: 'In most cases, yes, provided the existing software offers an API, database access or file-based exports. We review integration options early.' },
      { q: 'Can the software be hosted on our own servers?', a: 'Yes. We can deploy to your cloud account or on-premise infrastructure, or recommend a managed cloud setup.' },
      { q: 'What happens after the software is delivered?', a: 'We offer support and maintenance plans covering fixes, updates, monitoring and new features.' },
    ],
    whatsappMessage: 'Hello GSR Technocraft, I would like to discuss a custom software development project.',
  },
  'cybersecurity': {
    seo: {
      title: 'Cybersecurity Solutions – Security & Vulnerability Assessment',
      description:
        'Cybersecurity solutions by GSR Technocraft: authorised security and vulnerability assessments, application and network security, data protection, security monitoring and secure software development.',
      serviceType: 'Cybersecurity Services',
    },
    hero: {
      eyebrow: 'Cybersecurity Solutions',
      title: 'Protect your applications, data and reputation.',
      description:
        'Security works best when it is built in rather than added later. We help businesses identify weaknesses through authorised assessments, harden applications and networks, and adopt secure development and data-protection practices.',
    },
    intro: [
      'Small and mid-sized businesses are frequent targets of phishing, credential theft and web application attacks, often because security has not had dedicated attention. A single incident can disrupt operations and damage customer trust.',
      'GSR Technocraft provides practical, scoped security services focused on the systems we understand best: web and mobile applications, APIs, cloud deployments and business networks. All assessments are performed only with written authorisation from the system owner and within an agreed scope.',
    ],
    problems: [
      { title: 'Unknown vulnerabilities', text: 'Applications and servers have never been reviewed for common weaknesses or misconfigurations.' },
      { title: 'Sensitive data exposure', text: 'Customer and business data is stored or shared without adequate encryption and access control.' },
      { title: 'Security as an afterthought', text: 'Development teams ship features without security requirements, reviews or testing.' },
      { title: 'Limited visibility of threats', text: 'There is no logging or alerting to detect suspicious activity early.' },
    ],
    offerings: [
      { title: 'Security Assessment', text: 'A structured review of your applications, infrastructure and practices against recognised security baselines.' },
      { title: 'Vulnerability Assessment', text: 'Authorised scanning and manual verification of systems in scope, with prioritised remediation guidance.' },
      { title: 'Application Security', text: 'Review of web, mobile and API security aligned with the OWASP Top 10, covering authentication, authorisation and input handling.' },
      { title: 'Network Security', text: 'Firewall, router and Wi-Fi configuration review and hardening for office and cloud networks.' },
      { title: 'Data Protection', text: 'Encryption, backup strategies, access policies and practices that support data-protection obligations.' },
      { title: 'Security Monitoring', text: 'Centralised logging, alerting and dashboards to detect suspicious behaviour sooner.' },
      { title: 'Secure Software Development', text: 'Threat modelling, secure coding practices, dependency scanning and security testing in CI/CD.' },
    ],
    benefits: [
      { title: 'Reduced risk', text: 'Fix the most critical weaknesses first, based on clear prioritisation.' },
      { title: 'Customer confidence', text: 'Demonstrate that you take the protection of customer data seriously.' },
      { title: 'Actionable reports', text: 'Plain-language findings with practical remediation steps for your team.' },
      { title: 'Security built into delivery', text: 'Secure-by-default practices for every new feature you ship.' },
    ],
    technologies: ['OWASP guidelines', 'Static & dependency analysis tools', 'Vulnerability scanners', 'Cloud security configuration', 'Centralised logging', 'Docker', 'CI/CD security checks'],
    process: [
      { title: 'Scoping & authorisation', text: 'Agree on systems in scope, testing windows and written authorisation.' },
      { title: 'Information gathering', text: 'Understand architecture, data flows and existing controls.' },
      { title: 'Assessment', text: 'Perform automated and manual checks within the agreed scope and rules of engagement.' },
      { title: 'Reporting', text: 'Deliver a prioritised findings report with evidence and remediation guidance.' },
      { title: 'Remediation support', text: 'Help fix issues and re-verify them, then recommend ongoing practices.' },
    ],
    faqs: [
      { q: 'Do you perform testing without permission?', a: 'Never. All assessments require written authorisation from the owner of the systems and a clearly agreed scope, timeline and rules of engagement.' },
      { q: 'Will a security assessment disrupt our live systems?', a: 'We plan assessments to minimise impact, agree on testing windows and avoid destructive techniques. Where risk exists, testing can be performed on a staging environment.' },
      { q: 'Do you provide a report?', a: 'Yes. You receive a report that explains each finding, its severity, the evidence and the recommended fix, written so both technical and non-technical readers can act on it.' },
      { q: 'Can you help our developers write more secure code?', a: 'Yes. We help introduce secure coding guidelines, code reviews, dependency scanning and security tests into your development pipeline.' },
    ],
    whatsappMessage: 'Hello GSR Technocraft, I would like to discuss cybersecurity solutions for my business.',
  },
  'surveillance-solutions': {
    seo: {
      title: 'CCTV & Smart Surveillance Solutions',
      description:
        'Surveillance solutions by GSR Technocraft: CCTV systems, IP cameras, remote monitoring, video surveillance integration and smart, AI-assisted surveillance for homes, offices and businesses.',
      serviceType: 'Video Surveillance Solutions',
    },
    hero: {
      eyebrow: 'Surveillance Solutions',
      title: 'See what matters, from anywhere.',
      description:
        'We plan and deliver CCTV and IP camera systems with secure remote access, smart alerts and software integration, helping offices, shops, warehouses and campuses protect people and assets.',
    },
    intro: [
      'Effective surveillance is not just about installing cameras. Coverage needs to be planned around entry points and blind spots, footage must be stored reliably, and the right people need secure access to live and recorded video, on site or on their phones.',
      'GSR Technocraft combines surveillance hardware expertise with software skills. Beyond standard CCTV setups, we can integrate video with access control, dashboards and AI-assisted analytics such as motion zones or people counting, while keeping devices secured against unauthorised access.',
    ],
    problems: [
      { title: 'Blind spots and poor footage', text: 'Cameras installed without planning miss key areas or record unusable low-quality video.' },
      { title: 'No remote access', text: 'Owners cannot check premises when travelling or after hours.' },
      { title: 'Insecure camera networks', text: 'Default passwords and exposed devices put both footage and networks at risk.' },
      { title: 'Hours of footage, no insights', text: 'Teams must manually scroll through recordings to find incidents.' },
    ],
    offerings: [
      { title: 'CCTV Surveillance Solutions', text: 'Site survey, camera planning and installation coordination for complete premises coverage.' },
      { title: 'IP Camera Systems', text: 'High-definition IP cameras with network video recorders (NVRs) and scalable storage.' },
      { title: 'Remote Monitoring', text: 'Secure live and recorded video access via mobile apps and web dashboards.' },
      { title: 'Video Surveillance Integration', text: 'Connect surveillance with access control, alarms and business software.' },
      { title: 'Smart Surveillance Solutions', text: 'AI-assisted analytics such as intrusion zones, motion alerts and people counting, where supported by the hardware.' },
      { title: 'Security Monitoring Systems', text: 'Centralised monitoring for multiple sites with event logs and alert routing.' },
    ],
    benefits: [
      { title: 'Deterrence and evidence', text: 'Visible, well-placed cameras discourage incidents and provide clear footage when needed.' },
      { title: 'Peace of mind anywhere', text: 'Check your premises securely from your phone at any time.' },
      { title: 'Secure configuration', text: 'Hardened devices, strong credentials and segmented networks protect your footage.' },
      { title: 'Scalable setups', text: 'Start with a few cameras and expand to multiple sites as needed.' },
    ],
    technologies: ['IP cameras', 'Network video recorders (NVR)', 'Secure remote access', 'Video management software', 'Computer vision (AI analytics)', 'Network segmentation'],
    process: [
      { title: 'Site survey', text: 'Assess premises, lighting, entry points and network infrastructure.' },
      { title: 'System design', text: 'Recommend camera types, positions, storage and remote-access approach.' },
      { title: 'Installation & configuration', text: 'Install and configure cameras, recorders and secure networking.' },
      { title: 'Integration & testing', text: 'Set up apps, alerts and integrations, then test coverage and recording quality.' },
      { title: 'Handover & maintenance', text: 'Train users, document the setup and provide ongoing maintenance.' },
    ],
    faqs: [
      { q: 'Can I view my cameras on my phone?', a: 'Yes. We configure secure remote access so authorised users can view live and recorded footage on mobile devices and computers.' },
      { q: 'How long is footage stored?', a: 'Retention depends on the number of cameras, resolution and storage capacity. We size storage to meet your required retention period.' },
      { q: 'Are smart features like motion alerts available?', a: 'Yes, many modern IP cameras and recorders support smart detection features. We recommend hardware based on the analytics you need.' },
      { q: 'Do you handle multiple locations?', a: 'Yes. Multi-site setups can be monitored from a central dashboard with role-based access for each location.' },
    ],
    whatsappMessage: 'Hello GSR Technocraft, I would like to discuss a CCTV / surveillance solution.',
  },
}
