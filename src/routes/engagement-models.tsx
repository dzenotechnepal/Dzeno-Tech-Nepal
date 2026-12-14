import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, X, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { ProcessTimeline } from "@/components/site/ProcessTimeline";
import { FaqList, faqJsonLd, type Faq } from "@/components/site/FaqList";
import { CtaSection } from "@/components/site/CtaSection";
import { ModelFinder } from "@/components/engagement/ModelFinder";
import { breadcrumbJsonLd, jsonLd, seo } from "@/lib/seo";
import { cn } from "@/lib/utils";

const faqs: Faq[] = [
  {
    q: "How is pricing calculated?",
    a: "Fixed-scope projects are priced from a detailed estimate of the agreed scope. Dedicated developers and teams are billed monthly based on the number and seniority of engineers. Ongoing partnerships use a monthly plan sized to the support and development you need. You'll receive a written proposal before any commitment.",
  },
  {
    q: "Can we switch between models?",
    a: "Yes, and many clients do. A common path is a fixed-scope MVP, followed by a dedicated team to iterate after launch, and then an ongoing partnership once the product is stable.",
  },
  {
    q: "What happens if the scope changes during a fixed-scope project?",
    a: "We discuss the change, estimate its impact on timeline and cost, and only proceed once you approve it in writing. Small adjustments can often be balanced by removing lower-priority items.",
  },
  {
    q: "Is there a minimum commitment for dedicated developers?",
    a: "Terms such as minimum duration and notice period are agreed in the contract before work starts, so you can plan with confidence while keeping flexibility to scale.",
  },
];

export const Route = createFileRoute("/engagement-models")({
  head: () => ({
    ...seo({
      title:
        "Engagement Models: Fixed-Scope, Dedicated Teams and Ongoing Partnership | Dzeno Tech Nepal",
      description:
        "Compare ways to work with Dzeno Tech Nepal: fixed-scope project development, dedicated developers or teams, and ongoing development and maintenance partnerships.",
      path: "/engagement-models",
    }),
    scripts: [
      jsonLd(
        breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Engagement models", path: "/engagement-models" },
        ]),
      ),
      jsonLd(faqJsonLd(faqs)),
    ],
  }),
  component: EngagementModels,
});

const models = [
  {
    id: "fixed-scope",
    name: "Fixed-scope project",
    tagline: "A defined outcome, an agreed budget",
    summary:
      "We agree the scope, timeline and cost before development starts, then deliver in milestones with a demo and sign-off at each one.",
    bestFor: [
      "MVPs and first product releases",
      "Well-defined internal tools and integrations",
      "Projects with a fixed budget or deadline",
    ],
    notFor: [
      "Products where priorities change every few weeks",
      "Open-ended research or exploration",
    ],
    includes: [
      "Discovery and written specification",
      "Milestone plan with demos and sign-off",
      "Project management and QA",
      "Launch support and a warranty period",
    ],
    pricing: "Priced per project, based on the agreed scope",
  },
  {
    id: "dedicated",
    name: "Dedicated developers or team",
    tagline: "Engineering capacity that adapts with you",
    summary:
      "Developers, or a complete team with a tech lead, work on your product full time. You set the priorities; we handle hiring, management and technical oversight.",
    bestFor: [
      "Growing products with an evolving roadmap",
      "Companies extending an in-house team",
      "Agencies needing white-label delivery capacity",
    ],
    notFor: ["Very small, one-off pieces of work", "Projects without someone to set priorities"],
    includes: [
      "Engineers matched to your stack, interviewed by you",
      "Daily overlap with your working hours",
      "Senior oversight, code review and mentoring",
      "Monthly reporting and capacity reviews",
    ],
    pricing: "Monthly, based on team size and seniority",
  },
  {
    id: "partnership",
    name: "Ongoing partnership",
    tagline: "Long-term care for live products",
    summary:
      "We keep your software secure, stable and improving: monitoring, updates and fixes, plus a planned amount of new development every month.",
    bestFor: [
      "Products already in production",
      "Teams without in-house engineers",
      "Software inherited from another vendor",
    ],
    notFor: ["Large new builds (start with a project instead)"],
    includes: [
      "Monitoring, security updates and backups",
      "Bug fixes with agreed response times",
      "Planned improvements and new features",
      "Quarterly technical health review",
    ],
    pricing: "Monthly plan, sized to support and development needs",
  },
];

const comparison = [
  {
    label: "Scope",
    values: ["Fixed and agreed up front", "Flexible, set by you", "Rolling monthly plan"],
  },
  {
    label: "Billing",
    values: ["Per project or milestone", "Monthly per engineer", "Monthly plan"],
  },
  {
    label: "Who manages priorities",
    values: ["Shared, against the spec", "You, with our guidance", "Shared, quarterly roadmap"],
  },
  { label: "Change flexibility", values: ["Via change requests", "High", "Moderate"] },
  { label: "Typical duration", values: ["Weeks to months", "Months to years", "Ongoing"] },
];

