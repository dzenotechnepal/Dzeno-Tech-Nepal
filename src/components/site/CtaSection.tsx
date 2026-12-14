import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { Reveal } from "./Reveal";
import { trackCta } from "@/lib/analytics";
import { company } from "@/content/site";

/**
 * Closing call to action shared by every page. A dark panel with the
 * primary CTA and a plain email fallback, so contact is always one click away.
 */
export function CtaSection({
  title = "Have a product to build or a process to automate?",
  description = "Tell us where you are and what you need. You'll talk directly with an engineer, and get a clear recommendation on scope, approach and next steps.",
  primaryLabel = "Discuss your project",
  location = "footer_cta",
  service,
}: {
  title?: ReactNode;
  description?: ReactNode;
  primaryLabel?: string;
  location?: string;
  /** Service slug to pre-select on the contact form */
  service?: string | undefined;
}) {
  return (
    <section className="container-x section-y">
      <Reveal>
        <div className="theme-dark relative overflow-hidden rounded-[1.75rem] px-6 py-16 md:px-16 md:py-20">
          <div className="absolute inset-0 grid-backdrop" aria-hidden="true" />
          <div className="aurora" aria-hidden="true" />
          <div className="relative grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-end">
            <div>
              <h2 className="text-h2 max-w-2xl">{title}</h2>
              <p className="text-lede mt-5 max-w-xl">{description}</p>
            </div>
            <div className="flex flex-col gap-4 lg:items-end">
              <Link
                to="/contact"
                search={service ? { service } : {}}
                onClick={() => trackCta(primaryLabel, location)}
                className="btn-primary group inline-flex items-center justify-center gap-2 rounded-full px-7 py-4 text-sm font-semibold"
              >
                {primaryLabel}
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <a
                href={`mailto:${company.email}`}
                className="text-sm text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
              >
                or email {company.email}
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
