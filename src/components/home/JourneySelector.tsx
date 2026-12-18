import { Link } from "@tanstack/react-router";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import { ArrowRight, Check, Rocket, Building2, Globe, Bot, Users, Handshake } from "lucide-react";
import { cn } from "@/lib/utils";
import { trackCta } from "@/lib/analytics";
import type { ServiceSlug } from "@/content/site";

type Journey = {
  id: string;
  Icon: typeof Rocket;
  label: string;
  title: string;
  copy: string;
  points: string[];
  model: string;
  cta: string;
  slug: ServiceSlug | null;
};

const journeys: Journey[] = [
  {
    id: "website",
    Icon: Globe,
    label: "A new website for my business",
    title: "A website that brings in enquiries",
    copy: "A fast, clear business website or landing page that presents what you offer, works on every phone and makes it easy for visitors to contact you, book or buy.",
    points: [
      "Pages and copy planned around your goals",
      "A content editor so your team can update it",
      "SEO, analytics and hosting set up from day one",
    ],
    model: "Usually a fixed-scope project with milestones",
    cta: "Discuss your website",
    slug: "website-development",
  },
  {
    id: "mvp",
    Icon: Rocket,
    label: "Launching a new product",
    title: "Get a focused MVP in front of real users",
    copy: "We help founders turn an idea into a working product: tight scope, a clean foundation, and a release you can put in front of customers and investors.",
    points: [
      "Scope workshop to find the smallest valuable release",
      "Production-ready architecture you won't have to throw away",
      "Analytics and feedback loops from the first release",
    ],
    model: "Usually a fixed-scope project, then an ongoing partnership",
    cta: "Discuss your MVP",
    slug: "saas-development",
  },
  {
    id: "custom",
    Icon: Building2,
    label: "Custom software for my business",
    title: "Software shaped around how your business works",
    copy: "Replace spreadsheets and disconnected tools with a web application, portal or internal system built for your workflows and integrated with what you already use.",
    points: [
      "Process mapping before any code is written",
      "Integrations with your CRM, ERP, payments and data",
      "Secure, documented and easy to extend",
    ],
    model: "Fixed-scope project with clear milestones",
    cta: "Start your project",
    slug: "custom-software-development",
  },
  {
    id: "ai",
    Icon: Bot,
    label: "Automating work with AI",
    title: "Put AI to work on real operational tasks",
    copy: "We identify where AI saves time or improves quality, then build agents, document processing and automated workflows that run inside your existing systems.",
    points: [
      "Use-case assessment with expected effort and value",
      "Retrieval over your own documents and data",
      "Human review steps, logging and cost controls",
    ],
    model: "A short pilot, then rollout in phases",
    cta: "Explore AI automation",
    slug: "ai-automation",
  },
  {
    id: "team",
    Icon: Users,
    label: "Adding developers to my team",
    title: "Senior developers who work as part of your team",
    copy: "Extend your engineering capacity with developers who join your standups, use your tools and follow your standards, with technical oversight from our side.",
    points: [
      "Developers matched to your stack and seniority needs",
      "Overlap with your working hours for live collaboration",
      "Scale the team up or down as priorities change",
    ],
    model: "Dedicated developer or team, monthly",
    cta: "Talk to our engineering team",
    slug: "dedicated-development-teams",
  },
  {
    id: "agency",
    Icon: Handshake,
    label: "An agency needing a delivery partner",
    title: "A white-label engineering partner for your agency",
    copy: "Take on more client work without hiring. We deliver under your brand, inside your process, and stay in the background while you own the client relationship.",
    points: [
      "Delivery under your brand and your NDA",
      "Front-end, back-end, mobile and AI capability on demand",
      "Reliable estimates you can quote with confidence",
    ],
    model: "Per project or a reserved monthly capacity",
    cta: "Explore partnership opportunities",
    slug: null,
  },
];

export function JourneySelector() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = useId();
  const j = journeys[active]!;

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    const last = journeys.length - 1;
    let next: number | null = null;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") next = active === last ? 0 : active + 1;
    if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = active === 0 ? last : active - 1;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = last;
    if (next !== null) {
      e.preventDefault();
      setActive(next);
      tabRefs.current[next]?.focus();
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[22rem_1fr] lg:gap-10">
      <div
        role="tablist"
        aria-label="What are you working on?"
        aria-orientation="vertical"
        className="flex flex-col gap-1.5"
      >
        {journeys.map((item, i) => {
          const selected = i === active;
          return (
            <button
              key={item.id}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              role="tab"
              id={`${baseId}-tab-${item.id}`}
              aria-selected={selected}
              aria-controls={`${baseId}-panel`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={onKeyDown}
              className={cn(
                "group relative flex items-center gap-3.5 rounded-xl px-4 py-3.5 text-left text-[0.95rem] transition-all duration-300",
                selected
                  ? "bg-card text-foreground shadow-[var(--shadow-card)] ring-1 ring-border"
                  : "text-muted-foreground hover:bg-card/60 hover:text-foreground",
              )}
            >
              <span
                className={cn(
                  "absolute left-0 top-1/2 h-6 w-0.5 -translate-y-1/2 rounded-full bg-primary transition-all duration-300",
                  selected ? "opacity-100" : "scale-y-0 opacity-0",
                )}
                aria-hidden="true"
              />
              <item.Icon
                className={cn(
                  "size-[1.1rem] shrink-0 transition-colors",
                  selected ? "text-primary" : "text-muted-foreground",
                )}
                strokeWidth={1.8}
                aria-hidden="true"
              />
              <span className="font-medium">{item.label}</span>
            </button>
          );
        })}
      </div>

      <div
        id={`${baseId}-panel`}
        role="tabpanel"
        aria-labelledby={`${baseId}-tab-${j.id}`}
        className="card-surface relative overflow-hidden rounded-2xl p-7 md:p-10"
      >
        <div key={j.id} style={{ animation: "panel-in 0.45s var(--ease-out)" }}>
          <h3 className="text-2xl font-semibold leading-tight tracking-tight text-foreground md:text-[1.75rem]">
            {j.title}
          </h3>
          <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">{j.copy}</p>
          <ul className="mt-7 space-y-3">
            {j.points.map((p, i) => (
              <li
                key={p}
                className="flex items-start gap-3 text-[0.95rem] text-foreground"
                style={{ animation: `panel-in 0.45s var(--ease-out) ${120 + i * 70}ms both` }}
              >
                <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-accent text-primary">
                  <Check className="size-3" strokeWidth={3} aria-hidden="true" />
                </span>
                {p}
              </li>
            ))}
          </ul>
          <p className="mt-7 border-t border-border pt-5 text-sm text-muted-foreground">
            <span className="font-medium text-foreground">Typical engagement: </span>
            {j.model}
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              to="/contact"
              onClick={() => trackCta(j.cta, `journey_${j.id}`)}
              className="btn-primary group inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
            >
              {j.cta}
              <ArrowRight
                className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
            {j.slug ? (
              <Link
                to="/services/$slug"
                params={{ slug: j.slug }}
                className="btn-ghost inline-flex items-center rounded-full px-6 py-3 text-sm font-medium"
              >
                How we approach this
              </Link>
            ) : (
              <Link
                to="/engagement-models"
                className="btn-ghost inline-flex items-center rounded-full px-6 py-3 text-sm font-medium"
              >
                See engagement models
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
