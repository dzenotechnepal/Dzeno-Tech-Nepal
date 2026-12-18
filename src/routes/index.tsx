import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Globe,
  Boxes,
  Smartphone,
  Compass,
  Lightbulb,
  ClipboardCheck,
  ShieldCheck,
  FlaskConical,
  LifeBuoy,
  MessagesSquare,
  Clock,
  UserCheck,
  Wrench,
} from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { ProcessTimeline } from "@/components/site/ProcessTimeline";
import { FaqList, faqJsonLd, type Faq } from "@/components/site/FaqList";
import { CtaSection } from "@/components/site/CtaSection";
import { ArchitectureVisual } from "@/components/home/ArchitectureVisual";
import { JourneySelector } from "@/components/home/JourneySelector";
import { ProjectCard } from "@/components/work/ProjectCard";
import { projects } from "@/content/work";
import { servicePages, type ServiceSlug } from "@/content/site";
import { services } from "@/content/services";
import { techGroups } from "@/content/tech";
import { seo } from "@/lib/seo";
import { trackCta } from "@/lib/analytics";
import { trackSpotlight } from "@/lib/spotlight";

const faqs: Faq[] = [
  {
    q: "How do you work with clients in other time zones?",
    a: "We're based in Nepal (UTC+5:45) and plan a daily overlap window with your team for standups, reviews and quick decisions. Everything else runs asynchronously through written updates, a shared task board and recorded demos, so work moves forward while you're offline.",
  },
  {
    q: "How do you estimate cost and timeline?",
    a: "After a discovery call we break the work into features and milestones, then estimate each one. You get a written proposal with scope, assumptions, timeline and cost before any commitment. For evolving products we recommend a dedicated team or a phased approach instead of one large fixed quote.",
  },
  {
    q: "Can you take over an existing codebase?",
    a: "Yes. We start with a technical review of the code, infrastructure and documentation, flag risks and quick wins, and agree a plan before making changes. That might be stabilizing and maintaining the current system, or modernizing it step by step.",
  },
  {
    q: "Will you sign an NDA, and who owns the code?",
    a: "We're happy to sign an NDA before you share details. Ownership of code and intellectual property is set out in the contract before work starts, and we can work with your standard terms.",
  },
  {
    q: "What do you need from us to get started?",
    a: "A short description of what you want to build or improve, any existing material such as designs, documents or a codebase, and someone on your side who can make product decisions. We'll guide you through the rest.",
  },
  {
    q: "Do you support the software after launch?",
    a: "Yes. We offer ongoing maintenance and support, from monitoring, security updates and bug fixes to continued feature development, so the product keeps improving after release.",
  },
];

export const Route = createFileRoute("/")({
  head: () => ({
    ...seo({
      title: "Dzeno Tech Nepal — Website, Custom Software and Mobile App Development",
      description:
        "Dzeno Tech Nepal builds business websites, custom software and mobile apps for startups and growing businesses, with e-commerce, IT consultancy, SEO and AI automation alongside. Discuss your project.",
      path: "/",
    }),
    scripts: [{ type: "application/ld+json", children: JSON.stringify(faqJsonLd(faqs)) }],
  }),
  component: Home,
});

const coreIcon: Partial<Record<ServiceSlug, typeof Globe>> = {
  "website-development": Globe,
  "custom-software-development": Boxes,
  "mobile-app-development": Smartphone,
};

const commitments = [
  {
    Icon: UserCheck,
    title: "Senior-led delivery",
    copy: "Experienced engineers own the architecture and review every change.",
  },
  {
    Icon: MessagesSquare,
    title: "Clear communication",
    copy: "Weekly demos, written updates and a shared board you can always check.",
  },
  {
    Icon: Clock,
    title: "Overlap with your hours",
    copy: "Planned working-hour overlap with teams in the UK, Europe, Australia and the US.",
  },
  {
    Icon: Wrench,
    title: "Built to last",
    copy: "Tested, documented code with support after launch.",
  },
];

