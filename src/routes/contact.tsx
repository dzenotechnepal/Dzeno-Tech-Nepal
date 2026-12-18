import { createFileRoute } from "@tanstack/react-router";
import { CalendarClock, Clock, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { Reveal } from "@/components/site/Reveal";
import { InquiryForm } from "@/components/contact/InquiryForm";
import { company, servicePages } from "@/content/site";
import { breadcrumbJsonLd, jsonLd, seo } from "@/lib/seo";
import { trackEvent } from "@/lib/analytics";

type Search = { service?: string };

export const Route = createFileRoute("/contact")({
  validateSearch: (search: Record<string, unknown>): Search =>
    typeof search["service"] === "string" ? { service: search["service"] } : {},
  head: () => ({
    ...seo({
      title: "Contact Dzeno Tech Nepal — Discuss Your Website, Software or App Project",
      description:
        "Tell us about your software, SaaS, AI automation or mobile app project. An engineer will review it and reply within one business day with next steps.",
      path: "/contact",
    }),
    scripts: [
      jsonLd(
        breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ]),
      ),
    ],
  }),
  component: Contact,
});

/** Optional scheduling link (Calendly, Cal.com, etc.); hidden when not configured */
const bookingUrl = import.meta.env["VITE_BOOKING_URL"] as string | undefined;

const nextSteps = [
  {
    title: "We review your inquiry",
    copy: "An engineer reads it and replies within one business day, usually with a few clarifying questions.",
  },
  {
    title: "Discovery call",
    copy: "A 30-minute conversation about your goals, users, constraints and timeline.",
  },
  {
    title: "Recommendation and proposal",
    copy: "A written proposal with the suggested approach, team, timeline and cost.",
  },
];

function Contact() {
  const { service } = Route.useSearch();
  const initialService = servicePages.find((s) => s.slug === service)?.name ?? service;
  const linkedin = company.socials.find((s) => s.name === "LinkedIn");

  return (
    <>
      <PageHero
        breadcrumbs={
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Contact", path: "/contact" },
            ]}
          />
        }
        eyebrow="Contact"
        title="Tell us about your project"
        subtitle="Share what you're building or the process you want to improve. You'll hear back from an engineer, not a sales team."
      />

      <section className="container-x py-14 md:py-20">
        <div className="grid gap-10 lg:grid-cols-[1.45fr_1fr] lg:gap-14">
          <Reveal>
            <InquiryForm initialService={initialService} />
          </Reveal>

          <aside className="space-y-6 lg:pt-2">
            <Reveal delay={100}>
              <div className="rounded-2xl bg-surface p-7 md:p-8">
                <h2 className="text-lg font-semibold tracking-tight text-foreground">
                  What happens next
                </h2>
                <ol className="relative mt-6 space-y-6">
                  <span
                    className="absolute bottom-3 left-[0.6875rem] top-3 w-px bg-border"
                    aria-hidden="true"
                  />
                  {nextSteps.map((s, i) => (
                    <li key={s.title} className="relative flex gap-4">
                      <span className="relative z-10 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
                        {i + 1}
                      </span>
                      <div>
                        <h3 className="font-medium text-foreground">{s.title}</h3>
                        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                          {s.copy}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>

            {bookingUrl && (
              <Reveal delay={160}>
                <a
                  href={bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent("booking_click", { location: "contact" })}
                  className="theme-dark group flex items-center gap-4 rounded-2xl p-6 transition-transform duration-500 hover:-translate-y-0.5"
                >
                  <CalendarClock className="size-6 shrink-0 text-cyan" aria-hidden="true" />
                  <span>
                    <span className="block font-medium text-foreground">Prefer to talk first?</span>
                    <span className="mt-0.5 block text-sm text-muted-foreground">
                      Book a 30-minute call at a time that suits you
                    </span>
                  </span>
                </a>
              </Reveal>
            )}

            <Reveal delay={220}>
              <div className="card-surface rounded-2xl p-7 md:p-8">
                <h2 className="text-lg font-semibold tracking-tight text-foreground">
                  Contact us directly
                </h2>
                <ul className="mt-5 space-y-4 text-sm">
                  <ContactRow Icon={Mail} label="Email">
                    <span className="flex flex-col gap-1">
                      {[company.infoEmail, company.email].map((address) => (
                        <a
                          key={address}
                          href={`mailto:${address}`}
                          onClick={() => trackEvent("email_click", { location: "contact" })}
                          className="break-all text-foreground transition-colors hover:text-primary"
                        >
                          {address}
                        </a>
                      ))}
                    </span>
                  </ContactRow>
                  <ContactRow Icon={Phone} label="Phone">
                    <a
                      href={company.phoneHref}
                      onClick={() => trackEvent("phone_click", { location: "contact" })}
                      className="text-foreground transition-colors hover:text-primary"
                    >
                      {company.phone}
                    </a>
                  </ContactRow>
                  <ContactRow Icon={MapPin} label="Location">
                    <span className="text-foreground">{company.location}</span>
                  </ContactRow>
                  <ContactRow Icon={Clock} label="Time zone">
                    <span className="text-foreground">{company.timezone}</span>
                  </ContactRow>
                  {linkedin && (
                    <ContactRow Icon={Linkedin} label="LinkedIn">
                      <a
                        href={linkedin.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-foreground transition-colors hover:text-primary"
                      >
                        Follow {company.name}
                      </a>
                    </ContactRow>
                  )}
                </ul>
              </div>
            </Reveal>
          </aside>
        </div>
      </section>
    </>
  );
}

function ContactRow({
  Icon,
  label,
  children,
}: {
  Icon: typeof Mail;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <li className="flex items-start gap-3.5">
      <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-accent text-primary">
        <Icon className="size-4" aria-hidden="true" />
      </span>
      <span>
        <span className="block text-xs text-muted-foreground">{label}</span>
        {children}
      </span>
    </li>
  );
}
