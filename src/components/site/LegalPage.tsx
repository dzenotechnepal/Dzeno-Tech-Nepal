import { useEffect, useState } from "react";
import { Mail } from "lucide-react";
import { PageHero } from "./PageHero";
import { Breadcrumbs } from "./Breadcrumbs";
import { company } from "@/content/site";
import { cn } from "@/lib/utils";

export type LegalSection = { id: string; title: string; body: string[] };

/**
 * Shared layout for policy pages: a contents list that follows the reader
 * on desktop, comfortable line lengths, and a contact box at the end.
 */
export function LegalPage({
  title,
  path,
  intro,
  sections,
}: {
  title: string;
  path: string;
  intro: string;
  sections: LegalSection[];
}) {
  const [active, setActive] = useState(sections[0]?.id);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-30% 0px -60% 0px" },
    );
    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [sections]);

  return (
    <>
      <PageHero
        breadcrumbs={
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: title, path },
            ]}
          />
        }
        eyebrow="Legal"
        title={title}
        subtitle={intro}
      />

      <div className="container-x grid gap-12 py-14 md:py-20 lg:grid-cols-[14rem_1fr] lg:gap-16">
        <nav aria-label="On this page" className="hidden lg:block">
          <div className="sticky top-28">
            <p className="text-sm font-medium text-foreground">On this page</p>
            <ul className="mt-4 space-y-1 border-l border-border">
              {sections.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    aria-current={active === s.id ? "true" : undefined}
                    className={cn(
                      "-ml-px block border-l-2 py-1.5 pl-4 text-sm transition-colors duration-300",
                      active === s.id
                        ? "border-primary text-foreground"
                        : "border-transparent text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        <article className="max-w-[42rem]">
          {sections.map((s, i) => (
            <section
              key={s.id}
              id={s.id}
              aria-labelledby={`${s.id}-h`}
              className={cn("scroll-mt-24", i > 0 && "mt-12 border-t border-border pt-12")}
            >
              <h2
                id={`${s.id}-h`}
                className="text-xl font-semibold tracking-tight text-foreground md:text-2xl"
              >
                {s.title}
              </h2>
              {s.body.map((p) => (
                <p key={p} className="mt-4 text-[1.0625rem] leading-[1.75] text-muted-foreground">
                  {p}
                </p>
              ))}
            </section>
          ))}

          <div className="mt-14 flex flex-col gap-4 rounded-2xl bg-surface p-6 sm:flex-row sm:items-center sm:justify-between md:p-7">
            <div>
              <p className="font-medium text-foreground">Questions about this page?</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Contact {company.legalName} and we'll get back to you.
              </p>
            </div>
            <a
              href={`mailto:${company.email}`}
              className="btn-ghost inline-flex shrink-0 items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium"
            >
              <Mail className="size-4" aria-hidden="true" />
              {company.email}
            </a>
          </div>

          {import.meta.env.DEV && (
            <p className="mt-8 rounded-xl border-2 border-dashed border-amber-400 bg-amber-50 p-4 text-sm text-amber-900">
              Placeholder (visible in development only): this text is a starting point. Have it
              reviewed by a legal advisor before launch.
            </p>
          )}
        </article>
      </div>
    </>
  );
}
