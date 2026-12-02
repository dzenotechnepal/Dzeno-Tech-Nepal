import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  ServerCog,
  GraduationCap,
  Globe,
  Cloud,
  Database,
  BrainCircuit,
  Workflow,
  GitBranch,
  ShieldCheck,
  ChartColumn,
  Sparkles,
  Rocket,
} from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { PixelField } from "@/components/site/PixelField";
import { CountUp } from "@/components/site/CountUp";
import { trackSpotlight } from "@/lib/spotlight";
import heroVisual from "@/assets/hero-visual.jpg";
import serviceSoftware from "@/assets/service-software.jpg";
import serviceIt from "@/assets/service-it.jpg";
import serviceTraining from "@/assets/service-training.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dzeno Tech Nepal — We Build Technology That Moves Businesses Forward" },
      {
        name: "description",
        content:
          "Dzeno Tech Nepal delivers innovative software development, reliable IT services, and practical IT training for businesses ready to grow digitally in Kathmandu, Nepal.",
      },
      {
        name: "keywords",
        content:
          "software development Nepal, IT services Kathmandu, IT training Nepal, web development, mobile app development, cloud solutions, digital marketing, SEO, technology company Nepal",
      },
      {
        property: "og:title",
        content: "Dzeno Tech Nepal — Technology That Moves Businesses Forward",
      },
      {
        property: "og:description",
        content:
          "Software development, IT services, and IT training from a modern technology partner in Nepal.",
      },
      {
        property: "og:image",
        content: "https://dzenotechnepal.com.np/logo.png",
      },
      {
        property: "og:url",
        content: "https://dzenotechnepal.com.np/",
      },
      {
        property: "og:type",
        content: "website",
      },
      {
        name: "twitter:card",
        content: "summary_large_image",
      },
      {
        name: "twitter:title",
        content: "Dzeno Tech Nepal — Technology That Moves Businesses Forward",
      },
      {
        name: "twitter:description",
        content:
          "Software development, IT services, and IT training from a modern technology partner in Nepal.",
      },
      {
        name: "twitter:image",
        content: "https://dzenotechnepal.com.np/logo.png",
      },
    ],
    links: [{ rel: "canonical", href: "https://dzenotechnepal.com.np/" }],
  }),
  component: Home,
});

const services = [
  {
    n: "01",
    Icon: Code2,
    image: serviceSoftware,
    title: "Software Development",
    copy: "Custom web and software solutions built for performance, scalability, and real business requirements.",
  },
  {
    n: "02",
    Icon: ServerCog,
    image: serviceIt,
    title: "IT Services",
    copy: "Reliable technology solutions, technical support, consulting, infrastructure, and digital services.",
  },
  {
    n: "03",
    Icon: GraduationCap,
    image: serviceTraining,
    title: "IT Training",
    copy: "Practical, industry-focused training designed to develop real technical skills.",
  },
];

const values = [
  {
    n: "01",
    title: "Innovation",
    copy: "We look for better ways to solve real problems, not trends.",
  },
  { n: "02", title: "Reliability", copy: "Systems that hold up, timelines that are respected." },
  { n: "03", title: "Expertise", copy: "Deep technical craft applied with practical judgement." },
  {
    n: "04",
    title: "Partnership",
    copy: "We work alongside your team, not at a distance from it.",
  },
];

const techCategories = [
  { label: "Web Technologies", Icon: Globe },
  { label: "Cloud", Icon: Cloud },
  { label: "Databases", Icon: Database },
  { label: "Artificial Intelligence", Icon: BrainCircuit },
  { label: "Automation", Icon: Workflow },
  { label: "DevOps", Icon: GitBranch },
  { label: "Cybersecurity", Icon: ShieldCheck },
  { label: "Data & Analytics", Icon: ChartColumn },
];

