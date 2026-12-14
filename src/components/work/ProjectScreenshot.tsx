import type { Project } from "@/content/work";
import ieats from "@/assets/work/ieats.webp";
import prayosha from "@/assets/work/prayosha-trip-nepal.webp";

/** Captured landing pages of live client products (1200 × 2250 WebP). */
const screenshots: Record<string, string> = {
  ieats,
  "prayosha-trip-nepal": prayosha,
};

export function hasScreenshot(p: Project) {
  return p.id in screenshots;
}

/** What the window's address bar shows: the host, or the product name for bare IPs. */
function addressLabel(p: Project) {
  if (!p.url) return p.client ?? p.title;
  const host = new URL(p.url).hostname.replace(/^www\./, "");
  return /^\d+(\.\d+){3}$/.test(host) ? (p.client ?? p.title) : host;
}

/**
 * A real screenshot of the product's landing page in a browser window.
 * Hovering (or focusing the card) scrolls slowly down the captured page.
 */
export function ProjectScreenshot({
  project: p,
  tall = false,
}: {
  project: Project;
  tall?: boolean;
}) {
  const src = screenshots[p.id];
  if (!src) return null;
  return (
    <figure className="overflow-hidden rounded-xl border border-border bg-card shadow-[var(--shadow-elevated)]">
      <div
        className="flex items-center gap-3 border-b border-border bg-surface px-3.5 py-2.5"
        aria-hidden="true"
      >
        <span className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-border" />
          <span className="size-2.5 rounded-full bg-border" />
          <span className="size-2.5 rounded-full bg-border" />
        </span>
        <span className="mx-auto max-w-[60%] truncate rounded-md bg-background px-3 py-1 text-[11px] text-muted-foreground">
          {addressLabel(p)}
        </span>
        <span className="w-[42px]" />
      </div>
      <div
        className={`relative overflow-hidden bg-surface ${tall ? "aspect-[16/10] lg:aspect-[4/5]" : "aspect-[16/10]"}`}
      >
        <img
          src={src}
          alt={`Landing page of ${p.client ?? p.title}, built by Dzeno Tech Nepal`}
          width={1200}
          height={2250}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 size-full object-cover object-top transition-[object-position] duration-[9000ms] ease-linear group-hover:object-bottom group-focus-within:object-bottom motion-reduce:transition-none motion-reduce:group-hover:object-top motion-reduce:group-focus-within:object-top"
        />
      </div>
      <figcaption className="sr-only">Screenshot of the live product</figcaption>
    </figure>
  );
}
