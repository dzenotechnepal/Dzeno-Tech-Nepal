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
  /** General enquiries on the company domain */
  infoEmail: "info@dzenotechnepal.com.np",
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
  | "website-development"
  | "custom-software-development"
  | "mobile-app-development"
  | "ecommerce-development"
  | "saas-development"
  | "technical-consulting"
  | "digital-marketing-seo"
  | "devops-cloud-engineering"
  | "dedicated-development-teams"
  | "ai-development"
  | "ai-automation";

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

/**
 * Order matters: websites, custom software and mobile apps are the services
 * we lead with, so they come first everywhere services are listed.
 */
export const serviceCategories: ServiceCategory[] = [
  {
    id: "product",
    name: "Websites, software and apps",
    summary:
      "Business websites, custom software, mobile apps and online stores, designed, built and launched by one team.",
    items: [
      {
        name: "Website development",
        desc: "Business and corporate websites, landing pages and web applications.",
        slug: "website-development",
      },
      {
        name: "Custom software development",
        desc: "Business management systems, CRM, ERP, automation and custom platforms.",
        slug: "custom-software-development",
      },
      {
        name: "Mobile app development",
        desc: "Android and iOS apps, built from one codebase by one team.",
        slug: "mobile-app-development",
      },
      {
        name: "E-commerce development",
        desc: "Online stores with payment integrations and inventory management.",
        slug: "ecommerce-development",
      },
      {
        name: "SaaS and MVP development",
        desc: "A focused first release, then a multi-tenant product built to scale.",
        slug: "saas-development",
      },
      {
        name: "API development and integration",
        desc: "Secure APIs and integrations that connect your systems, partners and data.",
        slug: "custom-software-development",
      },
    ],
  },
  {
    id: "partnership",
    name: "IT services and growth",
    summary:
      "IT consultancy, cloud, integrations, digital marketing and engineering support around the software you run.",
    items: [
      {
        name: "IT consultancy",
        desc: "Independent advice on technology choices, risks, estimates and roadmaps.",
        slug: "technical-consulting",
      },
      {
        name: "Digital marketing and SEO",
        desc: "Search engine optimization, online visibility and digital campaigns.",
        slug: "digital-marketing-seo",
      },
      {
        name: "Cloud solutions",
        desc: "Secure, cost-aware infrastructure on AWS, Azure or Google Cloud.",
        slug: "devops-cloud-engineering",
      },
      {
        name: "Integrations and IT support",
        desc: "Connect your tools and keep your systems running smoothly.",
        slug: "technical-consulting",
      },
      {
        name: "DevOps engineering",
        desc: "Automated builds, tests and deployments so releases are routine, not risky.",
        slug: "devops-cloud-engineering",
      },
      {
        name: "Dedicated developers and teams",
        desc: "Experienced developers who join your team and work in your process.",
        slug: "dedicated-development-teams",
      },
      {
        name: "Ongoing maintenance and support",
        desc: "Monitoring, updates, fixes and improvements after launch.",
        slug: "dedicated-development-teams",
      },
    ],
  },
  {
    id: "ai",
    name: "AI and automation",
    summary:
      "Practical AI that removes manual work: assistants, retrieval over your own data, and automated workflows in the tools you already use.",
    items: [
      {
        name: "AI application development",
        desc: "Products and features powered by large language models, built for production.",
        slug: "ai-development",
      },
      {
        name: "AI agents and RAG systems",
        desc: "Agents and answers grounded in your own documents and data.",
        slug: "ai-development",
      },
      {
        name: "Business process automation",
        desc: "Remove repetitive manual steps between the tools your team uses every day.",
        slug: "ai-automation",
      },
      {
        name: "Intelligent document processing",
        desc: "Extract and validate data from invoices, forms and contracts automatically.",
        slug: "ai-automation",
      },
    ],
  },
];

/** Short labels for menus, in the order we want to advertise them */
export const servicePages: {
  slug: ServiceSlug;
  name: string;
  blurb: string;
  category: CategoryId;
  /** One of the three services we lead with */
  core?: boolean;
}[] = [
  {
    slug: "website-development",
    name: "Website development",
    blurb: "Business websites, landing pages and web apps",
    category: "product",
    core: true,
  },
  {
    slug: "custom-software-development",
    name: "Custom software",
    blurb: "Business systems, CRM, ERP and automation",
    category: "product",
    core: true,
  },
  {
    slug: "mobile-app-development",
    name: "Mobile apps",
    blurb: "Android and iOS applications",
    category: "product",
    core: true,
  },
  {
    slug: "ecommerce-development",
    name: "E-commerce",
    blurb: "Online stores, payments and inventory",
    category: "product",
  },
  {
    slug: "digital-marketing-seo",
    name: "Digital marketing and SEO",
    blurb: "Search visibility and online campaigns",
    category: "partnership",
  },
  {
    slug: "technical-consulting",
    name: "IT consultancy",
    blurb: "Consulting, integrations and IT support",
    category: "partnership",
  },
  {
    slug: "saas-development",
    name: "SaaS and MVPs",
    blurb: "From first version to scale",
    category: "product",
  },
  {
    slug: "devops-cloud-engineering",
    name: "Cloud and DevOps",
    blurb: "Cloud solutions, CI/CD and reliability",
    category: "partnership",
  },
  {
    slug: "dedicated-development-teams",
    name: "Dedicated teams",
    blurb: "Developers who join your team",
    category: "partnership",
  },
  {
    slug: "ai-development",
    name: "AI development",
    blurb: "AI apps, agents and RAG",
    category: "ai",
  },
  {
    slug: "ai-automation",
    name: "AI automation",
    blurb: "Workflows and document processing",
    category: "ai",
  },
];

export const mainNav = [
  { to: "/services", label: "Services" },
  { to: "/industries", label: "Industries" },
  { to: "/case-studies", label: "Work" },
  { to: "/engagement-models", label: "Engagement" },
  { to: "/about", label: "About" },
] as const;