const process = [
  { n: "01", title: "Discover", copy: "Understand goals and requirements." },
  { n: "02", title: "Design", copy: "Create practical user experiences and solutions." },
  { n: "03", title: "Build", copy: "Develop, test, and refine the product." },
  { n: "04", title: "Launch & Support", copy: "Deploy and continuously improve." },
];

const stats = [
  { value: "3", label: "Projects Delivered" },
  { value: "20+", label: "Technology Solutions" },
  { value: "10+", label: "Industry Areas" },
  { value: "99%", label: "Commitment to Quality" },
];

const focusChips = ["Software", "Cloud", "AI", "Security"];

function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden pb-24 pt-32 md:pb-32 md:pt-44">
        <div className="aurora" aria-hidden="true" />
        <div className="absolute inset-0 grid-backdrop" aria-hidden="true" />
        <PixelField />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-background"
          aria-hidden="true"
        />

        <div className="container-x relative grid items-center gap-16 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <Reveal>
              <span className="glass-panel inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                <span className="dot-pulse" aria-hidden="true" />
                Dzeno Tech Nepal Pvt. Ltd.
              </span>
            </Reveal>
            <Reveal delay={100} variant="blur">
              <h1 className="mt-7 text-4xl font-semibold leading-[1.04] sm:text-5xl md:text-6xl lg:text-[4.25rem]">
                We Build Technology That{" "}
                <span className="text-gradient">Moves Businesses Forward.</span>
              </h1>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-7 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
                Dzeno Tech delivers innovative software, reliable IT services, and practical
                technology training designed to help businesses grow in a digital world.
              </p>
            </Reveal>
            <Reveal delay={300}>
              <div className="mt-10 flex flex-wrap gap-3">
                <Link
                  to="/contact"
                  className="btn-primary group inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold"
                >
                  Start a Project
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
                <Link
                  to="/services"
                  className="btn-ghost inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium text-foreground"
                >
                  Explore Our Services
                </Link>
              </div>
            </Reveal>
            <Reveal delay={400}>
              <ul className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted-foreground">
                {focusChips.map((c) => (
                  <li key={c} className="inline-flex items-center gap-2">
                    <span className="size-1.5 rotate-45 bg-cyan" aria-hidden="true" />
                    {c}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal
            delay={200}
            variant="scale"
            className="relative mx-auto w-full max-w-lg lg:max-w-none"
          >
            <div className="relative float-slow">
              <div className="conic-border rounded-[1.75rem] p-[2px]">
                <div className="overflow-hidden rounded-[1.65rem] bg-background">
                  <img
                    src={heroVisual}
                    alt="Abstract network of glowing connected nodes representing digital systems"
                    width={1280}
                    height={1280}
                    fetchPriority="high"
                    className="aspect-square w-full object-cover opacity-90 [filter:hue-rotate(-25deg)_saturate(1.1)]"
                  />
                </div>
              </div>

              <div className="glass-panel absolute -bottom-6 left-4 rounded-2xl px-5 py-4 shadow-[var(--shadow-elevated)] sm:left-8">
                <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  Engineering focus
                </p>
                <p className="mt-1.5 text-sm font-medium">Software · Cloud · AI · Security</p>
              </div>

              <div className="glass-panel absolute -right-2 top-8 hidden items-center gap-3 rounded-2xl px-4 py-3 shadow-[var(--shadow-elevated)] sm:flex lg:-right-6">
                <span className="inline-flex size-9 items-center justify-center rounded-xl bg-gradient-accent text-primary-foreground">
                  <Rocket className="size-4" />
                </span>
                <div>
                  <p className="text-sm font-semibold">Built to scale</p>
                  <p className="text-xs text-muted-foreground">Kathmandu, Nepal</p>
                </div>
              </div>

              {/* Floating pixels echoing the logo mark */}
              <span
                className="absolute -left-4 top-1/4 size-3 animate-pulse bg-cyan/80"
                aria-hidden="true"
              />
              <span
                className="absolute -left-8 top-1/3 size-2 bg-primary/70 [animation:float-y_6s_ease-in-out_infinite]"
                aria-hidden="true"
              />
              <span
                className="absolute -top-3 right-1/4 size-2.5 bg-cyan/60 [animation:float-y_7s_ease-in-out_infinite_reverse]"
                aria-hidden="true"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* SERVICES */}
      <section className="container-x py-24 md:py-32">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Services"
            title="Technology, Built Around Your Goals."
            description="Three practices, one standard of engineering. We shape each engagement around the outcome you need."
          />
          <Reveal delay={200}>
            <Link
              to="/services"
              className="group inline-flex shrink-0 items-center gap-2 text-sm font-medium text-cyan"
            >
              View all services
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </Reveal>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 120}>
              <Link
                to="/services"
                onPointerMove={trackSpotlight}
                className="spotlight-card group flex h-full flex-col overflow-hidden rounded-3xl transition-transform duration-500 hover:-translate-y-2"
              >
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={s.image}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover opacity-70 transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
                  <span className="absolute right-5 top-5 rounded-full border border-border bg-background/70 px-2.5 py-1 text-xs tracking-[0.2em] text-foreground/85 backdrop-blur">
                    {s.n}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-8 pt-2">
                  <span className="inline-flex size-12 items-center justify-center rounded-2xl border border-cyan/25 bg-primary/10 text-cyan transition-all duration-500 group-hover:bg-gradient-accent group-hover:text-primary-foreground">
                    <s.Icon className="size-6" strokeWidth={1.6} />
                  </span>
                  <h3 className="mt-6 text-xl font-semibold tracking-tight">{s.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {s.copy}
                  </p>
                  <span className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-foreground">
                    Learn More
                    <ArrowRight className="size-4 text-cyan transition-transform duration-300 group-hover:translate-x-1.5" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* WHY DZENO */}
      <section className="relative overflow-hidden py-24 md:py-32">
        <div className="container-x grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SectionHeading
              eyebrow="Why Dzeno"
              title="Technology Should Create Possibilities."
              description="Four principles shape every system we design, every line we ship, and every engineer we train."
            />
          </div>
          <div className="divide-y divide-border border-y border-border">
            {values.map((v, i) => (
              <Reveal key={v.n} delay={i * 100} variant="right">
                <div className="group relative grid gap-3 overflow-hidden px-2 py-8 md:grid-cols-[4rem_1fr] md:gap-6 md:px-6">
                  <span
                    className="absolute inset-0 origin-left scale-x-0 bg-gradient-to-r from-primary/12 to-transparent transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
                    aria-hidden="true"
                  />
                  <span className="relative text-sm tracking-[0.2em] text-cyan/80">{v.n}</span>
                  <div className="relative">
                    <h3 className="flex items-center justify-between text-2xl font-semibold tracking-tight md:text-3xl">
                      <span className="transition-colors duration-500 group-hover:text-cyan">
                        {v.title}
                      </span>
                      <ArrowUpRight className="size-6 -translate-x-2 text-cyan opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100" />
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground md:text-base">
                      {v.copy}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* TECHNOLOGY */}
      <section className="py-24 md:py-32">
        <div className="container-x">
          <SectionHeading
            align="center"
            eyebrow="Technology"
            title="Built With Modern Technology."
            description="We choose tools that keep systems fast, secure, and maintainable years after launch."
          />
        </div>
        <div className="mask-fade-x relative mt-14 space-y-4 overflow-hidden py-2">
          {[false, true].map((reverse) => (
            <div
              key={String(reverse)}
              className={`marquee-track gap-4 hover:[animation-play-state:paused] ${reverse ? "marquee-reverse" : ""}`}
            >
              {[...techCategories, ...techCategories].map(({ label, Icon }, i) => (
                <span
                  key={`${label}-${i}`}
                  aria-hidden={i >= techCategories.length || reverse ? true : undefined}
                  className="inline-flex items-center gap-3 whitespace-nowrap rounded-full border border-border bg-card/50 px-6 py-3.5 text-sm text-muted-foreground transition-colors duration-300 hover:border-cyan/50 hover:text-foreground"
                >
                  <Icon className="size-4 text-cyan" strokeWidth={1.8} />
                  {label}
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* PROCESS */}
      <section className="container-x py-24 md:py-32">
        <SectionHeading eyebrow="Process" title="From Idea to Impact." />
        <ProcessSteps />
      </section>

      {/* STATS */}
      <section className="container-x py-16 md:py-24">
        <div className="relative overflow-hidden rounded-3xl border border-border bg-card/40">
          <PixelField density={0.00006} />
          <div className="aurora opacity-60" aria-hidden="true" />
          <div className="relative grid gap-10 p-10 sm:grid-cols-2 md:p-14 lg:grid-cols-4">
            {stats.map((s, i) => (
              <Reveal
                key={s.label}
                delay={i * 100}
                className="lg:border-l lg:border-border lg:pl-8 lg:first:border-l-0 lg:first:pl-0"
              >
                <p className="text-4xl font-semibold tracking-tight md:text-5xl">
                  <span className="text-gradient">
                    <CountUp value={s.value} />
                  </span>
                </p>
                <p className="mt-3 text-sm text-muted-foreground">{s.label}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="container-x py-24 md:py-32">
        <Reveal variant="scale">
          <div className="conic-border rounded-[2rem] p-[1px]">
            <div className="relative overflow-hidden rounded-[calc(2rem-1px)] bg-background px-6 py-20 text-center md:py-28">
              <div className="aurora" aria-hidden="true" />
              <div className="absolute inset-0 grid-backdrop" aria-hidden="true" />
              <PixelField density={0.00008} />
              <div className="relative">
                <p className="eyebrow justify-center">
                  <Sparkles className="size-3.5" /> Let's work together
                </p>
                <h2 className="mx-auto mt-6 max-w-3xl text-4xl font-semibold leading-[1.05] sm:text-5xl md:text-6xl">
                  Have an Idea? <span className="text-gradient">Let's Build It.</span>
                </h2>
                <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
                  Tell us what you're trying to achieve. We'll help turn your idea into a practical
                  technology solution.
                </p>
                <div className="mt-10 flex flex-wrap justify-center gap-3">
                  <Link
                    to="/contact"
                    className="btn-primary group inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold"
                  >
                    Start a Conversation
                    <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                  <Link
                    to="/contact"
                    className="btn-ghost inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium"
                  >
                    Contact Dzeno Tech
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}

function ProcessSteps() {
  return (
    <Reveal as="div" className="relative mt-16">
      <div
        className="absolute left-[1.15rem] top-0 h-full w-px bg-border md:left-0 md:right-0 md:top-[1.15rem] md:h-px md:w-full"
        aria-hidden="true"
      >
        <div className="h-full w-full origin-top bg-gradient-accent transition-transform delay-300 duration-[1600ms] ease-[cubic-bezier(0.16,1,0.3,1)] md:origin-left [[data-shown]_&]:scale-100 scale-y-0 md:scale-x-0 md:scale-y-100" />
      </div>
      <ol className="relative grid gap-10 md:grid-cols-4">
        {process.map((p, i) => (
          <Reveal as="li" key={p.n} delay={300 + i * 180} className="group relative pl-14 md:pl-0">
            <span className="absolute left-0 top-0 inline-flex size-[2.3rem] items-center justify-center rounded-full border border-cyan/40 bg-background text-xs font-semibold text-cyan shadow-[0_0_0_6px_var(--background)] transition-all duration-500 group-hover:bg-gradient-accent group-hover:text-primary-foreground md:relative">
              {p.n}
            </span>
            <h3 className="mt-1 text-xl font-semibold tracking-tight md:mt-7">{p.title}</h3>
            <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{p.copy}</p>
          </Reveal>
        ))}
      </ol>
    </Reveal>
  );
}
