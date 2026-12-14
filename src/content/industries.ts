import type { ServiceSlug } from "./site";

/**
 * Industry content. Describes how our services apply to each sector —
 * it intentionally makes no claims of certifications, compliance
 * accreditation or prior clients in any industry.
 */
export interface Industry {
  id: string;
  name: string;
  intro: string;
  challenges: string[];
  solutions: string[];
  services: ServiceSlug[];
}

export const industries: Industry[] = [
  {
    id: "saas",
    name: "SaaS and technology",
    intro:
      "Product companies need to ship features quickly without letting quality, security or infrastructure costs slip as they grow.",
    challenges: [
      "Roadmaps that outpace the in-house engineering team",
      "Technical debt slowing down every new release",
      "Adding AI features customers now expect",
    ],
    solutions: [
      "MVPs and new product modules",
      "Dedicated developers who join your sprints",
      "AI assistants, search and automation inside your product",
      "CI/CD, observability and cloud cost reviews",
    ],
    services: ["saas-development", "dedicated-development-teams", "ai-development"],
  },
  {
    id: "healthtech",
    name: "Healthcare technology",
    intro:
      "Digital health products must be easy for patients and clinicians to use while handling sensitive data with great care.",
    challenges: [
      "Clinicians and patients with very different needs from the same product",
      "Strict expectations for privacy and data protection",
      "Integrating with existing scheduling and record systems",
    ],
    solutions: [
      "Patient portals, booking and telehealth experiences",
      "Clinician dashboards and internal tools",
      "Secure APIs and integrations with existing systems",
      "Document processing for referrals and forms",
    ],
    services: ["custom-software-development", "mobile-app-development", "ai-automation"],
  },
  {
    id: "fintech",
    name: "FinTech",
    intro:
      "Financial products depend on accuracy, auditability and security, and on user experiences that earn trust.",
    challenges: [
      "Complex calculations and reconciliation that must always be right",
      "Audit trails and access controls for every action",
      "Integrating payment providers, banking APIs and KYC services",
    ],
    solutions: [
      "Customer dashboards, onboarding and account management",
      "Payment and banking integrations",
      "Back-office tools with roles and audit logging",
      "Automated document and transaction processing",
    ],
    services: ["custom-software-development", "ai-automation", "devops-cloud-engineering"],
  },
  {
    id: "edtech",
    name: "Education technology",
    intro:
      "Learning platforms need to engage learners, support educators and scale smoothly through peak periods like enrolment and exams.",
    challenges: [
      "Engaging learners across web and mobile",
      "Content and course management that educators can run themselves",
      "Traffic spikes at enrolment and assessment times",
    ],
    solutions: [
      "Learning platforms and course management systems",
      "Mobile learning apps with offline access",
      "AI tutors and feedback grounded in course material",
      "Analytics on learner progress and engagement",
    ],
    services: ["saas-development", "mobile-app-development", "ai-development"],
  },
  {
    id: "ecommerce",
    name: "E-commerce",
    intro:
      "Online retailers compete on speed, convenience and personalization, and rely on many systems working together behind the scenes.",
    challenges: [
      "Slow storefronts that lose customers on mobile",
      "Orders, inventory and fulfilment spread across disconnected tools",
      "Customer service volume growing faster than the team",
    ],
    solutions: [
      "Fast custom storefronts and headless commerce",
      "Inventory, order and fulfilment integrations",
      "AI-powered product search and recommendations",
      "Support automation for order and returns questions",
    ],
    services: ["custom-software-development", "ai-automation", "devops-cloud-engineering"],
  },
  {
    id: "hospitality-travel",
    name: "Hospitality and travel",
    intro:
      "Restaurants, venues and travel businesses win customers online, so discovery, booking and payments have to work smoothly on every device.",
    challenges: [
      "Bookings and enquiries spread across phone, email and messaging apps",
      "Menus, tours and prices that staff can't update without a developer",
      "Marketing across several social channels taking hours each week",
    ],
    solutions: [
      "Marketplaces and booking platforms with online payments",
      "Admin panels so staff manage menus, tours and content themselves",
      "Subscription billing for multi-venue or multi-tenant platforms",
      "Social publishing and analytics from one dashboard",
    ],
    services: ["saas-development", "custom-software-development", "devops-cloud-engineering"],
  },
  {
    id: "logistics",
    name: "Logistics",
    intro:
      "Logistics runs on timely, accurate information shared between dispatchers, drivers, partners and customers.",
    challenges: [
      "Limited visibility of shipments across carriers",
      "Manual dispatch, paperwork and status updates",
      "Customers asking where their delivery is",
    ],
    solutions: [
      "Operations dashboards and shipment tracking",
      "Driver and field apps with offline support",
      "Carrier and partner API integrations",
      "Automated alerts and customer notifications",
    ],
    services: ["custom-software-development", "mobile-app-development", "ai-automation"],
  },
  {
    id: "professional-services",
    name: "Professional services",
    intro:
      "Consultancies, agencies and service firms spend a large share of their time on proposals, documents and coordination.",
    challenges: [
      "Hours lost to repetitive document work",
      "Client information scattered across email and files",
      "Agencies needing extra delivery capacity for client projects",
    ],
    solutions: [
      "Client portals and project tracking tools",
      "AI drafting, summarization and knowledge search",
      "Workflow automation across CRM, email and files",
      "White-label engineering for agencies",
    ],
    services: ["ai-automation", "dedicated-development-teams", "custom-software-development"],
  },
  {
    id: "operations",
    name: "Business operations",
    intro:
      "Every growing business eventually outgrows spreadsheets and manual processes in finance, HR, sales and operations.",
    challenges: [
      "Data re-entered across several systems",
      "Approvals and hand-offs that stall in inboxes",
      "Reports that take days to compile",
    ],
    solutions: [
      "Internal tools tailored to your processes",
      "Automated workflows between existing systems",
      "Invoice, form and contract data extraction",
      "Reporting dashboards with live data",
    ],
    services: ["ai-automation", "custom-software-development", "technical-consulting"],
  },
];
