import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight, Check, Minus, ArrowUpRight } from "lucide-react";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { ProcessTimeline } from "@/components/site/ProcessTimeline";
import { FaqList, faqJsonLd } from "@/components/site/FaqList";
import { CtaSection } from "@/components/site/CtaSection";
import { services, type ServiceContent } from "@/content/services";
import { serviceCategories, servicePages, type ServiceSlug } from "@/content/site";
import { breadcrumbJsonLd, jsonLd, seo, serviceJsonLd } from "@/lib/seo";
import { trackCta } from "@/lib/analytics";
import { trackSpotlight } from "@/lib/spotlight";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const content = services[params.slug as ServiceSlug];
    if (!content) throw notFound();
    return content;
  },
  head: ({ loaderData: s }) => {
    if (!s) return {};
    const path = `/services/${s.slug}`;
    return {
      ...seo({ title: s.metaTitle, description: s.metaDescription, path }),
      scripts: [
        jsonLd(
          serviceJsonLd({
            name: s.name,
            serviceType: s.serviceType,
            description: s.metaDescription,
            path,
          }),
        ),
        jsonLd(
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: s.name, path },
          ]),
        ),
        jsonLd(faqJsonLd(s.faqs)),
      ],
    };
  },
  component: ServicePage,
});

function categoryOf(slug: ServiceSlug) {
  const id = servicePages.find((p) => p.slug === slug)?.category;
  return serviceCategories.find((c) => c.id === id);
}

function ServicePage() {
  const s = Route.useLoaderData();
  return (
    <>
      <ServiceHero s={s} />
      <ProblemSolution s={s} />
      <Deliverables s={s} />
      <Benefits s={s} />
      <section className="container-x section-y">
        <SectionHeading
          eyebrow="How we work"
          title="Our approach"
          description="A structured path that keeps you informed and in control at every stage."
        />
        <ProcessTimeline steps={s.approach} />
      </section>
      <section className="bg-surface section-y">
        <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeading
            eyebrow="FAQ"
            title="Common questions"
            description="What clients usually ask before starting a project like this."
          />
          <Reveal delay={100}>
            <FaqList items={s.faqs} />
          </Reveal>
        </div>
      </section>
      <Related slugs={s.related} />
      <CtaSection
        title={s.cta.title}
        description={s.cta.copy}
        primaryLabel={s.cta.label}
        location={`service_${s.slug}`}
        service={s.slug}
      />
    </>
  );
}

/* ---------------------------------------------------------------- Hero */