const reasons = [
  {
    Icon: Compass,
    title: "Technical leadership",
    copy: "Every engagement has a senior engineer responsible for architecture, code quality and technical decisions.",
  },
  {
    Icon: Lightbulb,
    title: "Product thinking",
    copy: "We ask why before how, challenge scope when it doesn't serve your goals, and focus on what users actually need.",
  },
  {
    Icon: ClipboardCheck,
    title: "Structured delivery",
    copy: "Agreed milestones, short iterations and working demos, so progress is visible and surprises are rare.",
  },
  {
    Icon: FlaskConical,
    title: "Quality assurance built in",
    copy: "Code review, automated tests and QA are part of every sprint, not a phase squeezed in at the end.",
  },
  {
    Icon: ShieldCheck,
    title: "Secure by default",
    copy: "Least-privilege access, secrets management, dependency checks and secure coding practices from day one.",
  },
  {
    Icon: LifeBuoy,
    title: "Long-term support",
    copy: "We stay after launch to monitor, maintain and improve what we built together.",
  },
];

const models = [
  {
    name: "Fixed-scope project",
    best: "Best when the requirements are clear",
    points: [
      "Agreed scope, timeline and cost",
      "Milestone-based delivery and sign-off",
      "Ideal for MVPs and well-defined builds",
    ],
  },
  {
    name: "Dedicated developers or team",
    best: "Best when priorities evolve",
    points: [
      "Engineers who work inside your process",
      "Scale capacity up or down monthly",
      "Technical oversight from our senior team",
    ],
  },
  {
    name: "Ongoing partnership",
    best: "Best after launch",
    points: [
      "Maintenance, monitoring and updates",
      "Continuous feature development",
      "A team that already knows your product",
    ],
  },
];

function Home() {
  return (
    <>
      <Hero />
      <ServicesOverview />
      <Journeys />
      <WhyUs />
      <FeaturedWork />
      <Capabilities />
      <Process />
      <Engagement />
      <FaqSection />
      <CtaSection location="home_final_cta" />
    </>
  );
}

/* ---------------------------------------------------------------- Hero */

