import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, ArrowUpRight, Info } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { Reveal } from "@/components/site/Reveal";
import { CtaSection } from "@/components/site/CtaSection";
import { ProjectMock } from "@/components/work/ProjectMock";
import { ProjectScreenshot, hasScreenshot } from "@/components/work/ProjectScreenshot";
import { ProjectBadge, StackList } from "@/components/work/ProjectCard";
import { projects, type Project } from "@/content/work";
import { SITE_URL, serviceCategories, servicePages, type CategoryId } from "@/content/site";
import { breadcrumbJsonLd, jsonLd, seo } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/case-studies")({
  head: () => ({
    ...seo({
      title: "Work and Case Studies | Dzeno Tech Nepal",
      description:
        "See how Dzeno Tech Nepal approaches software, mobile and AI automation projects: business context, problem, solution, technical approach and technologies.",
      path: "/case-studies",
    }),
    scripts: [
      jsonLd(
        breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Work", path: "/case-studies" },
        ]),
      ),
      jsonLd({
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "Client projects by Dzeno Tech Nepal",
        itemListElement: projects
          .filter((p) => !p.demo)
          .map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: {
              "@type": "CreativeWork",
              name: p.title,
              description: p.solution,
              url: `${SITE_URL}/case-studies#${p.id}`,
              ...(p.url ? { sameAs: p.url } : {}),
              creator: { "@id": `${SITE_URL}/#organization` },
              keywords: p.stack.join(", "),
            },
          })),
      }),
    ],
  }),
  component: CaseStudies,
});

type Filter = "all" | CategoryId;

