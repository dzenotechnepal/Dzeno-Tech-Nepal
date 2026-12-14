import type { ReactNode } from "react";

/**
 * Dark hero used at the top of every inner page. Uses CSS load animations
 * (not scroll observers) so the H1 is visible immediately for LCP.
 */
export function PageHero({
  eyebrow,
  title,
  subtitle,
  children,
  breadcrumbs,
}: {
  eyebrow: string;
  title: ReactNode;
  subtitle?: ReactNode | undefined;
  children?: ReactNode | undefined;
  breadcrumbs?: ReactNode | undefined;
}) {
  return (
    <section className="theme-dark relative overflow-hidden pb-20 pt-36 md:pb-28 md:pt-44">
      <div className="absolute inset-0 grid-backdrop" aria-hidden="true" />
      <div className="aurora" aria-hidden="true" />
      <div className="container-x relative">
        {breadcrumbs && (
          <div className="load-in mb-8" style={{ ["--d" as string]: "0ms" }}>
            {breadcrumbs}
          </div>
        )}
        <p className="eyebrow load-in" style={{ ["--d" as string]: "60ms" }}>
          {eyebrow}
        </p>
        <h1 className="text-display load-in mt-4 max-w-4xl" style={{ ["--d" as string]: "140ms" }}>
          {title}
        </h1>
        {subtitle && (
          <p className="text-lede load-in mt-6 max-w-2xl" style={{ ["--d" as string]: "240ms" }}>
            {subtitle}
          </p>
        )}
        {children && (
          <div className="load-in mt-10" style={{ ["--d" as string]: "340ms" }}>
            {children}
          </div>
        )}
      </div>
    </section>
  );
}
