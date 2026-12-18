import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Layers, BrainCircuit, Users } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { CtaSection } from "@/components/site/CtaSection";
import { serviceCategories, servicePages, type CategoryId } from "@/content/site";
import { breadcrumbJsonLd, jsonLd, seo } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/services/")({
  head: () => ({
    ...seo({
      title: "Website, Software and Mobile App Development Services | Dzeno Tech Nepal",
      description:
        "Website development, custom software and mobile apps, plus e-commerce, IT consultancy, cloud, digital marketing and SEO, and AI automation for startups and growing businesses worldwide.",
      path: "/services",
    }),
    scripts: [
      jsonLd(
        breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ]),
      ),
    ],
  }),
  component: Services,
});

const icons: Record<CategoryId, typeof Layers> = {
  product: Layers,
  ai: BrainCircuit,
  partnership: Users,
};

function Services() {
  return (
    <>
      <PageHero
        breadcrumbs={
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Services", path: "/services" },
            ]}
          />
        }
        eyebrow="Services"
        title="Websites, software and mobile apps, built to last"
        subtitle="We lead with website development, custom software and mobile apps, supported by e-commerce, IT consultancy, digital marketing and AI automation. Every engagement is led by experienced engineers and delivered through a clear, transparent process."
      >
        <ul className="flex flex-wrap gap-3">
          {serviceCategories.map((c) => {
            const Icon = icons[c.id];
            return (
              <li key={c.id}>
                <a
                  href={`#${c.id}`}
                  className="group inline-flex items-center gap-2.5 rounded-full border border-border bg-card/50 px-4 py-2.5 text-sm text-foreground transition-colors hover:border-cyan/50 hover:bg-card"
                >
                  <Icon className="size-4 text-cyan" strokeWidth={1.8} aria-hidden="true" />
                  {c.name}
                </a>
              </li>
            );
          })}
        </ul>
      </PageHero>

      {serviceCategories.map((cat, ci) => (
        <CategorySection key={cat.id} index={ci} catId={cat.id} />
      ))}

      <section className="container-x section-y">
        <div className="grid gap-6 md:grid-cols-2">
          <Reveal className="h-full">
            <div className="card-surface flex h-full flex-col rounded-2xl p-8 md:p-10">
              <h2 className="text-2xl font-semibold tracking-tight text-foreground">
                Not sure which service you need?
              </h2>
              <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">
                Many projects combine several of these. Describe the outcome you want and we'll
                recommend the right mix, with a clear scope and next steps.
              </p>
              <Link
                to="/contact"
                className="btn-primary group mt-8 inline-flex w-fit items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
              >
                Book a technical consultation
                <ArrowRight
                  className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </Reveal>
          <Reveal delay={120} className="h-full">
            <div className="flex h-full flex-col rounded-2xl bg-surface p-8 md:p-10">
              <h2 className="text-2xl font-semibold tracking-tight text-foreground">
                Choose how we work together
              </h2>
              <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">
                A fixed-scope project, dedicated developers inside your team, or an ongoing
                partnership after launch. See which model fits your situation.
              </p>
              <Link
                to="/engagement-models"
                className="btn-ghost mt-8 inline-flex w-fit items-center gap-2 rounded-full px-6 py-3 text-sm font-medium"
              >
                Compare engagement models
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaSection location="services_overview" />
    </>
  );
}

function CategorySection({ catId, index }: { catId: CategoryId; index: number }) {
  const cat = serviceCategories.find((c) => c.id === catId)!;
  const pages = servicePages.filter((p) => p.category === catId);
  const Icon = icons[catId];
  return (
    <section
      id={cat.id}
      aria-labelledby={`${cat.id}-heading`}
      className={cn("section-y scroll-mt-16", index % 2 === 1 && "bg-surface")}
    >
      <div className="container-x grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <span className="inline-flex size-12 items-center justify-center rounded-xl bg-accent text-primary">
              <Icon className="size-6" strokeWidth={1.6} aria-hidden="true" />
            </span>
          </Reveal>
          <SectionHeading
            className="mt-6"
            title={<span id={`${cat.id}-heading`}>{cat.name}</span>}
            description={cat.summary}
          />
          <Reveal delay={200}>
            <div className="mt-8 flex flex-wrap gap-2">
              {pages.map((p) => (
                <Link
                  key={p.slug}
                  to="/services/$slug"
                  params={{ slug: p.slug }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  {p.name}
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </Reveal>
        </div>

        <ul className="border-t border-border">
          {cat.items.map((item, i) => (
            <Reveal as="li" key={item.name} delay={i * 50} className="border-b border-border">
              <Link
                to="/services/$slug"
                params={{ slug: item.slug }}
                className="group relative flex items-start justify-between gap-6 overflow-hidden px-1 py-6 md:px-4"
              >
                <span
                  className="absolute inset-0 origin-left scale-x-0 bg-gradient-to-r from-accent to-transparent transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
                  aria-hidden="true"
                />
                <span className="relative">
                  <span className="block text-lg font-semibold tracking-tight text-foreground transition-colors group-hover:text-primary">
                    {item.name}
                  </span>
                  <span className="mt-1.5 block text-[0.95rem] leading-relaxed text-muted-foreground">
                    {item.desc}
                  </span>
                </span>
                <ArrowUpRight
                  className="relative mt-1 size-5 shrink-0 text-muted-foreground transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                  aria-hidden="true"
                />
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