function ServiceHero({ s }: { s: ServiceContent }) {
  const cat = categoryOf(s.slug);
  return (
    <section className="theme-dark relative overflow-hidden pb-20 pt-32 md:pb-28 md:pt-40">
      <div className="absolute inset-0 grid-backdrop" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -right-40 -top-20 h-[34rem] w-[46rem] rounded-full opacity-70 blur-3xl"
        style={{ background: "radial-gradient(closest-side, rgb(37 99 235 / 0.32), transparent)" }}
        aria-hidden="true"
      />
      <div className="container-x relative grid gap-14 lg:grid-cols-[1.25fr_0.75fr] lg:items-center">
        <div>
          <div className="load-in" style={{ ["--d" as string]: "0ms" }}>
            <Breadcrumbs
              items={[
                { name: "Home", path: "/" },
                { name: "Services", path: "/services" },
                { name: s.name, path: `/services/${s.slug}` },
              ]}
            />
          </div>
          {cat && (
            <p className="eyebrow load-in mt-8" style={{ ["--d" as string]: "80ms" }}>
              {cat.name}
            </p>
          )}
          <h1
            className="load-in mt-4 max-w-3xl text-[clamp(2.25rem,4.6vw,3.75rem)] font-semibold leading-[1.05] tracking-[-0.045em]"
            style={{ ["--d" as string]: "160ms" }}
          >
            {s.h1}
          </h1>
          <p className="text-lede load-in mt-6 max-w-2xl" style={{ ["--d" as string]: "260ms" }}>
            {s.intro}
          </p>
          <div className="load-in mt-9 flex flex-wrap gap-3" style={{ ["--d" as string]: "360ms" }}>
            <Link
              to="/contact"
              search={{ service: s.slug }}
              onClick={() => trackCta(s.cta.label, `service_hero_${s.slug}`)}
              className="btn-primary group inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold"
            >
              {s.cta.label}
              <ArrowRight
                className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
            <Link
              to="/engagement-models"
              className="btn-ghost inline-flex items-center rounded-full px-7 py-3.5 text-sm font-medium"
            >
              How engagements work
            </Link>
          </div>
        </div>

        <aside
          aria-label="At a glance"
          className="pop-in rounded-2xl border border-border bg-card/70 p-7 shadow-[0_40px_120px_-50px_rgb(37_99_235/0.55)] backdrop-blur-sm"
          style={{ ["--d" as string]: "300ms" }}
        >
          <p className="text-sm font-medium text-foreground">What you get</p>
          <ul className="mt-5 space-y-3.5">
            {s.glance.deliverables.map((d, i) => (
              <li
                key={d}
                className="pop-in flex items-start gap-3 text-sm text-foreground/90"
                style={{ ["--d" as string]: `${550 + i * 140}ms` }}
              >
                <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <Check className="size-3" strokeWidth={3} aria-hidden="true" />
                </span>
                {d}
              </li>
            ))}
          </ul>
          <dl className="mt-7 space-y-4 border-t border-border pt-6 text-sm">
            <div>
              <dt className="text-muted-foreground">Typical engagement</dt>
              <dd className="mt-1 text-foreground">{s.glance.engagement}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">First step</dt>
              <dd className="mt-1 text-foreground">{s.glance.firstStep}</dd>
            </div>
          </dl>
        </aside>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Problem / solution */

function ProblemSolution({ s }: { s: ServiceContent }) {
  return (
    <section className="container-x section-y">
      <div className="grid gap-6 lg:grid-cols-2">
        <Reveal className="h-full">
          <div className="h-full rounded-2xl bg-surface p-8 md:p-10">
            <p className="text-sm font-medium text-muted-foreground">The challenge</p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-foreground md:text-[1.75rem]">
              {s.problem.title}
            </h2>
            <ul className="mt-7 space-y-4">
              {s.problem.points.map((p) => (
                <li key={p} className="flex items-start gap-3 text-[0.95rem] text-muted-foreground">
                  <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-secondary text-muted-foreground">
                    <Minus className="size-3" strokeWidth={3} aria-hidden="true" />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
        <Reveal delay={140} className="h-full">
          <div className="card-surface h-full rounded-2xl border-primary/25 p-8 md:p-10">
            <p className="text-sm font-medium text-primary">Our solution</p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-foreground md:text-[1.75rem]">
              {s.solution.title}
            </h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">{s.solution.copy}</p>
            <ul className="mt-7 space-y-4">
              {s.solution.points.map((p) => (
                <li key={p} className="flex items-start gap-3 text-[0.95rem] text-foreground">
                  <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-accent text-primary">
                    <Check className="size-3" strokeWidth={3} aria-hidden="true" />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Deliverables */

function Deliverables({ s }: { s: ServiceContent }) {
  return (
    <section className="bg-surface section-y">
      <div className="container-x">
        <SectionHeading
          eyebrow="Deliverables"
          title="What we deliver"
          description="Concrete outputs you can review, use and own."
        />
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {s.deliverables.map((d, i) => (
            <Reveal as="li" key={d.title} delay={(i % 3) * 90} className="h-full">
              <div
                onPointerMove={trackSpotlight}
                className="spotlight-card h-full rounded-2xl p-7 shadow-[var(--shadow-card)]"
              >
                <span
                  className="block h-1 w-8 rounded-full bg-gradient-accent"
                  aria-hidden="true"
                />
                <h3 className="mt-5 text-lg font-semibold tracking-tight text-foreground">
                  {d.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{d.copy}</p>
              </div>
            </Reveal>
          ))}
        </ul>

        <Reveal className="mt-14">
          <div className="flex flex-col gap-5 border-t border-border pt-10 md:flex-row md:items-start md:gap-12">
            <h3 className="shrink-0 text-sm font-medium text-foreground md:w-48">
              Technologies we use
            </h3>
            <ul className="flex flex-wrap gap-2" aria-label="Technologies">
              {s.tech.map((t) => (
                <li
                  key={t}
                  className="rounded-full border border-border bg-card px-3.5 py-1.5 text-sm text-foreground/85 transition-colors hover:border-primary/40 hover:text-foreground"
                >
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Benefits */

function Benefits({ s }: { s: ServiceContent }) {
  return (
    <section className="theme-dark relative overflow-hidden section-y">
      <div className="absolute inset-0 grid-backdrop" aria-hidden="true" />
      <div className="container-x relative">
        <SectionHeading eyebrow="Business outcomes" title="What it means for your business" />
        <ul className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-border bg-secondary sm:grid-cols-2 lg:grid-cols-4">
          {s.benefits.map((b, i) => (
            <Reveal as="li" key={b.title} delay={i * 90} className="bg-background">
              <div className="group h-full p-7 transition-colors duration-500 hover:bg-card">
                <span
                  className="block h-px w-10 origin-left bg-cyan transition-transform duration-500 group-hover:scale-x-150"
                  aria-hidden="true"
                />
                <h3 className="mt-6 text-lg font-semibold tracking-tight text-foreground">
                  {b.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{b.copy}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Related */

function Related({ slugs }: { slugs: ServiceSlug[] }) {
  return (
    <section className="container-x pt-20 md:pt-28">
      <h2 className="text-xl font-semibold tracking-tight text-foreground">Related services</h2>
      <ul className="mt-6 grid gap-4 md:grid-cols-3">
        {slugs.map((slug, i) => {
          const r = services[slug];
          return (
            <Reveal as="li" key={slug} delay={i * 90}>
              <Link
                to="/services/$slug"
                params={{ slug }}
                className="card-surface group flex h-full items-start justify-between gap-4 rounded-2xl p-6 transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-[var(--shadow-elevated)]"
              >
                <span>
                  <span className="block font-semibold text-foreground">{r.name}</span>
                  <span className="mt-1.5 block text-sm leading-relaxed text-muted-foreground">
                    {servicePages.find((p) => p.slug === slug)?.blurb}
                  </span>
                </span>
                <ArrowUpRight
                  className="size-5 shrink-0 text-muted-foreground transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                  aria-hidden="true"
                />
              </Link>
            </Reveal>
          );
        })}
      </ul>
    </section>
  );
}