function CaseStudies() {
  const [filter, setFilter] = useState<Filter>("all");
  const usedCategories = serviceCategories.filter((c) => projects.some((p) => p.category === c.id));
  const filters: { id: Filter; label: string }[] = [
    { id: "all", label: "All work" },
    ...usedCategories.map((c) => ({ id: c.id as Filter, label: c.name })),
  ];
  const shown = filter === "all" ? projects : projects.filter((p) => p.category === filter);
  const hasDemos = projects.some((p) => p.demo);

  return (
    <>
      <PageHero
        breadcrumbs={
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Work", path: "/case-studies" },
            ]}
          />
        }
        eyebrow="Work"
        title="Products we've built for our clients"
        subtitle="From a multi-tenant SaaS marketplace in Australia to a travel platform in Nepal: the business context, the problem, what we built and the technology behind it."
      />

      <section className="container-x pb-8 pt-14 md:pt-20">
        {hasDemos && (
          <Reveal>
            <p className="flex items-start gap-3 rounded-2xl border border-primary/20 bg-accent p-5 text-sm leading-relaxed text-accent-foreground md:p-6">
              <Info className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
              <span>
                <strong className="font-semibold">About these projects:</strong> projects labelled
                "Client project" are real, completed engagements. Projects labelled "Demonstration
                project" were created to show how we approach other kinds of problems; they are not
                client work. We're happy to walk you through relevant examples on a call.
              </span>
            </p>
          </Reveal>
        )}

        <div role="group" aria-label="Filter projects" className="mt-10 flex flex-wrap gap-2">
          {filters.map((f) => {
            const on = filter === f.id;
            const count =
              f.id === "all" ? projects.length : projects.filter((p) => p.category === f.id).length;
            return (
              <button
                key={f.id}
                type="button"
                aria-pressed={on}
                onClick={() => setFilter(f.id)}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition-all duration-300",
                  on
                    ? "border-foreground bg-foreground text-background"
                    : "border-border text-muted-foreground hover:border-foreground/40 hover:text-foreground",
                )}
              >
                {f.label}
                <span
                  className={cn(
                    "rounded-full px-1.5 text-xs",
                    on ? "bg-background/20" : "bg-secondary",
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="container-x space-y-8 pb-8" aria-live="polite">
        {shown.map((p, i) => (
          <div
            key={`${filter}-${p.id}`}
            id={p.id}
            className="scroll-mt-24"
            style={{ animation: `panel-in 0.5s var(--ease-out) ${i * 90}ms both` }}
          >
            <ProjectRow project={p} flip={i % 2 === 1} />
          </div>
        ))}
      </section>

      <CtaSection
        title="Want to see work relevant to your project?"
        description="Tell us what you're planning. We'll walk you through comparable examples and how we'd approach yours."
        primaryLabel="Discuss your project"
        location="case_studies"
      />
    </>
  );
}

function ProjectRow({ project: p, flip }: { project: Project; flip: boolean }) {
  const service = servicePages.find((s) => s.slug === p.service);
  return (
    <article
      aria-labelledby={`${p.id}-title`}
      className="card-surface group grid overflow-hidden rounded-2xl lg:grid-cols-2"
    >
      <div
        className={cn(
          "relative flex items-center justify-center border-b border-border bg-surface p-8 lg:border-b-0 md:p-12",
          flip ? "lg:order-2 lg:border-l" : "lg:border-r",
        )}
      >
        <ProjectBadge project={p} className="absolute left-4 top-4" />
        {hasScreenshot(p) ? (
          <div className="w-full pt-6">
            <ProjectScreenshot project={p} tall />
          </div>
        ) : (
          <div className="w-full py-6 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1 group-hover:scale-[1.02]">
            <ProjectMock kind={p.mock} />
          </div>
        )}
      </div>

      <div className="p-7 md:p-10">
        <p className="text-sm text-primary">
          {[p.industry, p.projectType, p.market].filter(Boolean).join(" · ")}
        </p>
        <h2
          id={`${p.id}-title`}
          className="mt-2 text-2xl font-semibold tracking-tight text-foreground md:text-[1.75rem]"
        >
          {p.title}
        </h2>
        <p className="mt-4 leading-relaxed text-muted-foreground">{p.context}</p>
        {p.url && (
          <a
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group/live mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-primary"
          >
            {p.urlLabel ?? `Visit ${p.url.replace(/^https?:\/\//, "").replace(/\/$/, "")}`}
            <ArrowUpRight
              className="size-4 transition-transform duration-300 group-hover/live:-translate-y-0.5 group-hover/live:translate-x-0.5"
              aria-hidden="true"
            />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        )}

        <dl className="mt-7 grid gap-6 text-sm leading-relaxed sm:grid-cols-2">
          <div>
            <dt className="font-medium text-foreground">Problem</dt>
            <dd className="mt-1.5 text-muted-foreground">{p.problem}</dd>
          </div>
          <div>
            <dt className="font-medium text-foreground">{p.demo ? "Solution" : "What we built"}</dt>
            <dd className="mt-1.5 text-muted-foreground">{p.solution}</dd>
          </div>
        </dl>

        <div className="mt-7 space-y-3">
          {p.features && p.features.length > 0 && (
            <Expandable title="Key features" items={p.features} />
          )}
          <Expandable
            title={p.demo ? "Technical approach" : "What we delivered"}
            items={p.approach}
          />
        </div>

        <div className="mt-6 rounded-xl bg-surface p-5">
          <p className="text-sm font-medium text-foreground">
            {p.demo ? "Intended outcome" : "Outcome"}
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{p.outcome}</p>
        </div>

        <StackList stack={p.stack} />

        {service && (
          <Link
            to="/services/$slug"
            params={{ slug: service.slug }}
            className="group/link mt-7 inline-flex items-center gap-1.5 text-sm font-medium text-primary"
          >
            Related service: {service.name}
            <ArrowRight
              className="size-4 transition-transform duration-300 group-hover/link:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        )}
      </div>
    </article>
  );
}

function Expandable({ title, items }: { title: string; items: string[] }) {
  return (
    <details className="group/details rounded-xl border border-border">
      <summary className="flex cursor-pointer list-none items-center justify-between px-5 py-4 text-sm font-medium text-foreground [&::-webkit-details-marker]:hidden">
        {title}
        <span
          className="text-lg leading-none text-muted-foreground transition-transform duration-300 group-open/details:rotate-45"
          aria-hidden="true"
        >
          +
        </span>
      </summary>
      <ul className="space-y-2.5 px-5 pb-5">
        {items.map((a) => (
          <li key={a} className="flex items-start gap-2.5 text-sm text-muted-foreground">
            <span className="mt-2 size-1 shrink-0 rounded-full bg-primary" aria-hidden="true" />
            {a}
          </li>
        ))}
      </ul>
    </details>
  );
}
