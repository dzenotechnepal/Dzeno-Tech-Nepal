/**
 * Single source of truth for site-wide content: company facts, navigation,
 * and the service catalogue. Pages read from here so copy can change
 * without touching layout code.
 *
 * Anything marked PLACEHOLDER must be confirmed by Dzeno Tech before launch.
 */

export const SITE_URL = "https://dzenotechnepal.com.np";

/** The separate company admin app (inquiries, applications, HR) */
export const ADMIN_URL =
  (import.meta.env?.["VITE_ADMIN_URL"] as string | undefined) ||
  "https://admin.dzenotechnepal.com.np";

export const company = {
  name: "Dzeno Tech Nepal",
  legalName: "Dzeno Tech Nepal Pvt. Ltd.",
  tagline: "Your technology partner. From idea to production.",
  email: "dzenotechnepal77@gmail.com",
  phone: "+977 974-4621447",
  phoneHref: "tel:+9779744621447",
  location: "Kathmandu, Nepal",
  timezone: "Nepal Time (UTC+5:45)",
  socials: [
    { name: "LinkedIn", url: "https://www.linkedin.com/company/dzeno-tech-nepal/" },
    { name: "GitHub", url: "https://github.com/dzenotechnepal" },
    { name: "GitLab", url: "https://gitlab.com/dzenotechnepal" },
    { name: "Facebook", url: "https://www.facebook.com/profile.php?id=61594519552480" },
    { name: "Instagram", url: "https://www.instagram.com/dzenotechnepal" },
    { name: "TikTok", url: "https://www.tiktok.com/@dzenotechnepal" },
  ],
} as const;

/** Slugs of the dedicated service pages under /services/$slug */
export type ServiceSlug =
  | "custom-software-development"
  | "saas-development"
  | "ai-development"
  | "ai-automation"
  | "mobile-app-development"
  | "dedicated-development-teams"
  | "devops-cloud-engineering"
  | "technical-consulting";

export type CategoryId = "product" | "ai" | "partnership";

export interface ServiceItem {
  name: string;
  /** One-line description: the problem it solves and what we deliver */
  desc: string;
  /** Dedicated page that covers this service */
  slug: ServiceSlug;
}

export interface ServiceCategory {
  id: CategoryId;
  name: string;
  summary: string;
  items: ServiceItem[];
}

