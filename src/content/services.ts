import type { ServiceSlug } from "./site";
import type { Faq } from "@/components/site/FaqList";

/**
 * Full content for each dedicated service page. Every page has its own
 * copy, metadata and FAQs — nothing is shared between pages, so search
 * engines see unique content for each URL.
 */

export interface ServiceContent {
  slug: ServiceSlug;
  name: string;
  /** Schema.org serviceType */
  serviceType: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  glance: { deliverables: string[]; engagement: string; firstStep: string };
  problem: { title: string; points: string[] };
  solution: { title: string; copy: string; points: string[] };
  deliverables: { title: string; copy: string }[];
  tech: string[];
  benefits: { title: string; copy: string }[];
  approach: { title: string; copy: string }[];
  faqs: Faq[];
  cta: { title: string; copy: string; label: string };
  related: ServiceSlug[];
}

export const services: Record<ServiceSlug, ServiceContent> = {
  "website-development": {
    slug: "website-development",
    name: "Website development",
    serviceType: "Website development",
    metaTitle: "Website Development Company: Business Websites and Web Apps | Dzeno Tech Nepal",
    metaDescription:
      "Business websites, corporate websites, landing pages and custom web applications that load fast, rank in search and turn visitors into enquiries. Designed and built by Dzeno Tech Nepal.",
    h1: "Websites that bring in business, not just visitors",
    intro:
      "We design and build business websites, corporate websites, landing pages and web applications that load fast, are easy to update and make it simple for visitors to contact you, book or buy.",
    glance: {
      deliverables: [
        "Business or corporate website",
        "Landing pages for campaigns",
        "Content management you can update yourself",
        "SEO setup, analytics and hosting",
      ],
      engagement: "Fixed-scope project with milestones",
      firstStep: "Goals and content review",
    },
    problem: {
      title: "An outdated website quietly costs you clients",
      points: [
        "The site is slow, hard to use on phones or looks dated next to competitors",
        "Visitors can't quickly see what you offer or how to contact you",
        "Every text or image change needs a developer",
        "The site doesn't show up when people search for what you do",
      ],
    },
    solution: {
      title: "A fast, clear website your team can run",
      copy: "We start from what the website needs to achieve, usually enquiries, bookings or sales, then design and build every page around it. You get a site that works on every device, is easy to edit and is set up to be found in search.",
      points: [
        "Clear structure and copy that leads visitors to contact you",
        "Mobile-first design that matches your brand",
        "A content management system so you can edit pages yourself",
        "Technical SEO, analytics and fast hosting from day one",
      ],
    },
    deliverables: [
      {
        title: "Business and corporate websites",
        copy: "Multi-page sites that present your company, services and team clearly.",
      },
      {
        title: "Landing pages",
        copy: "Focused pages for campaigns, launches and ads, built to convert.",
      },
      {
        title: "Web applications",
        copy: "Portals, dashboards and booking tools that go beyond a brochure site.",
      },
      {
        title: "Content management",
        copy: "An easy editor for pages, blog posts, images and team updates.",
      },
      {
        title: "Forms and integrations",
        copy: "Contact and booking forms connected to email, CRM, WhatsApp or chat.",
      },
      {
        title: "SEO, analytics and hosting",
        copy: "Search-ready pages, privacy-friendly analytics, SSL and reliable hosting.",
      },
    ],
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "WordPress",
      "Headless CMS",
      "Node.js",
      "Vercel",
      "Cloudflare",
      "Google Analytics 4",
    ],
    benefits: [
      { title: "More enquiries", copy: "Clear pages and calls to action that lead to contact." },
      { title: "Fast on every device", copy: "Quick load times on phones and slow connections." },
      { title: "Easy to update", copy: "Change text, images and posts without a developer." },
      { title: "Found in search", copy: "Built with technical SEO and clean page structure." },
    ],
    approach: [
      {
        title: "Plan",
        copy: "Agree goals, audience, pages and content with you.",
      },
      {
        title: "Design",
        copy: "Page designs you review and approve before development.",
      },
      {
        title: "Build",
        copy: "Develop, add your content and test on real devices.",
      },
      {
        title: "Launch and support",
        copy: "Go live, connect analytics and hand over with training.",
      },
    ],
    faqs: [
      {
        q: "How long does a business website take?",
        a: "A focused business website usually takes a few weeks from approved content to launch. Larger corporate sites and web applications take longer. After a short call we give you a timeline based on the pages and features you need.",
      },
      {
        q: "Will I be able to update the website myself?",
        a: "Yes. We set up a content management system so your team can edit text, images, blog posts and other content without touching code, and we show you how to use it.",
      },
      {
        q: "Do you handle hosting, domain and SSL?",
        a: "Yes. We can set up hosting, connect your domain and configure SSL, or work with the hosting you already have. Accounts are kept in your name so you stay in control.",
      },
      {
        q: "Can you redesign our existing website?",
        a: "Yes. We review what works today, keep the content and search rankings that matter, and plan redirects so existing links keep working after the new site goes live.",
      },
    ],
    cta: {
      title: "Need a new website or a redesign?",
      copy: "Tell us about your business and what the website should achieve. We'll suggest the right scope and a realistic timeline.",
      label: "Discuss your website",
    },
    related: ["digital-marketing-seo", "ecommerce-development", "custom-software-development"],
  },

  "ecommerce-development": {
    slug: "ecommerce-development",
    name: "E-commerce development",
    serviceType: "E-commerce development",
    metaTitle: "E-commerce Development: Online Stores, Payments and Inventory | Dzeno Tech Nepal",
    metaDescription:
      "Online stores with secure payment integrations, inventory management and order workflows. E-commerce development on Shopify, WooCommerce or a custom platform.",
    h1: "Online stores that are easy to buy from and easy to run",
    intro:
      "We build online stores with secure payments, inventory management and order workflows, on Shopify, WooCommerce or a custom platform when your business needs more flexibility.",
    glance: {
      deliverables: [
        "Online store design and development",
        "Payment gateway integration",
        "Inventory and order management",
        "Shipping, tax and notifications",
      ],
      engagement: "Fixed-scope project with milestones",
      firstStep: "Catalogue and sales process review",
    },
    problem: {
      title: "Selling online gets complicated fast",
      points: [
        "Checkout is slow or confusing, so customers leave before paying",
        "Stock levels in the store don't match what's on the shelf",
        "Orders, payments and deliveries are tracked by hand",
        "Local payment methods your customers prefer aren't supported",
      ],
    },
    solution: {
      title: "A store built around how you sell",
      copy: "We choose the right platform for your catalogue, budget and growth plans, then build a store with a smooth checkout, the payment methods your customers use, and the stock and order tools your team needs every day.",
      points: [
        "Platform choice: Shopify, WooCommerce or a custom build",
        "International and local payment gateways",
        "Inventory synced with your stock and suppliers",
        "Order, delivery and customer notifications automated",
      ],
    },
    deliverables: [
      {
        title: "Store design",
        copy: "Product pages, search and checkout designed for mobile shoppers.",
      },
      {
        title: "Payment integrations",
        copy: "Cards, wallets and local gateways, set up securely.",
      },
      {
        title: "Inventory management",
        copy: "Stock levels, variants and low-stock alerts in one place.",
      },
      {
        title: "Order management",
        copy: "Order status, invoices, refunds and delivery tracking.",
      },
      {
        title: "Integrations",
        copy: "Connect accounting, shipping, marketplaces and marketing tools.",
      },
      {
        title: "Reports",
        copy: "Sales, products and customer reports to guide decisions.",
      },
    ],
    tech: [
      "Shopify",
      "WooCommerce",
      "Next.js",
      "React",
      "Node.js",
      "PostgreSQL",
      "Stripe",
      "PayPal",
      "eSewa",
      "Khalti",
    ],
    benefits: [
      { title: "Smoother checkout", copy: "Fewer steps between choosing a product and paying." },
      { title: "Accurate stock", copy: "Sell only what you have, across every channel." },
      { title: "Less admin", copy: "Orders, invoices and notifications handled automatically." },
      { title: "Room to grow", copy: "Add products, channels and markets without rebuilding." },
    ],
    approach: [
      {
        title: "Review",
        copy: "Map your catalogue, pricing, payments and delivery process.",
      },
      {
        title: "Choose the platform",
        copy: "Recommend Shopify, WooCommerce or custom, with costs explained.",
      },
      {
        title: "Build and test",
        copy: "Develop the store and test real orders end to end.",
      },
      {
        title: "Launch and support",
        copy: "Go live, train your team and improve based on sales data.",
      },
    ],
    faqs: [
      {
        q: "Should we use Shopify, WooCommerce or a custom store?",
        a: "Shopify is quick to launch and easy to run. WooCommerce suits businesses already on WordPress. A custom store makes sense when you need unusual pricing, workflows or integrations. We'll compare the options against your catalogue and budget.",
      },
      {
        q: "Which payment methods can you integrate?",
        a: "Card payments and wallets through providers such as Stripe and PayPal, and local gateways such as eSewa and Khalti for customers in Nepal, depending on where you sell and what your payment provider supports.",
      },
      {
        q: "Can you connect the store to our existing systems?",
        a: "Yes. We can connect inventory, accounting, delivery partners and marketplaces so orders and stock stay in sync without manual copying.",
      },
    ],
    cta: {
      title: "Planning an online store?",
      copy: "Tell us what you sell and how you deliver it. We'll recommend a platform and a realistic plan.",
      label: "Discuss your store",
    },
    related: ["website-development", "digital-marketing-seo", "custom-software-development"],
  },

  "digital-marketing-seo": {
    slug: "digital-marketing-seo",
    name: "Digital marketing and SEO",
    serviceType: "Search engine optimization and digital marketing",
    metaTitle: "SEO and Digital Marketing Services | Dzeno Tech Nepal",
    metaDescription:
      "Search engine optimization, technical SEO, local search and digital marketing campaigns that help the right customers find your business online.",
    h1: "Get found by the customers already searching for you",
    intro:
      "We improve your visibility in search and run focused digital campaigns, starting with the technical foundations of your website and measuring results with clear, honest reporting.",
    glance: {
      deliverables: [
        "Technical SEO audit and fixes",
        "Keyword and content plan",
        "Local search and Google Business Profile",
        "Campaign setup and monthly reporting",
      ],
      engagement: "Monthly retainer or one-off audit",
      firstStep: "Website and search visibility review",
    },
    problem: {
      title: "A good website nobody finds",
      points: [
        "The site doesn't appear for the searches your customers make",
        "Technical issues stop search engines from reading your pages",
        "Ad spend goes out with no clear picture of what it brings in",
        "Social and search activity isn't tied to enquiries or sales",
      ],
    },
    solution: {
      title: "Visibility built on solid foundations",
      copy: "As developers, we fix the technical problems many marketing teams can't: speed, structure, indexing and structured data. Then we build content and campaigns around the searches that matter to your business, and report what they bring in.",
      points: [
        "Technical SEO: speed, indexing, structured data and site health",
        "Keyword research and content plans for your services",
        "Local SEO and Google Business Profile optimization",
        "Search and social campaigns with conversion tracking",
      ],
    },
    deliverables: [
      {
        title: "Technical SEO audit",
        copy: "A prioritized list of issues affecting rankings, then the fixes.",
      },
      {
        title: "On-page SEO",
        copy: "Titles, descriptions, headings and internal links for each key page.",
      },
      {
        title: "Content plan",
        copy: "Topics and pages that match what your customers search for.",
      },
      {
        title: "Local SEO",
        copy: "Google Business Profile, local listings and location pages.",
      },
      {
        title: "Digital campaigns",
        copy: "Search and social ad campaigns with clear goals and budgets.",
      },
      {
        title: "Analytics and reporting",
        copy: "Conversion tracking and plain-language monthly reports.",
      },
    ],
    tech: [
      "Google Search Console",
      "Google Analytics 4",
      "Google Tag Manager",
      "Google Business Profile",
      "Google Ads",
      "Meta Ads",
      "Schema.org",
      "PageSpeed Insights",
      "Lighthouse",
    ],
    benefits: [
      { title: "More qualified visitors", copy: "People searching for what you actually offer." },
      { title: "Faster website", copy: "Speed and technical fixes that help users and rankings." },
      { title: "Clear results", copy: "Reports that show enquiries, not just traffic." },
      { title: "Lasting value", copy: "Search visibility that keeps working after campaigns end." },
    ],
    approach: [
      {
        title: "Audit",
        copy: "Review your site, rankings, competitors and analytics.",
      },
      {
        title: "Plan",
        copy: "Agree target searches, content and campaign goals.",
      },
      {
        title: "Improve",
        copy: "Fix technical issues, optimize pages and publish content.",
      },
      {
        title: "Measure",
        copy: "Track enquiries and rankings, then adjust every month.",
      },
    ],
    faqs: [
      {
        q: "How long does SEO take to show results?",
        a: "Technical fixes can help within weeks, but steady ranking improvements usually take several months, depending on your site and competition. We set realistic expectations up front and report progress every month. No one can honestly guarantee a specific ranking.",
      },
      {
        q: "Do you work on websites you didn't build?",
        a: "Yes. We start with an audit of your existing site, then fix what we can directly or work with your current developer.",
      },
      {
        q: "Do you run paid ads as well as SEO?",
        a: "Yes, we can set up and manage search and social ad campaigns alongside SEO, with conversion tracking so you can see what each channel brings in.",
      },
    ],
    cta: {
      title: "Want more customers to find you online?",
      copy: "Share your website and the customers you want to reach. We'll review where you stand and what would help most.",
      label: "Request a website review",
    },
    related: ["website-development", "ecommerce-development", "technical-consulting"],
  },

  "custom-software-development": {
    slug: "custom-software-development",
    name: "Custom software development",
    serviceType: "Custom software development",
    metaTitle: "Custom Software Development Company | Dzeno Tech Nepal",
    metaDescription:
      "Business management systems, CRM, ERP, automation and custom platforms built around your workflows. Custom software development for startups and growing businesses worldwide.",
    h1: "Custom software built around how your business works",
    intro:
      "When spreadsheets, manual steps and disconnected tools start slowing you down, we design and build the business management systems, CRM and ERP tools, automation and custom platforms that fit your operations, and integrate with everything you already use.",
    glance: {
      deliverables: [
        "Business management system, CRM or ERP",
        "Automation and third-party integrations",
        "Admin tools, roles and permissions",
        "Documentation and handover",
      ],
      engagement: "Fixed-scope project with milestones",
      firstStep: "Process and requirements workshop",
    },
    problem: {
      title: "Off-the-shelf tools only take you so far",
      points: [
        "Your team re-enters the same data in several systems every day",
        "Critical processes live in spreadsheets that only one person understands",
        "Generic SaaS products force workarounds instead of fitting your workflow",
        "Customers and partners can't self-serve, so requests pile up in email",
      ],
    },
    solution: {
      title: "Software designed for your operations",
      copy: "We start by mapping how work actually flows through your business, then build software that removes the friction: one source of truth, automated hand-offs and the right access for every role.",
      points: [
        "Process mapping and requirements before any code is written",
        "Modular architecture that is easy to extend as you grow",
        "Integrations with your CRM, ERP, payments, email and data tools",
        "Secure by default, with role-based access and audit logging",
      ],
    },
    deliverables: [
      {
        title: "Business management systems",
        copy: "One platform for customers, staff, projects, billing and reports.",
      },
      {
        title: "CRM and ERP",
        copy: "Customer, sales, inventory and finance tools shaped around your process.",
      },
      {
        title: "Web applications",
        copy: "Customer portals, dashboards and internal tools that work on any device.",
      },
      {
        title: "APIs and integrations",
        copy: "REST or GraphQL APIs and connectors to the systems you rely on.",
      },
      {
        title: "Business logic and workflows",
        copy: "Approvals, notifications, scheduling and rules encoded in software.",
      },
      {
        title: "Data migration and handover",
        copy: "Safe migration from spreadsheets or legacy systems, with docs and training.",
      },
    ],
    tech: [
      "React",
      "Next.js",
      "TypeScript",
      "Node.js",
      "Python",
      ".NET",
      "PostgreSQL",
      "REST and GraphQL",
      "AWS",
      "Docker",
    ],
    benefits: [
      {
        title: "Less manual work",
        copy: "Automate the repetitive steps that eat into your team's week.",
      },
      {
        title: "One source of truth",
        copy: "Consistent data across departments, with fewer errors and faster decisions.",
      },
      {
        title: "Software you own",
        copy: "No per-seat license creep, and a roadmap driven by your priorities.",
      },
      {
        title: "Room to grow",
        copy: "An architecture that supports new features, users and integrations.",
      },
    ],
    approach: [
      {
        title: "Map the process",
        copy: "Workshops with the people who do the work today, to find the real bottlenecks.",
      },
      {
        title: "Define the scope",
        copy: "Features, priorities, integrations and a milestone plan with a clear estimate.",
      },
      {
        title: "Build in increments",
        copy: "Working software every sprint, reviewed with you and adjusted as we learn.",
      },
      {
        title: "Launch and hand over",
        copy: "Data migration, training, documentation and support through go-live.",
      },
    ],
    faqs: [
      {
        q: "Should we build custom software or buy an existing product?",
        a: "If a product already covers most of your needs, buying is usually cheaper. Custom software makes sense when your process is a competitive advantage, when integrations are complex, or when license costs grow with every user. We'll tell you honestly which applies after the discovery workshop.",
      },
      {
        q: "Can you integrate with the systems we already use?",
        a: "Yes. Most projects involve integrating with CRMs, ERPs, accounting tools, payment providers or internal databases. We review the available APIs early so integration risks are known before the estimate is final.",
      },
      {
        q: "What happens after the software goes live?",
        a: "We support the launch, fix any issues, and can continue with maintenance and new features under an ongoing partnership. You also receive the documentation needed for your own team or another vendor to take over.",
      },
    ],
    cta: {
      title: "Tell us about the process you want to fix",
      copy: "Share how the work happens today and where it breaks down. We'll suggest a practical scope and approach.",
      label: "Start your project",
    },
    related: ["saas-development", "ai-automation", "technical-consulting"],
  },

  "saas-development": {
    slug: "saas-development",
    name: "SaaS and MVP development",
    serviceType: "SaaS application development",
    metaTitle: "SaaS Development Services and MVP Development | Dzeno Tech Nepal",
    metaDescription:
      "SaaS development services from MVP to scale: multi-tenant architecture, subscriptions, onboarding and analytics. Launch your product with a senior engineering partner.",
    h1: "SaaS products, from first MVP to a platform that scales",
    intro:
      "We help founders and product teams launch SaaS products quickly without cutting the corners that hurt later: a focused first release, multi-tenant foundations, billing, and the analytics to learn what customers actually use.",
    glance: {
      deliverables: [
        "MVP scoped to your riskiest assumptions",
        "Multi-tenant architecture and auth",
        "Subscriptions and billing",
        "Product analytics from day one",
      ],
      engagement: "Fixed-scope MVP, then a dedicated team",
      firstStep: "MVP scoping workshop",
    },
    problem: {
      title: "Most early products fail on scope or foundations",
      points: [
        "The first version tries to do everything, so launch keeps slipping",
        "A rushed prototype can't handle real customers, payments or data",
        "There's no way to see which features customers actually use",
        "Rebuilding after traction costs more time than building it right",
      ],
    },
    solution: {
      title: "Launch lean, on foundations that last",
      copy: "We work with you to define the smallest release that proves value, then build it on a production-grade SaaS foundation, so growth means adding features rather than starting over.",
      points: [
        "Scope workshop to prioritize features against your launch goal",
        "Tenant isolation, authentication, roles and organization management",
        "Stripe-based subscriptions, trials and plan limits",
        "Event tracking and feedback loops built into the first release",
      ],
    },
    deliverables: [
      {
        title: "MVP definition",
        copy: "A prioritized feature map, user flows and a realistic launch plan.",
      },
      {
        title: "Product design",
        copy: "Clean, usable interfaces and onboarding that gets users to value fast.",
      },
      {
        title: "SaaS foundations",
        copy: "Multi-tenancy, sign-up, SSO-ready auth, teams and permissions.",
      },
      { title: "Billing", copy: "Subscriptions, invoices, trials, upgrades and usage limits." },
      {
        title: "Analytics and admin",
        copy: "Product analytics, an internal admin console and customer support tools.",
      },
      {
        title: "Scalable infrastructure",
        copy: "Automated deployments, monitoring and backups from the first release.",
      },
    ],
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "Python",
      "PostgreSQL",
      "Redis",
      "Stripe",
      "AWS",
      "Vercel",
    ],
    benefits: [
      {
        title: "Faster time to market",
        copy: "A focused scope gets a usable product in front of customers sooner.",
      },
      {
        title: "Evidence over opinion",
        copy: "Analytics show what customers use, so the roadmap follows real data.",
      },
      {
        title: "No costly rebuild",
        copy: "Foundations designed for more tenants, data and features from the start.",
      },
      {
        title: "Investor-ready",
        copy: "A clean codebase and documentation that hold up to technical due diligence.",
      },
    ],
    approach: [
      {
        title: "Scope the MVP",
        copy: "Identify the riskiest assumptions and the smallest release that tests them.",
      },
      {
        title: "Design the experience",
        copy: "Clickable prototypes for the core flows, tested before development.",
      },
      {
        title: "Build and launch",
        copy: "Two-week sprints with demos, ending in a production launch.",
      },
      {
        title: "Learn and iterate",
        copy: "Use analytics and feedback to plan the next release together.",
      },
    ],
    faqs: [
      {
        q: "How long does it take to build an MVP?",
        a: "It depends on scope, but a focused MVP typically takes a few months from kickoff to launch. The scoping workshop produces a feature list and timeline so you know what to expect before development starts.",
      },
      {
        q: "Can you work with our existing product or prototype?",
        a: "Yes. We start with a technical review to decide what to keep, refactor or replace, then continue development from there rather than rebuilding by default.",
      },
      {
        q: "Do you help after the MVP launches?",
        a: "Most SaaS clients continue with a dedicated team that iterates on the product based on customer feedback. You can scale that team up or down as your roadmap changes.",
      },
    ],
    cta: {
      title: "Ready to scope your MVP?",
      copy: "Tell us about your product idea and target customers. We'll help you define a release you can launch with confidence.",
      label: "Discuss your MVP",
    },
    related: [
      "custom-software-development",
      "mobile-app-development",
      "dedicated-development-teams",
    ],
  },

  "ai-development": {
    slug: "ai-development",
    name: "AI development",
    serviceType: "Artificial intelligence application development",
    metaTitle: "AI Development Company: LLM Apps, AI Agents and RAG | Dzeno Tech Nepal",
    metaDescription:
      "AI development services for production: LLM integration, AI agents, RAG systems and AI-powered features, built with evaluation, guardrails and cost controls.",
    h1: "AI applications that work reliably in production",
    intro:
      "Demos are easy; dependable AI products are not. We build LLM-powered features, agents and retrieval systems with the evaluation, guardrails and monitoring needed to trust them with real users and real data.",
    glance: {
      deliverables: [
        "LLM-powered features and assistants",
        "AI agents with tool access",
        "RAG over your documents and data",
        "Evaluation, guardrails and monitoring",
      ],
      engagement: "Pilot project, then phased rollout",
      firstStep: "AI use-case assessment",
    },
    problem: {
      title: "Why many AI projects stall after the demo",
      points: [
        "Answers sound confident but are wrong, with no way to check sources",
        "Costs and latency grow quickly once real usage starts",
        "Sensitive data is sent to external models without controls",
        "There's no way to measure whether a change made the AI better or worse",
      ],
    },
    solution: {
      title: "AI engineered like any other critical system",
      copy: "We treat models as one component in a well-engineered system: grounded in your data, tested against real examples, observable in production and designed with clear fallbacks to people.",
      points: [
        "Model selection based on quality, cost, latency and data requirements",
        "Retrieval-augmented generation with citations to source material",
        "Evaluation datasets to measure accuracy before and after each change",
        "Guardrails, access control, logging and spending limits",
      ],
    },
    deliverables: [
      {
        title: "LLM integration",
        copy: "Summarization, classification, extraction and drafting inside your product.",
      },
      {
        title: "AI assistants",
        copy: "Chat and copilot experiences grounded in your knowledge base.",
      },
      {
        title: "AI agents",
        copy: "Agents that plan and execute multi-step tasks using your APIs and tools.",
      },
      {
        title: "RAG pipelines",
        copy: "Document ingestion, chunking, embeddings, vector search and re-ranking.",
      },
      {
        title: "Evaluation suite",
        copy: "Test sets and automated scoring to track quality over time.",
      },
      {
        title: "Production operations",
        copy: "Tracing, cost dashboards, rate limiting and model fallbacks.",
      },
    ],
    tech: [
      "OpenAI API",
      "Anthropic API",
      "LangChain",
      "LlamaIndex",
      "pgvector",
      "Pinecone",
      "Python",
      "FastAPI",
      "TypeScript",
      "AWS Bedrock",
    ],
    benefits: [
      {
        title: "Trustworthy answers",
        copy: "Responses grounded in your data, with sources users can verify.",
      },
      {
        title: "Predictable costs",
        copy: "Caching, model routing and limits keep spending under control.",
      },
      {
        title: "Data stays protected",
        copy: "Clear policies on what data reaches which model, and where.",
      },
      {
        title: "Measurable quality",
        copy: "Know exactly how accurate the system is, and whether it's improving.",
      },
    ],
    approach: [
      {
        title: "Assess use cases",
        copy: "Rank opportunities by value, feasibility, data readiness and risk.",
      },
      {
        title: "Prototype and evaluate",
        copy: "Build a narrow prototype and measure it against real examples.",
      },
      {
        title: "Harden for production",
        copy: "Add guardrails, monitoring, access control and cost controls.",
      },
      {
        title: "Roll out and improve",
        copy: "Launch to users in phases and improve with feedback and evaluation data.",
      },
    ],
    faqs: [
      {
        q: "Which AI models do you work with?",
        a: "We're model-agnostic and work with providers such as OpenAI, Anthropic and Google, as well as open-source models where self-hosting is required. We choose based on quality, cost, latency and your data requirements, and design the system so models can be swapped later.",
      },
      {
        q: "Is our data used to train AI models?",
        a: "We configure integrations to use provider options that exclude your data from training where available, and we limit what data is sent to each model. Data handling is agreed with you before any production data is used.",
      },
      {
        q: "How do you prevent wrong or made-up answers?",
        a: "We ground answers in retrieved source material, show citations, restrict the assistant to its intended scope, and measure accuracy with evaluation sets. For high-stakes actions, a person reviews the output before it takes effect.",
      },
    ],
    cta: {
      title: "Have an AI idea you want to make real?",
      copy: "Describe the problem and the data you have. We'll assess feasibility and recommend a practical first step.",
      label: "Book a technical consultation",
    },
    related: ["ai-automation", "saas-development", "technical-consulting"],
  },

  "ai-automation": {
    slug: "ai-automation",
    name: "AI automation",
    serviceType: "Business process automation",
    metaTitle: "AI Automation Services and Business Process Automation | Dzeno Tech Nepal",
    metaDescription:
      "AI automation services that remove repetitive work: workflow automation, intelligent document processing and AI agents integrated with your existing tools.",
    h1: "Automate repetitive work with AI and smart workflows",
    intro:
      "Copying data between tools, reading documents, triaging requests: much of this work can be automated. We find the processes worth automating, then build reliable workflows that keep people in control of the decisions that matter.",
    glance: {
      deliverables: [
        "Automation opportunity assessment",
        "Automated workflows across your tools",
        "Document data extraction",
        "Dashboards and exception handling",
      ],
      engagement: "Short pilot, then rollout by process",
      firstStep: "Process discovery session",
    },
    problem: {
      title: "Skilled people stuck doing repetitive work",
      points: [
        "Data is copied by hand between email, spreadsheets, CRM and accounting",
        "Invoices, forms and contracts are read and typed in manually",
        "Requests wait in shared inboxes until someone has time to sort them",
        "Errors from manual steps cause rework and unhappy customers",
      ],
    },
    solution: {
      title: "Automation that handles the routine, and flags the rest",
      copy: "We combine workflow automation with AI where it adds value: reading unstructured documents, classifying requests and drafting responses. Clear rules decide what runs automatically and what goes to a person.",
      points: [
        "Process discovery to find high-volume, rules-based work",
        "Integrations with your email, CRM, ERP, storage and messaging tools",
        "AI document understanding with confidence checks and validation",
        "Human review queues for exceptions, with full audit history",
      ],
    },
    deliverables: [
      {
        title: "Process assessment",
        copy: "A ranked list of automation opportunities with effort and expected impact.",
      },
      {
        title: "Workflow automation",
        copy: "Event-driven workflows that move data and trigger actions across systems.",
      },
      {
        title: "Document processing",
        copy: "Extract, validate and route data from invoices, forms, receipts and contracts.",
      },
      {
        title: "Request triage",
        copy: "Classify and route incoming emails and tickets, with suggested replies.",
      },
      {
        title: "Review console",
        copy: "A simple interface for people to approve, correct and handle exceptions.",
      },
      {
        title: "Monitoring and reporting",
        copy: "Volumes, accuracy and time saved, visible in one dashboard.",
      },
    ],
    tech: [
      "Python",
      "Node.js",
      "OpenAI API",
      "Azure Document Intelligence",
      "AWS Textract",
      "n8n",
      "Zapier",
      "Make",
      "PostgreSQL",
      "Queues and webhooks",
    ],
    benefits: [
      {
        title: "Hours back every week",
        copy: "Free your team from repetitive tasks to focus on higher-value work.",
      },
      {
        title: "Fewer errors",
        copy: "Consistent processing with validation checks at every step.",
      },
      {
        title: "Faster turnaround",
        copy: "Requests and documents handled in minutes instead of days.",
      },
      {
        title: "Scale without hiring",
        copy: "Handle growing volumes without adding the same headcount.",
      },
    ],
    approach: [
      {
        title: "Discover processes",
        copy: "Map current workflows, volumes, systems and where time is lost.",
      },
      {
        title: "Pilot one workflow",
        copy: "Automate a single high-value process and measure the results.",
      },
      {
        title: "Roll out in phases",
        copy: "Extend to more processes once the pilot proves its value.",
      },
      {
        title: "Monitor and refine",
        copy: "Track accuracy and exceptions and keep improving the rules and models.",
      },
    ],
    faqs: [
      {
        q: "Which processes are good candidates for automation?",
        a: "Processes that are frequent, follow recognisable rules and involve moving or reading data are usually the best starting point, such as invoice processing, lead routing, onboarding paperwork and support triage. The assessment ranks your processes by effort and impact.",
      },
      {
        q: "Do we need to replace our existing tools?",
        a: "Usually not. Automation works on top of the tools you already use through their APIs, webhooks or integrations. We'll flag any system that can't be integrated reliably.",
      },
      {
        q: "What happens when the AI isn't sure?",
        a: "Every automated decision has a confidence threshold. Below it, the item goes to a review queue where a person checks and corrects it, and those corrections are used to improve the system over time.",
      },
    ],
    cta: {
      title: "Which process takes too much of your team's time?",
      copy: "Tell us about it. We'll suggest how much can be automated and what a pilot would look like.",
      label: "Explore AI automation",
    },
    related: ["ai-development", "custom-software-development", "devops-cloud-engineering"],
  },

  "mobile-app-development": {
    slug: "mobile-app-development",
    name: "Mobile app development",
    serviceType: "Mobile application development",
    metaTitle:
      "Mobile App Development: iOS and Android with React Native and Flutter | Dzeno Tech Nepal",
    metaDescription:
      "Cross-platform mobile app development for iOS and Android with React Native and Flutter. Design, development, backend APIs and App Store release from one team.",
    h1: "iOS and Android apps, built once and done well",
    intro:
      "We build cross-platform mobile apps with React Native and Flutter, so one team delivers a polished experience on both iOS and Android, together with the backend, admin tools and release process behind it.",
    glance: {
      deliverables: [
        "iOS and Android apps from one codebase",
        "Backend APIs and admin panel",
        "Push notifications and analytics",
        "App Store and Google Play release",
      ],
      engagement: "Fixed-scope project or dedicated team",
      firstStep: "App concept and feature review",
    },
    problem: {
      title: "Mobile projects get expensive quickly",
      points: [
        "Separate native teams for iOS and Android double cost and coordination",
        "Apps feel slow or inconsistent with platform conventions",
        "The backend and admin tools are underestimated or left until last",
        "App Store reviews and release management delay launch",
      ],
    },
    solution: {
      title: "One team, one codebase, native-quality results",
      copy: "Cross-platform frameworks let us share most of the code between iOS and Android while still using native capabilities where they matter. We deliver the full product: app, backend, admin and release pipeline.",
      points: [
        "React Native or Flutter, chosen to suit your product and team",
        "Native modules for camera, location, payments and device features",
        "Offline support and fast startup for real-world network conditions",
        "Automated builds and store submissions",
      ],
    },
    deliverables: [
      {
        title: "App design",
        copy: "Interfaces that respect iOS and Android conventions and your brand.",
      },
      {
        title: "Cross-platform app",
        copy: "A single codebase delivering both iOS and Android apps.",
      },
      {
        title: "Backend and APIs",
        copy: "Authentication, data, payments and integrations behind the app.",
      },
      { title: "Admin panel", copy: "A web console to manage users, content and orders." },
      {
        title: "Engagement features",
        copy: "Push notifications, deep links, in-app messaging and analytics.",
      },
      {
        title: "Release management",
        copy: "Store listings, review submissions, beta testing and updates.",
      },
    ],
    tech: [
      "React Native",
      "Flutter",
      "TypeScript",
      "Dart",
      "Expo",
      "Firebase",
      "Node.js",
      "PostgreSQL",
      "Fastlane",
      "Sentry",
    ],
    benefits: [
      { title: "Lower cost", copy: "One codebase and one team for both platforms." },
      { title: "Faster releases", copy: "Ship features to iOS and Android at the same time." },
      { title: "Consistent experience", copy: "The same quality and behaviour on every device." },
      { title: "Easier maintenance", copy: "Fixes and updates are made once, not twice." },
    ],
    approach: [
      {
        title: "Shape the concept",
        copy: "Define users, key journeys and the features for the first release.",
      },
      {
        title: "Design and prototype",
        copy: "Interactive prototypes tested on real devices before development.",
      },
      {
        title: "Develop and test",
        copy: "Sprints with test builds you can install and try every week.",
      },
      {
        title: "Launch and grow",
        copy: "Store release, crash monitoring and a roadmap for updates.",
      },
    ],
    faqs: [
      {
        q: "Should we choose React Native or Flutter?",
        a: "Both are proven. React Native suits teams already using React and TypeScript on the web, and makes sharing code with a web app easier. Flutter is strong for highly custom interfaces. We'll recommend one based on your product, team and long-term plans.",
      },
      {
        q: "Will a cross-platform app feel native?",
        a: "Yes, when it's built carefully. Both frameworks render native-quality interfaces, and we use platform-specific components and native modules where the experience calls for it.",
      },
      {
        q: "Do you handle App Store and Google Play submission?",
        a: "Yes. We prepare store listings, manage builds and submissions, handle review feedback and set up automated releases for future updates. Apps are published under your own developer accounts.",
      },
    ],
    cta: {
      title: "Planning a mobile app?",
      copy: "Tell us who it's for and what it needs to do. We'll recommend the right approach and a realistic plan.",
      label: "Discuss your app",
    },
    related: ["saas-development", "custom-software-development", "dedicated-development-teams"],
  },

  "dedicated-development-teams": {
    slug: "dedicated-development-teams",
    name: "Dedicated developers and teams",
    serviceType: "Dedicated software development team",
    metaTitle: "Dedicated Software Developers and Development Teams | Dzeno Tech Nepal",
    metaDescription:
      "Hire dedicated software developers or a full development team that works inside your process. Senior oversight, time-zone overlap and flexible monthly engagements.",
    h1: "Dedicated developers who work as part of your team",
    intro:
      "Need more engineering capacity without the time and cost of hiring? Our developers join your standups, work in your tools and follow your standards, with senior technical oversight from our side to keep quality high.",
    glance: {
      deliverables: [
        "Developers matched to your stack",
        "Optional tech lead and QA",
        "Daily overlap with your working hours",
        "Monthly reporting and reviews",
      ],
      engagement: "Monthly, scale up or down",
      firstStep: "Team requirements call",
    },
    problem: {
      title: "Hiring can't keep pace with the roadmap",
      points: [
        "Recruiting senior engineers takes months, and the backlog keeps growing",
        "Freelancers come and go, taking product knowledge with them",
        "Traditional outsourcing works in isolation and hands over code you don't recognise",
        "Your senior engineers spend their time on routine work",
      ],
    },
    solution: {
      title: "Capacity that feels like your own team",
      copy: "We provide developers or a complete team who integrate with how you work. They stay with your product long term, build up its context, and are backed by our engineering leadership for reviews, standards and continuity.",
      points: [
        "Developers selected for your stack, domain and seniority needs",
        "Full participation in your rituals, tools and code review",
        "Senior oversight for architecture, quality and mentoring",
        "Flexible capacity: add or reduce people as priorities change",
      ],
    },
    deliverables: [
      {
        title: "Dedicated developers",
        copy: "Front-end, back-end, full-stack, mobile or AI engineers.",
      },
      {
        title: "Complete teams",
        copy: "A tech lead, developers and QA owning a product or workstream.",
      },
      {
        title: "White-label delivery",
        copy: "Engineers working under your agency brand, for your clients.",
      },
      {
        title: "Quality assurance",
        copy: "Manual and automated testing integrated into your workflow.",
      },
      {
        title: "Maintenance and support",
        copy: "Ongoing updates, fixes and monitoring for products in production.",
      },
      {
        title: "Transparent reporting",
        copy: "Monthly reviews of progress, velocity and quality.",
      },
    ],
    tech: [
      "React",
      "Next.js",
      "Vue.js",
      "Node.js",
      "Python",
      "Java",
      ".NET",
      "PHP",
      "React Native",
      "AWS",
    ],
    benefits: [
      {
        title: "Start in weeks, not months",
        copy: "Skip the long hiring cycle and get delivery moving.",
      },
      { title: "Continuity", copy: "The same people stay on your product and build deep context." },
      { title: "Flexibility", copy: "Scale the team with your roadmap and budget." },
      {
        title: "Cost-effective expertise",
        copy: "Senior engineering capability at a sustainable cost.",
      },
    ],
    approach: [
      {
        title: "Define the need",
        copy: "Skills, seniority, working hours, tools and goals for the role.",
      },
      {
        title: "Match the team",
        copy: "We propose engineers and you interview them before they start.",
      },
      { title: "Onboard", copy: "Access, context and a first set of tasks in the first weeks." },
      {
        title: "Review and adapt",
        copy: "Regular check-ins to adjust capacity, roles and priorities.",
      },
    ],
    faqs: [
      {
        q: "How closely do your developers work with our team?",
        a: "As closely as your own engineers. They join your standups and planning, work in your repositories and project tools, and follow your coding standards and review process. We agree a daily overlap window with your time zone.",
      },
      {
        q: "Can we interview developers before they start?",
        a: "Yes. We share profiles of engineers who match your requirements, and you can interview them before deciding. If someone isn't the right fit, we'll propose a replacement.",
      },
      {
        q: "Do you work with agencies as a white-label partner?",
        a: "Yes. We can deliver under your brand and within your process, so you can take on more client work without hiring, while you keep the client relationship.",
      },
    ],
    cta: {
      title: "Need more engineering capacity?",
      copy: "Tell us about your stack, team and roadmap. We'll propose developers or a team that fits.",
      label: "Talk to our engineering team",
    },
    related: ["technical-consulting", "devops-cloud-engineering", "saas-development"],
  },

  "devops-cloud-engineering": {
    slug: "devops-cloud-engineering",
    name: "DevOps and cloud engineering",
    serviceType: "DevOps consulting and cloud infrastructure",
    metaTitle: "DevOps Consulting and Cloud Engineering Services | Dzeno Tech Nepal",
    metaDescription:
      "DevOps consulting and cloud engineering on AWS, Azure and Google Cloud: CI/CD pipelines, infrastructure as code, containers, monitoring and cost optimization.",
    h1: "Reliable releases and cloud infrastructure you can trust",
    intro:
      "We automate how your software is built, tested and deployed, and run it on secure, cost-aware cloud infrastructure, so releasing is routine, outages are rare and costs are visible.",
    glance: {
      deliverables: [
        "CI/CD pipelines",
        "Infrastructure as code",
        "Monitoring, alerting and logging",
        "Security and cost review",
      ],
      engagement: "Project, then ongoing support",
      firstStep: "Infrastructure and pipeline audit",
    },
    problem: {
      title: "When releases are risky and infrastructure is a mystery",
      points: [
        "Deployments are manual, infrequent and stressful",
        "Production was configured by hand and no one is sure how",
        "Issues are found by customers before the team notices",
        "The cloud bill keeps rising without a clear reason",
      ],
    },
    solution: {
      title: "Automated, observable and documented",
      copy: "We put your infrastructure into code, automate the path from commit to production, and add the monitoring that tells you about problems first. Everything is documented so your team understands and owns it.",
      points: [
        "Pipelines that build, test and deploy on every change",
        "Terraform-managed environments that can be recreated reliably",
        "Containers and orchestration where they genuinely help",
        "Dashboards, alerts and runbooks for production issues",
      ],
    },
    deliverables: [
      {
        title: "CI/CD pipelines",
        copy: "Automated builds, tests, security scans and deployments.",
      },
      {
        title: "Infrastructure as code",
        copy: "Reproducible environments defined in Terraform or similar tools.",
      },
      { title: "Containers", copy: "Docker images and Kubernetes or managed container services." },
      { title: "Observability", copy: "Metrics, logs, tracing and alerting with clear ownership." },
      {
        title: "Security hardening",
        copy: "Least-privilege access, secrets management and network controls.",
      },
      {
        title: "Cost optimization",
        copy: "Right-sizing, reserved capacity and clean-up of unused resources.",
      },
    ],
    tech: [
      "AWS",
      "Azure",
      "Google Cloud",
      "Terraform",
      "Docker",
      "Kubernetes",
      "GitHub Actions",
      "GitLab CI",
      "Prometheus",
      "Grafana",
    ],
    benefits: [
      {
        title: "Release with confidence",
        copy: "Small, frequent, automated deployments with easy rollback.",
      },
      { title: "Fewer outages", copy: "Problems detected and resolved before customers notice." },
      { title: "Lower cloud costs", copy: "Pay for what you use, with spending you can explain." },
      {
        title: "Less key-person risk",
        copy: "Infrastructure documented in code, not in one person's head.",
      },
    ],
    approach: [
      { title: "Audit", copy: "Review current infrastructure, pipelines, security and costs." },
      { title: "Plan", copy: "Prioritize improvements by risk and impact, with a clear roadmap." },
      {
        title: "Implement",
        copy: "Automate pipelines and codify infrastructure step by step, without downtime.",
      },
      { title: "Operate", copy: "Hand over with runbooks, or continue with ongoing support." },
    ],
    faqs: [
      {
        q: "Which cloud providers do you work with?",
        a: "We work with AWS, Microsoft Azure and Google Cloud, and with platforms such as Vercel for front-end hosting. We'll recommend what fits your workload, existing contracts and team skills rather than pushing a single provider.",
      },
      {
        q: "Do we need Kubernetes?",
        a: "Not always. Kubernetes is valuable for complex, multi-service systems, but many products run more simply and cheaply on managed services. We recommend the simplest setup that meets your reliability and scaling needs.",
      },
      {
        q: "Can you improve our existing setup without downtime?",
        a: "Yes. We introduce changes gradually, for example by codifying existing resources and running new pipelines alongside the old ones, so production keeps running throughout.",
      },
    ],
    cta: {
      title: "Want releases to be routine?",
      copy: "Tell us about your current setup and pain points. We'll start with an audit and a prioritized plan.",
      label: "Request an infrastructure review",
    },
    related: ["technical-consulting", "dedicated-development-teams", "custom-software-development"],
  },

  "technical-consulting": {
    slug: "technical-consulting",
    name: "IT consultancy and services",
    serviceType: "IT consulting and IT services",
    metaTitle: "IT Consultancy, Cloud Solutions, Integrations and IT Support | Dzeno Tech Nepal",
    metaDescription:
      "IT consultancy and services: technical consulting, cloud solutions, system integrations, software architecture and ongoing IT support from experienced engineers.",
    h1: "IT advice and support you can rely on",
    intro:
      "Choosing technology, moving to the cloud, connecting systems or keeping them running: decisions like these are expensive to get wrong. We give you experienced, independent advice, then help put it into practice.",
    glance: {
      deliverables: [
        "Technical consulting and architecture review",
        "Cloud solutions and migration",
        "System integrations",
        "Ongoing IT support",
      ],
      engagement: "Fixed-scope assessment or advisory retainer",
      firstStep: "Consultation to define the question",
    },
    problem: {
      title: "Big technical decisions, without the right input",
      points: [
        "There's no senior technical voice to challenge plans and estimates",
        "The system struggles as usage grows, and it's unclear why",
        "Legacy software is risky to change and hard to hire for",
        "You can't tell whether a vendor's code and estimates are sound",
      ],
    },
    solution: {
      title: "Clear, independent advice you can act on",
      copy: "We review your systems, code and plans in depth, then explain the findings in business terms: what the risks are, what they'll cost if ignored, and the options for addressing them.",
      points: [
        "Hands-on review of code, architecture and infrastructure",
        "Recommendations ranked by risk, impact and effort",
        "Architecture designs and decision records for new systems",
        "Step-by-step modernization plans that avoid big-bang rewrites",
      ],
    },
    deliverables: [
      {
        title: "Architecture review",
        copy: "Assessment of scalability, reliability and maintainability, with recommendations.",
      },
      {
        title: "Technology selection",
        copy: "Objective comparison of frameworks, platforms and vendors.",
      },
      {
        title: "Modernization roadmap",
        copy: "A phased plan to move legacy systems to a modern stack.",
      },
      {
        title: "Cloud solutions",
        copy: "Plan, migrate and run your systems on AWS, Azure or Google Cloud.",
      },
      {
        title: "Integrations",
        copy: "Connect business tools so data flows without manual copying.",
      },
      {
        title: "IT support",
        copy: "Monitoring, updates, fixes and help when something stops working.",
      },
    ],
    tech: [
      "AWS",
      "Microsoft Azure",
      "Google Cloud",
      "Microsoft 365",
      "Google Workspace",
      "System design",
      "Security reviews",
      "Performance profiling",
    ],
    benefits: [
      {
        title: "Avoid costly mistakes",
        copy: "Catch architectural and vendor risks before they become expensive.",
      },
      {
        title: "Clarity for decisions",
        copy: "Findings explained in plain language, with clear options.",
      },
      {
        title: "A realistic plan",
        copy: "Prioritized next steps with effort estimates you can budget for.",
      },
      {
        title: "Confidence with investors",
        copy: "Independent assessment that supports technical due diligence.",
      },
    ],
    approach: [
      {
        title: "Frame the question",
        copy: "Agree what decision you need to make and what a good outcome looks like.",
      },
      {
        title: "Investigate",
        copy: "Interviews, code and infrastructure reviews, and data gathering.",
      },
      {
        title: "Recommend",
        copy: "A written report with findings, options and a recommended plan.",
      },
      {
        title: "Support delivery",
        copy: "Optional help implementing the plan, or reviewing a vendor who does.",
      },
    ],
    faqs: [
      {
        q: "How long does a technical assessment take?",
        a: "Most focused assessments take one to three weeks depending on the size of the system and the questions you need answered. We agree the scope and timeline up front.",
      },
      {
        q: "Can you review work delivered by another vendor?",
        a: "Yes. We provide an independent review of code quality, architecture, security and estimates, and explain the findings in a way that helps you make decisions with your vendor.",
      },
      {
        q: "Do you provide ongoing IT support?",
        a: "Yes. We can monitor, update and fix the systems and software we build or take over, on a monthly support plan with agreed response times.",
      },
      {
        q: "Do you also implement the recommendations?",
        a: "We can. Some clients take the plan to their own team; others ask us to deliver it through a project or a dedicated team. The advice is the same either way.",
      },
    ],
    cta: {
      title: "Need IT advice or support?",
      copy: "Tell us what you're deciding or what needs fixing. We'll suggest how we can help and what it involves.",
      label: "Book a consultation",
    },
    related: ["devops-cloud-engineering", "custom-software-development", "ai-development"],
  },
};
