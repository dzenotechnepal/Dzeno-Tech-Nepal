import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowRight, Info } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { Reveal } from "@/components/site/Reveal";
import { CtaSection } from "@/components/site/CtaSection";
import { industries } from "@/content/industries";
import { servicePages } from "@/content/site";
import { breadcrumbJsonLd, jsonLd, seo } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/industries")({
  head: () => ({
    ...seo({
      title: "Industries We Support: SaaS, HealthTech, FinTech, EdTech and More | Dzeno Tech Nepal",
      description:
        "How Dzeno Tech Nepal applies software engineering and AI automation to SaaS, healthcare technology, FinTech, education, e-commerce, logistics, professional services and business operations.",
      path: "/industries",
    }),
    scripts: [
      jsonLd(
        breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Industries", path: "/industries" },
        ]),
      ),
    ],
  }),
  component: Industries,
});

/** Tracks which industry section is currently in the middle of the viewport */
function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [ids]);
  return active;
}

const ids = industries.map((i) => i.id);

function Industries() {
  const active = useActiveSection(ids);

  return (
    <>
      <PageHero
        breadcrumbs={
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Industries", path: "/industries" },
            ]}
          />
        }
        eyebrow="Industries"
        title="Software and AI for the way your industry works"
        subtitle="The engineering is the same high standard everywhere; what changes is the context. Here's how we apply our services to the challenges common in each sector."
      />

      {/* Mobile: sticky chip navigation */}
      <nav
        aria-label="Industries"
        className="sticky top-16 z-30 border-b border-border bg-background/90 backdrop-blur-xl lg:hidden"
      >
        <ul className="container-x flex gap-2 overflow-x-auto py-3 [scrollbar-width:none]">
          {industries.map((ind) => (
            <li key={ind.id} className="shrink-0">
              <a
                href={`#${ind.id}`}
                className={cn(
                  "block rounded-full border px-3.5 py-1.5 text-sm transition-colors",
                  active === ind.id
                    ? "border-primary bg-accent text-primary"
                    : "border-border text-muted-foreground",
                )}
              >
                {ind.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="container-x grid gap-12 py-16 md:py-24 lg:grid-cols-[15rem_1fr] lg:gap-16">
        {/* Desktop: scroll-synced side navigation */}
        <nav aria-label="Industries" className="hidden lg:block">
          <ul className="sticky top-28 space-y-1 border-l border-border">
            {industries.map((ind) => {
              const on = active === ind.id;
              return (
                <li key={ind.id} className="relative">
                  <span
                    className={cn(
                      "absolute -left-px top-0 h-full w-0.5 origin-top bg-primary transition-transform duration-500",
                      on ? "scale-y-100" : "scale-y-0",
                    )}
                    aria-hidden="true"
                  />
                  <a
                    href={`#${ind.id}`}
                    aria-current={on ? "true" : undefined}
                    className={cn(
                      "block py-2 pl-5 text-sm transition-colors duration-300",
                      on
                        ? "font-medium text-foreground"
                        : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {ind.name}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="space-y-6">
          {industries.map((ind) => (
            <section
              key={ind.id}
              id={ind.id}
              aria-labelledby={`${ind.id}-heading`}
              className="scroll-mt-32 lg:scroll-mt-24"
            >
              <Reveal>
                <div
                  className={cn(
                    "card-surface rounded-2xl p-7 transition-[box-shadow,border-color] duration-500 md:p-10",
                    active === ind.id && "border-primary/30 shadow-[var(--shadow-elevated)]",
                  )}
                >
                  <h2
                    id={`${ind.id}-heading`}
                    className="text-2xl font-semibold tracking-tight text-foreground md:text-[1.75rem]"
                  >
                    {ind.name}
                  </h2>
                  <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">
                    {ind.intro}
                  </p>

                  <div className="mt-8 grid gap-8 md:grid-cols-2">
                    <div>
                      <h3 className="text-sm font-medium text-muted-foreground">
                        Common challenges
                      </h3>
                      <ul className="mt-4 space-y-3">
                        {ind.challenges.map((c) => (
                          <li
                            key={c}
                            className="flex items-start gap-3 text-[0.95rem] text-foreground/85"
                          >
                            <span
                              className="mt-2 size-1.5 shrink-0 rounded-full bg-muted-foreground/50"
                              aria-hidden="true"
                            />
                            {c}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3 className="text-sm font-medium text-primary">What we build</h3>
                      <ul className="mt-4 space-y-3">
                        {ind.solutions.map((c) => (
                          <li
                            key={c}
                            className="flex items-start gap-3 text-[0.95rem] text-foreground"
                          >
                            <span
                              className="mt-2 size-1.5 shrink-0 rounded-full bg-primary"
                              aria-hidden="true"
                            />
                            {c}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-2 border-t border-border pt-6">
                    <span className="mr-1 text-sm text-muted-foreground">Relevant services:</span>
                    {ind.services.map((slug) => (
                      <Link
                        key={slug}
                        to="/services/$slug"
                        params={{ slug }}
                        className="inline-flex items-center gap-1 rounded-full border border-border px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
                      >
                        {servicePages.find((p) => p.slug === slug)?.name}
                        <ArrowRight className="size-3" aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                </div>
              </Reveal>
            </section>
          ))}

          <Reveal>
            <p className="flex items-start gap-3 rounded-2xl bg-surface p-6 text-sm leading-relaxed text-muted-foreground">
              <Info className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
              For regulated sectors such as healthcare and financial services, we design with
              privacy, security and auditability in mind and work alongside your compliance and
              legal advisors. We don't claim industry certifications on your behalf.
            </p>
          </Reveal>
        </div>
      </div>

      <CtaSection
        title="Don't see your industry?"
        description="The problems we solve, such as manual work, disconnected systems and products that need to scale, show up everywhere. Tell us about yours."
        location="industries"
      />
    </>
  );
}