const startSteps = [
  { title: "Intro call", copy: "A short conversation about your goals, timeline and constraints." },
  {
    title: "Discovery",
    copy: "We dig into requirements and recommend the right model and approach.",
  },
  { title: "Proposal", copy: "A written proposal with scope, team, timeline and cost." },
  { title: "Kickoff", copy: "Contracts, access and onboarding, then the first sprint begins." },
];

function EngagementModels() {
  return (
    <>
      <PageHero
        breadcrumbs={
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Engagement models", path: "/engagement-models" },
            ]}
          />
        }
        eyebrow="Engagement models"
        title="Work with us the way that fits your stage"
        subtitle="Start with a defined project, add engineers to your team, or keep us on for the long term. Each model has the same engineering standards; what changes is how scope, team and billing are organized."
      />

      {/* Finder + comparison */}
      <section className="container-x section-y">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Not sure?"
              title="Answer two questions"
              description="We'll suggest the model that usually works best for situations like yours. You can always change later."
            />
          </div>
          <Reveal delay={100}>
            <ModelFinder />
          </Reveal>
        </div>

        <Reveal className="mt-20">
          <div className="overflow-x-auto rounded-2xl border border-border">
            <table className="w-full min-w-[40rem] border-collapse text-left text-sm">
              <caption className="sr-only">Comparison of engagement models</caption>
              <thead>
                <tr className="bg-surface">
                  <th scope="col" className="w-48 px-6 py-4 font-medium text-muted-foreground">
                    <span className="sr-only">Attribute</span>
                  </th>
                  {models.map((m) => (
                    <th key={m.id} scope="col" className="px-6 py-4 font-semibold text-foreground">
                      {m.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparison.map((row) => (
                  <tr
                    key={row.label}
                    className="border-t border-border transition-colors hover:bg-surface/60"
                  >
                    <th scope="row" className="px-6 py-4 font-medium text-muted-foreground">
                      {row.label}
                    </th>
                    {row.values.map((v, i) => (
                      <td key={i} className="px-6 py-4 text-foreground">
                        {v}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </section>

      {/* Model details */}
      {models.map((m, i) => (
        <section
          key={m.id}
          id={m.id}
          aria-labelledby={`${m.id}-heading`}
          className={cn("section-y scroll-mt-16", i % 2 === 0 && "bg-surface")}
        >
          <div className="container-x grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <div>
              <Reveal>
                <p className="eyebrow">{m.tagline}</p>
              </Reveal>
              <Reveal delay={60}>
                <h2 id={`${m.id}-heading`} className="text-h2 mt-3 text-foreground">
                  {m.name}
                </h2>
              </Reveal>
              <Reveal delay={120}>
                <p className="text-lede mt-5">{m.summary}</p>
              </Reveal>
              <Reveal delay={180}>
                <p className="mt-8 inline-flex rounded-full border border-border bg-card px-4 py-2 text-sm text-foreground">
                  {m.pricing}
                </p>
              </Reveal>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <Reveal className="h-full">
                <div className="card-surface h-full rounded-2xl p-7">
                  <h3 className="font-semibold text-foreground">A good fit for</h3>
                  <ul className="mt-4 space-y-3">
                    {m.bestFor.map((b) => (
                      <li key={b} className="flex items-start gap-2.5 text-sm text-foreground/90">
                        <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                        {b}
                      </li>
                    ))}
                  </ul>
                  <h3 className="mt-7 font-semibold text-foreground">Less suited to</h3>
                  <ul className="mt-4 space-y-3">
                    {m.notFor.map((b) => (
                      <li
                        key={b}
                        className="flex items-start gap-2.5 text-sm text-muted-foreground"
                      >
                        <X className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
              <Reveal delay={120} className="h-full">
                <div className="theme-dark h-full rounded-2xl p-7">
                  <h3 className="font-semibold text-foreground">What's included</h3>
                  <ul className="mt-4 space-y-3.5">
                    {m.includes.map((b) => (
                      <li key={b} className="flex items-start gap-2.5 text-sm text-foreground/90">
                        <span className="mt-0.5 inline-flex size-4 shrink-0 items-center justify-center rounded-full bg-primary">
                          <Check
                            className="size-2.5 text-primary-foreground"
                            strokeWidth={3}
                            aria-hidden="true"
                          />
                        </span>
                        {b}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to="/contact"
                    className="group mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-cyan"
                  >
                    Discuss this model
                    <ArrowRight
                      className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      ))}

      <section className="container-x section-y">
        <SectionHeading
          eyebrow="Getting started"
          title="From first call to first sprint"
          description="Whichever model you choose, getting started follows the same simple steps."
        />
        <ProcessTimeline steps={startSteps} />
      </section>

      <section className="bg-surface section-y">
        <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeading eyebrow="FAQ" title="Questions about working together" />
          <Reveal delay={100}>
            <FaqList items={faqs} />
          </Reveal>
        </div>
      </section>

      <CtaSection
        title="Let's find the right setup for your project"
        description="Tell us what you're building and how you'd like to work. We'll recommend a model and send a clear proposal."
        location="engagement_models"
      />
    </>
  );
}
