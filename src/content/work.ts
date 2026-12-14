import type { CategoryId, ServiceSlug } from "./site";

/**
 * Work shown on the site.
 *
 * - Client projects (`demo: false`) are real, completed engagements. Only
 *   state facts the team has confirmed; never add metrics that weren't measured.
 * - Demonstration projects (`demo: true`) are NOT client work and are always
 *   displayed with the "Demonstration project" label.
 */

export type MockKind = "chat" | "dashboard" | "mobile" | "documents" | "marketplace" | "travel";

export interface Project {
  id: string;
  demo: boolean;
  title: string;
  /** Client name, for client projects only (with the client's permission) */
  client?: string;
  /** Public URL of the live product, if it can be shared */
  url?: string;
  /** Link text when the URL itself shouldn't be shown (e.g. a bare IP) */
  urlLabel?: string;
  /** e.g. "B2B2C SaaS marketplace" */
  projectType?: string;
  market?: string;
  category: CategoryId;
  industry: string;
  context: string;
  problem: string;
  solution: string;
  /** Demo: technical approach. Client: what we delivered. */
  approach: string[];
  /** Notable product features (client projects) */
  features?: string[];
  stack: string[];
  outcome: string;
  mock: MockKind;
  service: ServiceSlug;
}

export const projects: Project[] = [
  {
    id: "ieats",
    demo: false,
    client: "iEats",
    url: "http://51.21.230.83/",
    urlLabel: "Visit the live iEats platform",
    title: "iEats: restaurant discovery, booking and ordering SaaS",
    category: "product",
    industry: "Hospitality and food-tech",
    projectType: "B2B2C SaaS marketplace",
    market: "Australia",
    context:
      "iEats is a cloud-based restaurant marketplace and venue-management platform for the Australian hospitality market, connecting customers, venue owners and the platform team in one product.",
    problem:
      "Restaurants and venues needed a single place to run their online presence, including menus, table bookings, orders, deals and advertising, while customers needed one marketplace to discover venues, book tables and order food.",
    solution:
      "A multi-tenant SaaS platform with a customer web app, a self-service venue portal and an admin dashboard. Venues subscribe to tiered plans (Basic, Bronze, Silver, Gold), with each tier unlocking more features and billing handled through Stripe.",
    approach: [
      "End-to-end product build: system architecture, backend API, three web applications and the admin tools",
      "Subscription and payments engine with tiered plans and automated recurring billing",
      "Secure authentication with JWT, email and phone verification, role-based access and validated file uploads",
      "AWS infrastructure automated with Terraform and Ansible, deployed as Docker containers through GitLab CI/CD",
      "Media pipeline on Amazon S3 with CloudFront CDN delivery",
      "13 scheduled background jobs for billing, booking charges, reminders and housekeeping",
    ],
    features: [
      "Restaurant search by cuisine, location and rating, with map-based address lookup",
      "Table booking with time slots and per-head reservation charges",
      "Food ordering for dine-in, takeaway and delivery, with deals and promo codes",
      "Venue portal for menus, bookings, orders, delivery-zone pricing and banner ads",
      "Admin analytics for revenue, orders, top cuisines and customer and venue growth",
      "Bulk venue import, plan, fee and GST management, CMS pages and email campaigns",
      "Transactional email, Twilio SMS/OTP and Mailchimp audience sync",
    ],
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Node.js + Express 5",
      "Sequelize",
      "MariaDB",
      "Redis",
      "Stripe",
      "Twilio",
      "AWS (EC2, S3, CloudFront)",
      "Docker",
      "Terraform",
      "Ansible",
      "GitLab CI/CD",
      "Turborepo",
    ],
    outcome:
      "A complete three-sided platform, from architecture to cloud infrastructure, that lets venues run their online business on a monthly subscription while customers discover, book and order in one place.",
    mock: "marketplace",
    service: "saas-development",
  },
  {
    id: "prayosha-trip-nepal",
    demo: false,
    client: "Prayosha Trip Nepal",
    url: "https://prayoshatripnepal.com",
    title: "Prayosha Trip Nepal: travel website and admin platform",
    category: "product",
    industry: "Travel and tourism",
    projectType: "Custom website, admin panel (CMS) and backend API",
    market: "Nepal and India",
    context:
      "Prayosha Trip Nepal is a travel agency in Kathmandu and Ahmedabad offering pilgrimage and trekking tours, including Kailash Mansarovar, Muktinath, Lumbini, Mustang and Manang.",
    problem:
      "The agency needed to present its tours online, take enquiries and bookings, and let staff manage content and social media themselves, without relying on a developer for every change.",
    solution:
      "A fast, SEO-friendly tour website, a private admin panel for trips, bookings and content, and a secure backend API connecting the database, email, WhatsApp, cloud media storage and social platforms.",
    approach: [
      "End-to-end delivery: planning, UI/UX design, front-end and back-end development",
      "Custom admin panel so staff manage trips, bookings and content without a developer",
      "Social Composer to publish one post to Instagram, Facebook, TikTok and YouTube",
      "Social Analytics dashboard combining Meta, TikTok and YouTube statistics",
      "Media moved from server storage to Cloudinary for fast global delivery",
      "One-command build and release to cPanel, plus ongoing support",
    ],
    features: [
      "Tour packages with itinerary, inclusions, Nepali, Indian and international pricing, cancellation policy and FAQs",
      "Booking and contact forms that send email notifications and open a pre-filled WhatsApp chat",
      "Destination pages, travel blog, gallery, Google reviews and registration certificates",
      "Offline fallback so pages still load if the API is unavailable",
      "Admin management of trips, bookings, enquiries, blogs, banners, popups and media",
      "Branded email to one or many customers, and Google review QR codes",
    ],
    stack: [
      "Next.js 14",
      "React",
      "Bootstrap 5",
      "Vite",
      "NestJS 10",
      "TypeScript",
      "TypeORM",
      "MySQL",
      "Cloudinary",
      "Meta Graph API",
      "TikTok API",
      "YouTube Data API",
    ],
    outcome:
      "A live travel website and in-house admin platform that lets the agency publish tours, handle enquiries and manage social media from one place.",
    mock: "travel",
    service: "custom-software-development",
  },
  {
    id: "ai-support-assistant",
    demo: true,
    title: "AI support assistant for a SaaS help desk",
    category: "ai",
    industry: "SaaS and technology",
    context:
      "A B2B SaaS company with a growing customer base and a small support team that answers the same product questions every day.",
    problem:
      "Response times are slipping, documentation is spread across a help center, internal wiki and release notes, and new support staff take weeks to ramp up.",
    solution:
      "An assistant embedded in the help widget that answers from the company's own documentation, cites its sources, and hands complex conversations to a human with a summary.",
    approach: [
      "Ingestion pipeline that syncs help center, wiki and release notes into a vector index nightly",
      "Retrieval with re-ranking, and answers restricted to retrieved content with citations",
      "Confidence threshold and keyword rules that route billing and account issues to people",
      "Evaluation set of real past tickets to measure answer accuracy before each release",
    ],
    stack: ["Python", "FastAPI", "OpenAI API", "PostgreSQL + pgvector", "React"],
    outcome:
      "Designed so routine questions are answered instantly with sources, while the support team focuses on complex cases, with accuracy tracked on every release.",
    mock: "chat",
    service: "ai-development",
  },
  {
    id: "logistics-operations-dashboard",
    demo: true,
    title: "Operations dashboard for a logistics business",
    category: "product",
    industry: "Logistics",
    context:
      "A regional logistics company coordinating shipments across several carriers, with order data in spreadsheets and status updates arriving by email.",
    problem:
      "Managers can't see delays until customers complain, and compiling a weekly performance report takes a full day of manual work.",
    solution:
      "A web dashboard that pulls order and carrier tracking data into one place, flags at-risk shipments automatically, and sends a daily summary to the operations team.",
    approach: [
      "Carrier API integrations with a scheduled sync and webhook updates where available",
      "Rules engine that classifies shipments as on time, at risk or delayed",
      "Role-based views for managers, dispatchers and customer service",
      "Automated daily email summary and exportable weekly reports",
    ],
    stack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "AWS"],
    outcome:
      "Designed to give managers same-day visibility of delays and replace the manual weekly report with an automated one.",
    mock: "dashboard",
    service: "custom-software-development",
  },
  {
    id: "field-service-mobile-app",
    demo: true,
    title: "Field service app for technicians",
    category: "product",
    industry: "Professional services",
    context:
      "A maintenance services company whose technicians receive jobs by phone and complete paper forms on site.",
    problem:
      "Job details get lost, completed forms arrive days later, and invoicing is delayed until paperwork is typed in at the office.",
    solution:
      "A cross-platform mobile app for technicians with job lists, offline forms, photos and customer signatures, connected to a web console for the office team.",
    approach: [
      "React Native app with offline storage and background sync for low-signal sites",
      "Dynamic job forms configured from the web console without app updates",
      "Photo capture, signature pad and automatic PDF job reports",
      "Integration with the accounting system to trigger invoices when jobs close",
    ],
    stack: ["React Native", "TypeScript", "Node.js", "PostgreSQL", "Firebase Cloud Messaging"],
    outcome:
      "Designed so job reports reach the office the moment work is complete and invoices can be issued the same day.",
    mock: "mobile",
    service: "mobile-app-development",
  },
  {
    id: "invoice-processing-automation",
    demo: true,
    title: "Automated invoice processing for a finance team",
    category: "ai",
    industry: "Business operations",
    context:
      "A mid-sized company's finance team receives hundreds of supplier invoices a month as PDF attachments in a shared inbox.",
    problem:
      "Invoices are keyed into the accounting system by hand, causing errors, late payments and hours of repetitive work each week.",
    solution:
      "An automated workflow that collects invoices from the inbox, extracts and validates the key fields, matches them to purchase orders and drafts entries for approval.",
    approach: [
      "Mailbox integration that captures attachments and de-duplicates them",
      "Document AI extraction with field-level confidence scores",
      "Validation against supplier records and purchase orders",
      "Review queue where staff approve or correct low-confidence invoices",
    ],
    stack: ["Python", "Azure Document Intelligence", "OpenAI API", "PostgreSQL", "React"],
    outcome:
      "Designed so most invoices flow straight to approval, with people only reviewing the exceptions the system flags.",
    mock: "documents",
    service: "ai-automation",
  },
];