export const serviceCategories: ServiceCategory[] = [
  {
    id: "product",
    name: "Product engineering",
    summary:
      "Web, SaaS and mobile products designed, built and shipped to production — with the architecture to keep growing.",
    items: [
      {
        name: "Custom software development",
        desc: "Software built around your workflows when off-the-shelf tools no longer fit.",
        slug: "custom-software-development",
      },
      {
        name: "SaaS application development",
        desc: "Multi-tenant products with subscriptions, roles and the architecture to scale.",
        slug: "saas-development",
      },
      {
        name: "Web application development",
        desc: "Fast, accessible web apps, portals and dashboards your users enjoy using.",
        slug: "custom-software-development",
      },
      {
        name: "Mobile app development",
        desc: "Cross-platform iOS and Android apps that share one codebase and one team.",
        slug: "mobile-app-development",
      },
      {
        name: "API development and integration",
        desc: "Secure APIs and integrations that connect your systems, partners and data.",
        slug: "custom-software-development",
      },
      {
        name: "MVP development",
        desc: "A focused first release to validate the idea with real users, quickly.",
        slug: "saas-development",
      },
      {
        name: "Enterprise software solutions",
        desc: "Internal platforms with permissions, audit trails and integrations to existing systems.",
        slug: "custom-software-development",
      },
    ],
  },
  {
    id: "ai",
    name: "AI and automation",
    summary:
      "Practical AI that removes manual work: agents, retrieval over your own data, and automated workflows wired into the tools you already use.",
    items: [
      {
        name: "AI application development",
        desc: "Products and features powered by large language models, built for production.",
        slug: "ai-development",
      },
      {
        name: "AI agent development",
        desc: "Agents that complete multi-step tasks using your tools, with human approval where it matters.",
        slug: "ai-development",
      },
      {
        name: "LLM integration",
        desc: "Add summarization, search, classification and drafting to the software you already have.",
        slug: "ai-development",
      },
      {
        name: "RAG systems",
        desc: "Accurate answers grounded in your own documents and data, with sources.",
        slug: "ai-development",
      },
      {
        name: "Business process automation",
        desc: "Remove repetitive manual steps between the tools your team uses every day.",
        slug: "ai-automation",
      },
      {
        name: "AI-powered workflow automation",
        desc: "Workflows that read, decide and route work, with people reviewing the exceptions.",
        slug: "ai-automation",
      },
      {
        name: "Intelligent document processing",
        desc: "Extract and validate data from invoices, forms and contracts automatically.",
        slug: "ai-automation",
      },
      {
        name: "Third-party AI integrations",
        desc: "Connect OpenAI, Anthropic, Google and other AI services safely and cost-effectively.",
        slug: "ai-development",
      },
    ],
  },
  {
    id: "partnership",
    name: "Engineering partnerships",
    summary:
      "Senior engineering capacity when you need it — dedicated developers, architecture guidance, DevOps and long-term support.",
    items: [
      {
        name: "Dedicated developers",
        desc: "Experienced developers who join your team and work in your process.",
        slug: "dedicated-development-teams",
      },
      {
        name: "Dedicated engineering teams",
        desc: "A self-managing team with a tech lead, owning a product or workstream end to end.",
        slug: "dedicated-development-teams",
      },
      {
        name: "Technical consulting",
        desc: "Independent advice on technology choices, risks, estimates and roadmaps.",
        slug: "technical-consulting",
      },
      {
        name: "Software architecture",
        desc: "Architecture that fits your scale, budget and team, documented and reviewed.",
        slug: "technical-consulting",
      },
      {
        name: "DevOps engineering",
        desc: "Automated builds, tests and deployments so releases are routine, not risky.",
        slug: "devops-cloud-engineering",
      },
      {
        name: "Cloud infrastructure",
        desc: "Secure, cost-aware infrastructure on AWS, Azure or Google Cloud, defined as code.",
        slug: "devops-cloud-engineering",
      },
      {
        name: "Application modernization",
        desc: "Move legacy systems to a maintainable stack step by step, without a risky big-bang rewrite.",
        slug: "technical-consulting",
      },
      {
        name: "Ongoing maintenance and support",
        desc: "Monitoring, updates, fixes and improvements after launch.",
        slug: "dedicated-development-teams",
      },
    ],
  },
];

/** Short labels for the navigation menu, one per dedicated service page */
export const servicePages: {
  slug: ServiceSlug;
  name: string;
  blurb: string;
  category: CategoryId;
}[] = [
  {
    slug: "custom-software-development",
    name: "Custom software",
    blurb: "Web apps, APIs and business systems",
    category: "product",
  },
  {
    slug: "saas-development",
    name: "SaaS and MVPs",
    blurb: "From first version to scale",
    category: "product",
  },
  {
    slug: "mobile-app-development",
    name: "Mobile apps",
    blurb: "iOS and Android, one codebase",
    category: "product",
  },
  {
    slug: "ai-development",
    name: "AI development",
    blurb: "LLM apps, agents and RAG",
    category: "ai",
  },
  {
    slug: "ai-automation",
    name: "AI automation",
    blurb: "Workflows and document processing",
    category: "ai",
  },
  {
    slug: "dedicated-development-teams",
    name: "Dedicated teams",
    blurb: "Developers who join your team",
    category: "partnership",
  },
  {
    slug: "devops-cloud-engineering",
    name: "DevOps and cloud",
    blurb: "CI/CD, infrastructure, reliability",
    category: "partnership",
  },
  {
    slug: "technical-consulting",
    name: "Technical consulting",
    blurb: "Architecture and modernization",
    category: "partnership",
  },
];

export const mainNav = [
  { to: "/services", label: "Services" },
  { to: "/industries", label: "Industries" },
  { to: "/case-studies", label: "Work" },
  { to: "/engagement-models", label: "Engagement" },
  { to: "/about", label: "About" },
] as const;
