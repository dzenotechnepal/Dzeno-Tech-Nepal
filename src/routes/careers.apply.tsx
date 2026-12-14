import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { Reveal } from "@/components/site/Reveal";
import { ApplicationForm } from "@/components/careers/ApplicationForm";
import { breadcrumbJsonLd, jsonLd, seo } from "@/lib/seo";

export const Route = createFileRoute("/careers/apply")({
  validateSearch: (search: Record<string, unknown>) => ({
    position:
      typeof search["position"] === "string" && search["position"].trim()
        ? search["position"].slice(0, 120)
        : "General Application",
  }),
  head: () => ({
    ...seo({
      title: "Apply for a Role | Dzeno Tech Nepal Careers",
      description:
        "Apply to join the Dzeno Tech Nepal engineering team. Send your details, portfolio and the role you are interested in.",
      path: "/careers/apply",
    }),
    scripts: [
      jsonLd(
        breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Careers", path: "/careers" },
          { name: "Apply", path: "/careers/apply" },
        ]),
      ),
    ],
  }),
  component: CareersApplication,
});

const tips = [
  "Link to work you're proud of: a portfolio, GitHub or a live project",
  "Be specific about the technologies you've used and what you did with them",
  "Tell us what kind of work you want to do next",
];

function CareersApplication() {
  const { position } = Route.useSearch();
  const general = position === "General Application";

  return (
    <>
      <PageHero
        breadcrumbs={
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Careers", path: "/careers" },
              { name: "Apply", path: "/careers/apply" },
            ]}
          />
        }
        eyebrow={general ? "General application" : "Apply"}
        title={general ? "Tell us about yourself" : position}
        subtitle="Tell us what you've built, what you want to learn, and where you can make an impact. Every application is read by our engineering team."
      />

      <section className="container-x py-14 md:py-20">
        <div className="grid gap-10 lg:grid-cols-[1.45fr_1fr] lg:gap-14">
          <Reveal>
            <ApplicationForm position={position} />
          </Reveal>

          <aside className="space-y-6 lg:pt-2">
            <Reveal delay={100}>
              <div className="rounded-2xl bg-surface p-7 md:p-8">
                <h2 className="text-lg font-semibold tracking-tight text-foreground">
                  What happens next
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  Your application goes directly to our hiring team. We review every application and
                  reach out to shortlisted candidates within 5–7 business days.
                </p>
              </div>
            </Reveal>
            <Reveal delay={180}>
              <div className="card-surface rounded-2xl p-7 md:p-8">
                <h2 className="text-lg font-semibold tracking-tight text-foreground">
                  Tips for a strong application
                </h2>
                <ul className="mt-5 space-y-3.5">
                  {tips.map((t) => (
                    <li
                      key={t}
                      className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground"
                    >
                      <span
                        className="mt-2 size-1.5 shrink-0 rounded-full bg-primary"
                        aria-hidden="true"
                      />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </aside>
        </div>
      </section>
    </>
  );
}
