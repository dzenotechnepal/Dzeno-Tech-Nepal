import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Linkedin } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { CtaSection } from "@/components/site/CtaSection";
import { leaders, mission, vision, principles, values, reasons } from "@/content/about";
import { company } from "@/content/site";
import { breadcrumbJsonLd, jsonLd, seo } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () => ({
    ...seo({
      title: "About Dzeno Tech Nepal — Engineering-Led Software and AI Partner",
      description:
        "Dzeno Tech Nepal is an engineering-led software company helping startups and growing businesses worldwide build products, adopt AI automation and extend their engineering teams.",
      path: "/about",
    }),
    scripts: [
      jsonLd(
        breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ]),
      ),
    ],
  }),
  component: About,
});

const disciplines = [
  "Front-end engineering",
  "Back-end and APIs",
  "Mobile development",
  "AI and automation",
  "DevOps and cloud",
  "Quality assurance",
  "Product and UX design",
];

function About() {
  return (
    <>
      <PageHero
        breadcrumbs={
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "About", path: "/about" },
            ]}
          />
        }
        eyebrow="About us"
        title="An engineering-led technology partner"
        subtitle={`${company.name} helps startups and growing businesses build scalable software products, integrate AI into their operations and extend their engineering capacity. We combine experienced technical leadership with practical, hands-on delivery.`}
      />

      {/* Who we are */}
      <section className="container-x section-y">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeading
            eyebrow="Who we are"
            title="Built by engineers, for businesses that depend on software"
          />
          <div className="space-y-5 text-[1.0625rem] leading-relaxed text-muted-foreground">
            <Reveal>
              <p>
                {company.legalName} is a software engineering company based in Kathmandu, working
                with clients around the world. We design, build and run web applications, SaaS
                products, mobile apps and AI-powered automation.
              </p>
            </Reveal>
            <Reveal delay={80}>
              <p>
                We started with a simple belief: businesses deserve a technology partner who
                understands their goals, tells them the truth about trade-offs, and delivers
                software that keeps working long after launch. That's why every engagement is led by
                experienced engineers, and why we care as much about communication as about code.
              </p>
            </Reveal>
            <Reveal delay={160}>
              <p>
                Some clients come to us with an idea and need a product. Others have a live platform
                and need more capacity, better infrastructure or a way to put AI to work. Either
                way, our job is the same: take ownership, from idea to production.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Mission and vision */}
      <section className="container-x pb-20 md:pb-28">
        <div className="grid gap-5 md:grid-cols-2">
          <Reveal className="h-full">
            <div className="theme-dark relative h-full overflow-hidden rounded-2xl p-8 md:p-12">
              <div className="absolute inset-0 grid-backdrop" aria-hidden="true" />
              <div className="relative">
                <h2 className="text-sm font-medium text-cyan">Our mission</h2>
                <p className="mt-5 text-2xl font-medium leading-snug tracking-tight text-foreground md:text-3xl">
                  {mission}
                </p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={120} className="h-full">
            <div className="h-full rounded-2xl bg-surface p-8 md:p-12">
              <h2 className="text-sm font-medium text-primary">Our vision</h2>
              <p className="mt-5 text-2xl font-medium leading-snug tracking-tight text-foreground md:text-3xl">
                {vision}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Engineering philosophy */}
      <section className="bg-surface section-y">
        <div className="container-x">
          <SectionHeading
            eyebrow="Engineering philosophy"
            title="How we think about building software"
            description="Four principles guide every technical decision we make, on every project."
          />
          <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i * 90} className="h-full">
                <div className="card-surface group h-full rounded-2xl p-7 transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-[var(--shadow-elevated)]">
                  <span
                    className="block h-1 w-8 origin-left rounded-full bg-gradient-accent transition-transform duration-500 group-hover:scale-x-150"
                    aria-hidden="true"
                  />
                  <h3 className="mt-5 text-lg font-semibold tracking-tight text-foreground">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.copy}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <Leadership />

      {/* Team */}
      <section className="theme-dark relative overflow-hidden section-y">
        <div className="absolute inset-0 grid-backdrop" aria-hidden="true" />
        <div className="container-x relative grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-20">
          <SectionHeading
            eyebrow="Our team"
            title="One team across the full product lifecycle"
            description="Our engineers work across the disciplines a modern product needs, so you get joined-up delivery instead of hand-offs between separate vendors."
          />
          <ul className="flex flex-wrap gap-2.5">
            {disciplines.map((d, i) => (
              <Reveal as="li" key={d} delay={i * 60}>
                <span className="inline-flex rounded-full border border-border bg-card px-4 py-2.5 text-sm text-foreground transition-colors hover:border-cyan/50">
                  {d}
                </span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Values */}
      <section className="container-x section-y">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading eyebrow="Our values" title="What we hold ourselves to" />
          </div>
          <ul className="border-t border-border">
            {values.map((v, i) => (
              <Reveal as="li" key={v.title} delay={i * 60} className="border-b border-border">
                <div className="group relative grid gap-2 overflow-hidden py-7 md:grid-cols-[12rem_1fr] md:gap-8 md:px-4">
                  <span
                    className="absolute inset-0 origin-left scale-x-0 bg-gradient-to-r from-accent to-transparent transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
                    aria-hidden="true"
                  />
                  <h3 className="relative text-xl font-semibold tracking-tight text-foreground transition-colors group-hover:text-primary">
                    {v.title}
                  </h3>
                  <p className="relative leading-relaxed text-muted-foreground">{v.copy}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Why work with us */}
      <section className="bg-surface section-y">
        <div className="container-x">
          <SectionHeading
            eyebrow="Why work with us"
            title="A partner you can rely on, wherever you are"
            description="Working with an engineering team in another country should feel as easy as working with one down the hall."
          />
          <ul className="mt-14 grid gap-x-10 gap-y-10 md:grid-cols-2">
            {reasons.map((r, i) => (
              <Reveal as="li" key={r.title} delay={(i % 2) * 100}>
                <div className="border-t border-border pt-6">
                  <h3 className="text-lg font-semibold tracking-tight text-foreground">
                    {r.title}
                  </h3>
                  <p className="mt-2 leading-relaxed text-muted-foreground">{r.copy}</p>
                </div>
              </Reveal>
            ))}
          </ul>
          <Reveal className="mt-14">
            <Link
              to="/careers"
              className="card-surface group flex flex-col justify-between gap-4 rounded-2xl p-7 transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-[var(--shadow-elevated)] sm:flex-row sm:items-center md:p-8"
            >
              <span>
                <span className="block text-lg font-semibold text-foreground">Join the team</span>
                <span className="mt-1 block text-muted-foreground">
                  We're always interested in hearing from talented engineers.
                </span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-primary">
                View open roles
                <ArrowUpRight
                  className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
            </Link>
          </Reveal>
        </div>
      </section>

      <CtaSection
        title="Let's talk about what you're building"
        description="Tell us about your product, your team and your goals. You'll speak directly with an engineer."
        primaryLabel="Talk to our engineering team"
        location="about"
      />
    </>
  );
}

function Leadership() {
  return (
    <section className="container-x section-y">
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <SectionHeading
          eyebrow="Leadership"
          title="Technical leadership on every project"
          description="Every engagement is overseen by a senior engineer who is accountable for architecture, code quality and delivery, and who you can speak to directly."
        />

        {leaders.length > 0 ? (
          <ul className="grid gap-5 sm:grid-cols-2">
            {leaders.map((l, i) => (
              <Reveal as="li" key={l.name} delay={i * 100}>
                <article className="card-surface h-full rounded-2xl p-7">
                  {l.photo ? (
                    <img
                      src={l.photo}
                      alt={`Portrait of ${l.name}`}
                      width={80}
                      height={80}
                      loading="lazy"
                      className="size-20 rounded-2xl object-cover"
                    />
                  ) : (
                    <span className="inline-flex size-20 items-center justify-center rounded-2xl bg-accent text-2xl font-semibold text-primary">
                      {l.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")
                        .slice(0, 2)}
                    </span>
                  )}
                  <h3 className="mt-6 text-xl font-semibold tracking-tight text-foreground">
                    {l.name}
                  </h3>
                  <p className="text-sm text-primary">{l.role}</p>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{l.bio}</p>
                  {l.linkedin && (
                    <a
                      href={l.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-foreground transition-colors hover:text-primary"
                    >
                      <Linkedin className="size-4" aria-hidden="true" />
                      LinkedIn
                    </a>
                  )}
                </article>
              </Reveal>
            ))}
          </ul>
        ) : (
          <Reveal>
            <div className="space-y-6">
              <p className="text-[1.0625rem] leading-relaxed text-muted-foreground">
                Our leadership combines years of hands-on software engineering with experience
                leading teams and delivering products for real businesses. You won't be passed
                between account managers; the people who plan your project are the people who make
                sure it's built well.
              </p>
              <Link
                to="/contact"
                className="group inline-flex items-center gap-1.5 text-sm font-medium text-primary"
              >
                Talk to our engineering team
                <ArrowRight
                  className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
              {import.meta.env.DEV && (
                <p className="rounded-xl border-2 border-dashed border-amber-400 bg-amber-50 p-4 text-sm text-amber-900">
                  Placeholder (visible in development only): add founder and leadership profiles in{" "}
                  <code>src/content/about.ts</code> to show them here.
                </p>
              )}
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
