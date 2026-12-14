import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { breadcrumbJsonLd, jsonLd, seo } from "@/lib/seo";
import { apiUrl } from "@/lib/api";
import { trackCta } from "@/lib/analytics";

export const Route = createFileRoute("/careers/")({
  head: () => ({
    ...seo({
      title: "Careers at Dzeno Tech Nepal — Software Engineering Jobs in Kathmandu",
      description:
        "Join Dzeno Tech Nepal to build software, SaaS and AI products for clients around the world. See open roles for engineers and apply online.",
      path: "/careers",
    }),
    scripts: [
      jsonLd(
        breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Careers", path: "/careers" },
        ]),
      ),
    ],
  }),
  component: Careers,
});

const how = [
  {
    title: "Real ownership",
    copy: "You ship work that clients depend on, not tickets in a queue. Engineers talk to clients directly and shape what gets built.",
  },
  {
    title: "Senior mentorship",
    copy: "Code review and architecture guidance from people who build every day, so you learn on real problems.",
  },
  {
    title: "Modern stack",
    copy: "Current tooling across web, mobile, cloud and AI, from Next.js and NestJS to Docker, Terraform and LLM integrations.",
  },
  {
    title: "Room to grow",
    copy: "Clear progression across engineering and consulting, with time set aside for learning.",
  },
];

const benefits = [
  "Competitive compensation",
  "Flexible, focused work culture",
  "Learning and certification support",
  "Modern equipment",
  "Team retreats and knowledge sessions",
  "Paid leave and festival holidays",
];

type Opening = { _id?: string; role: string; type: string; level: string; description?: string };

function useOpenings() {
  const [state, setState] = useState<{ loading: boolean; items: Opening[] }>({
    loading: true,
    items: [],
  });
  useEffect(() => {
    let cancelled = false;
    fetch(`${apiUrl()}/openings/public`)
      .then((r) => (r.ok ? r.json() : null))
      .then((res: { success?: boolean; data?: Opening[] } | null) => {
        if (!cancelled) setState({ loading: false, items: res?.success ? (res.data ?? []) : [] });
      })
      .catch(() => !cancelled && setState({ loading: false, items: [] }));
    return () => {
      cancelled = true;
    };
  }, []);
  return state;
}

function Careers() {
  const { loading, items } = useOpenings();

  return (
    <>
      <PageHero
        breadcrumbs={
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Careers", path: "/careers" },
            ]}
          />
        }
        eyebrow="Careers"
        title="Build software that businesses depend on"
        subtitle="We're a small engineering team in Kathmandu building SaaS platforms, web and mobile apps and AI automation for clients around the world. We hire curious people who care about craft."
      >
        <div className="load-in mt-9 flex flex-wrap gap-3" style={{ ["--d" as string]: "360ms" }}>
          <a
            href="#openings"
            className="btn-primary group inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold"
          >
            See open roles
            <ArrowRight
              className="size-4 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </a>
          <Link
            to="/careers/apply"
            search={{ position: "General Application" }}
            className="btn-ghost inline-flex items-center rounded-full px-7 py-3.5 text-sm font-medium"
          >
            Send a general application
          </Link>
        </div>
      </PageHero>

      {/* How we work */}
      <section className="container-x section-y">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              eyebrow="How we work"
              title="Small team, high standards"
              description="Tight teams, direct client contact and short feedback loops. No layers of process between an idea and a decision."
            />
          </div>
          <ul className="grid gap-5 sm:grid-cols-2">
            {how.map((h, i) => (
              <Reveal as="li" key={h.title} delay={(i % 2) * 100} className="h-full">
                <div className="card-surface group h-full rounded-2xl p-7 transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-[var(--shadow-elevated)]">
                  <span
                    className="block h-1 w-8 origin-left rounded-full bg-gradient-accent transition-transform duration-500 group-hover:scale-x-150"
                    aria-hidden="true"
                  />
                  <h3 className="mt-5 text-lg font-semibold tracking-tight text-foreground">
                    {h.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{h.copy}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Benefits */}
      <section className="theme-dark relative overflow-hidden section-y">
        <div className="absolute inset-0 grid-backdrop" aria-hidden="true" />
        <div className="container-x relative grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-20">
          <SectionHeading
            eyebrow="Benefits"
            title="Looked after, properly"
            description="Good work comes from people who are rested, well equipped and still learning."
          />
          <ul className="grid gap-3 sm:grid-cols-2">
            {benefits.map((b, i) => (
              <Reveal as="li" key={b} delay={i * 60}>
                <div className="flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3.5 text-sm text-foreground">
                  <span className="inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-primary">
                    <Check
                      className="size-3 text-primary-foreground"
                      strokeWidth={3}
                      aria-hidden="true"
                    />
                  </span>
                  {b}
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Openings */}
      <section id="openings" className="container-x section-y scroll-mt-20">
        <SectionHeading
          eyebrow="Open roles"
          title="Current opportunities"
          description="Roles we're hiring for right now. Each application is read by our engineering team."
        />

        <div className="mt-12" aria-live="polite" aria-busy={loading}>
          {loading ? (
            <ul className="space-y-3" aria-label="Loading open roles">
              {[0, 1, 2].map((i) => (
                <li key={i} className="h-24 animate-pulse rounded-2xl bg-surface" />
              ))}
            </ul>
          ) : items.length > 0 ? (
            <ul className="space-y-3">
              {items.map((o, i) => (
                <li
                  key={o._id ?? o.role}
                  style={{ animation: `panel-in 0.5s var(--ease-out) ${i * 80}ms both` }}
                >
                  <Link
                    to="/careers/apply"
                    search={{ position: o.role }}
                    onClick={() => trackCta("Apply", `careers_${o.role}`)}
                    className="card-surface group flex flex-col gap-4 rounded-2xl p-6 transition-[transform,box-shadow,border-color] duration-500 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-[var(--shadow-elevated)] sm:flex-row sm:items-center sm:justify-between md:px-8"
                  >
                    <div className="min-w-0">
                      <h3 className="text-lg font-semibold tracking-tight text-foreground md:text-xl">
                        {o.role}
                      </h3>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {[o.type, o.level].filter(Boolean).map((t) => (
                          <span
                            key={t}
                            className="rounded-md bg-secondary px-2.5 py-1 text-xs text-secondary-foreground"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                      {o.description && (
                        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                          {o.description}
                        </p>
                      )}
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-primary">
                      Apply
                      <ArrowRight
                        className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <div className="rounded-2xl bg-surface p-8 text-center md:p-10">
              <p className="font-medium text-foreground">
                There are no open roles listed right now.
              </p>
              <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
                We still like hearing from talented engineers. Send a general application and we'll
                keep it on file.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* General application */}
      <section className="container-x pb-20 md:pb-28">
        <Reveal>
          <div className="theme-dark relative overflow-hidden rounded-[1.75rem] px-6 py-14 md:px-14 md:py-16">
            <div className="absolute inset-0 grid-backdrop" aria-hidden="true" />
            <div className="aurora" aria-hidden="true" />
            <div className="relative flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <h2 className="text-h2 max-w-xl">Don't see your role?</h2>
                <p className="text-lede mt-4 max-w-xl">
                  Internships included. Tell us what you want to work on and what you've built.
                </p>
              </div>
              <Link
                to="/careers/apply"
                search={{ position: "General Application" }}
                onClick={() => trackCta("Send a general application", "careers_footer")}
                className="btn-primary group inline-flex shrink-0 items-center justify-center gap-2 rounded-full px-7 py-4 text-sm font-semibold"
              >
                Send a general application
                <ArrowRight
                  className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