function Hero() {
  const lines = ["Build better software.", "Automate smarter.", "Scale faster."];
  return (
    <section className="theme-dark relative overflow-hidden pt-32 md:pt-40">
      <div className="absolute inset-0 grid-backdrop" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -right-40 top-10 h-[36rem] w-[48rem] rounded-full opacity-70 blur-3xl"
        style={{ background: "radial-gradient(closest-side, rgb(37 99 235 / 0.35), transparent)" }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-40 bottom-0 h-[28rem] w-[36rem] rounded-full opacity-50 blur-3xl"
        style={{ background: "radial-gradient(closest-side, rgb(99 102 241 / 0.25), transparent)" }}
        aria-hidden="true"
      />

      <div className="container-x relative grid items-center gap-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
        <div>
          <p
            className="load-in inline-flex items-center gap-2 rounded-full border border-border bg-card/50 px-3.5 py-1.5 text-sm text-muted-foreground"
            style={{ ["--d" as string]: "0ms" }}
          >
            <span className="size-1.5 rounded-full bg-cyan" aria-hidden="true" />
            Website, software and mobile app development
          </p>
          <h1 className="mt-7 text-[clamp(2.5rem,4.4vw,3.75rem)] font-semibold leading-[1.04] tracking-[-0.045em]">
            {lines.map((line, i) => (
              <span
                key={line}
                className={`load-in block ${i === 0 ? "text-foreground" : "text-foreground/80"}`}
                style={{ ["--d" as string]: `${120 + i * 140}ms` }}
              >
                {line}
              </span>
            ))}
          </h1>
          <p className="text-lede load-in mt-7 max-w-xl" style={{ ["--d" as string]: "560ms" }}>
            We design and build business websites, custom software and mobile apps for startups and
            growing businesses, and add automation where it saves your team real time.
          </p>
          <div
            className="load-in mt-10 flex flex-wrap gap-3"
            style={{ ["--d" as string]: "680ms" }}
          >
            <Link
              to="/contact"
              onClick={() => trackCta("Discuss your project", "hero")}
              className="btn-primary group inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold"
            >
              Discuss your project
              <ArrowRight
                className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
            <Link
              to="/services"
              onClick={() => trackCta("Explore our services", "hero")}
              className="btn-ghost inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium"
            >
              Explore our services
            </Link>
          </div>
        </div>

        <div className="relative">
          <ArchitectureVisual />
        </div>
      </div>

      {/* Commitments strip */}
      <div className="container-x relative mt-20 md:mt-28">
        <ul className="grid border-t border-border sm:grid-cols-2 lg:grid-cols-4">
          {commitments.map((c, i) => (
            <li
              key={c.title}
              className="load-in border-b border-border py-8 sm:px-6 sm:[&:nth-child(odd)]:pl-0 lg:border-b-0 lg:border-l lg:px-6 lg:first:border-l-0 lg:first:pl-0"
              style={{ ["--d" as string]: `${900 + i * 90}ms` }}
            >
              <c.Icon className="size-5 text-cyan" strokeWidth={1.7} aria-hidden="true" />
              <h2 className="mt-4 text-base font-semibold tracking-tight text-foreground">
                {c.title}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{c.copy}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Services */

function ServicesOverview() {
  const core = servicePages.filter((p) => p.core);
  const more = servicePages.filter((p) => !p.core);
  return (
    <section className="container-x section-y" aria-labelledby="services-heading">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeading
          eyebrow="What we do"
          title={<span id="services-heading">Websites, software and mobile apps</span>}
          description="Our three core services, from first design to launch and support."
        />
        <Reveal delay={150}>
          <Link
            to="/services"
            className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-primary"
          >
            View all services
            <ArrowUpRight
              className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </Reveal>
      </div>

      <div className="mt-14 grid gap-5 lg:grid-cols-3">
        {core.map((p, i) => {
          const Icon = coreIcon[p.slug] ?? Globe;
          const content = services[p.slug];
          return (
            <Reveal key={p.slug} delay={i * 110} className="h-full">
              <Link
                to="/services/$slug"
                params={{ slug: p.slug }}
                onPointerMove={trackSpotlight}
                className="spotlight-card group flex h-full flex-col rounded-2xl p-7 shadow-[var(--shadow-card)] transition-transform duration-500 hover:-translate-y-1 md:p-8"
              >
                <span className="inline-flex size-11 items-center justify-center rounded-xl bg-accent text-primary transition-colors duration-500 group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon className="size-5" strokeWidth={1.7} aria-hidden="true" />
                </span>
                <h3 className="mt-6 text-xl font-semibold tracking-tight text-foreground">
                  {content.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.blurb}</p>
                <ul className="mt-6 flex-1 space-y-2.5 border-t border-border pt-6 text-sm text-foreground/85">
                  {content.glance.deliverables.map((d) => (
                    <li key={d} className="flex items-center gap-2.5">
                      <span
                        className="size-1 shrink-0 rounded-full bg-primary/60"
                        aria-hidden="true"
                      />
                      {d}
                    </li>
                  ))}
                </ul>
                <span className="mt-7 inline-flex items-center gap-1.5 text-sm font-medium text-primary">
                  Explore {p.name.toLowerCase()}
                  <ArrowRight
                    className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </Reveal>
          );
        })}
      </div>

      <Reveal delay={200} className="mt-12">
        <h3 className="text-sm font-medium text-muted-foreground">More services</h3>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {more.map((p) => (
            <li key={p.slug}>
              <Link
                to="/services/$slug"
                params={{ slug: p.slug }}
                className="group flex h-full items-start justify-between gap-3 rounded-xl border border-border px-4 py-3.5 transition-colors hover:border-primary"
              >
                <span>
                  <span className="block text-sm font-medium text-foreground transition-colors group-hover:text-primary">
                    {p.name}
                  </span>
                  <span className="mt-0.5 block text-xs text-muted-foreground">{p.blurb}</span>
                </span>
                <ArrowRight
                  className="mt-0.5 size-3.5 shrink-0 text-muted-foreground transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-primary"
                  aria-hidden="true"
                />
              </Link>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}

/* ---------------------------------------------------------------- Journeys */

function Journeys() {
  return (
    <section className="bg-surface section-y">
      <div className="container-x">
        <SectionHeading
          eyebrow="Where to start"
          title="What are you working on?"
          description="Pick the situation closest to yours to see how we'd approach it."
        />
        <Reveal delay={120} className="mt-12">
          <JourneySelector />
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Why us */

function WhyUs() {
  return (
    <section className="container-x section-y">
      <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading
            eyebrow="Why Dzeno Tech"
            title="Engineering-led, from the first call"
            description="You work directly with engineers who understand the business problem, not account managers relaying messages. That keeps decisions fast and the software focused on outcomes."
          />
          <Reveal delay={200}>
            <Link
              to="/about"
              className="group mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-primary"
            >
              More about how we work
              <ArrowRight
                className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </Reveal>
        </div>
        <ul className="grid gap-x-10 gap-y-12 sm:grid-cols-2">
          {reasons.map((r, i) => (
            <Reveal as="li" key={r.title} delay={(i % 2) * 100}>
              <div className="group border-t border-border pt-6">
                <r.Icon
                  className="size-6 text-primary transition-transform duration-500 group-hover:-translate-y-0.5"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
                <h3 className="mt-5 text-lg font-semibold tracking-tight text-foreground">
                  {r.title}
                </h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-muted-foreground">
                  {r.copy}
                </p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Work */

function FeaturedWork() {
  return (
    <section className="bg-surface section-y">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Work"
            title="Products we've built and shipped"
            description="A sample of recent client work, from a SaaS marketplace for Australian restaurants to a travel platform in Nepal. Ask us for examples relevant to your project."
          />
          <Reveal delay={150}>
            <Link
              to="/case-studies"
              className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-primary"
            >
              See all work
              <ArrowUpRight
                className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {projects.slice(0, 2).map((p, i) => (
            <Reveal key={p.id} delay={i * 120}>
              <ProjectCard project={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Capabilities */

function Capabilities() {
  return (
    <section className="theme-dark relative overflow-hidden section-y">
      <div className="absolute inset-0 grid-backdrop" aria-hidden="true" />
      <div className="container-x relative">
        <SectionHeading
          eyebrow="Capabilities"
          title="Modern, proven technology"
          description="We choose tools for reliability and long-term maintainability, not novelty, and match the stack to your team and your product."
        />
        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-border bg-secondary sm:grid-cols-2 lg:grid-cols-3">
          {techGroups.map((g, i) => (
            <Reveal key={g.name} delay={(i % 3) * 90} className="bg-background">
              <div className="group h-full p-7 transition-colors duration-500 hover:bg-card">
                <h3 className="text-sm font-medium text-cyan">{g.name}</h3>
                <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
                  {g.items.map((t) => (
                    <li
                      key={t}
                      className="text-[0.95rem] text-foreground/85 transition-colors duration-300 group-hover:text-foreground"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Process */

function Process() {
  return (
    <section className="container-x section-y" aria-labelledby="process-heading">
      <SectionHeading
        eyebrow="How we work"
        title={<span id="process-heading">A clear path from idea to production</span>}
        description="The same structured process on every project, scaled to its size. You always know what's happening, what's next and what we need from you."
      />
      <ProcessTimeline />
    </section>
  );
}

/* ---------------------------------------------------------------- Engagement */

function Engagement() {
  return (
    <section className="bg-surface section-y">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Engagement models"
            title="Work with us the way that fits"
            description="Start with a defined project, add engineers to your team, or keep us on for the long term. Many clients move between models as their product grows."
          />
          <Reveal delay={150}>
            <Link
              to="/engagement-models"
              className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-primary"
            >
              Compare engagement models
              <ArrowUpRight
                className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </Reveal>
        </div>
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {models.map((m, i) => (
            <Reveal key={m.name} delay={i * 110} className="h-full">
              <article className="card-surface flex h-full flex-col rounded-2xl p-7 transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-[var(--shadow-elevated)] md:p-8">
                <p className="text-sm text-primary">{m.best}</p>
                <h3 className="mt-3 text-xl font-semibold tracking-tight text-foreground">
                  {m.name}
                </h3>
                <ul className="mt-6 flex-1 space-y-3 border-t border-border pt-6">
                  {m.points.map((p) => (
                    <li key={p} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                      <span
                        className="mt-2 size-1 shrink-0 rounded-full bg-primary"
                        aria-hidden="true"
                      />
                      {p}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- FAQ */

function FaqSection() {
  return (
    <section className="container-x section-y">
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <SectionHeading
            eyebrow="FAQ"
            title="Questions we hear often"
            description="Something else on your mind? Ask us directly and an engineer will get back to you."
          />
          <Reveal delay={200}>
            <Link
              to="/contact"
              onClick={() => trackCta("Ask a question", "home_faq")}
              className="btn-ghost mt-8 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium"
            >
              Ask a question
            </Link>
          </Reveal>
        </div>
        <Reveal delay={100}>
          <FaqList items={faqs} />
        </Reveal>
      </div>
    </section>
  );
}
