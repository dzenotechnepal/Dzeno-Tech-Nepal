/**
 * Privacy-conscious Google Analytics 4.
 *
 * - The measurement ID comes from `VITE_GA_ID`; without it analytics is off.
 * - The GA script is only loaded after the visitor accepts analytics cookies.
 * - Every tracking call is a no-op until then, so components can call
 *   `trackEvent` / `trackCta` freely.
 */

type Gtag = (...args: unknown[]) => void;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: Gtag;
  }
}

export const GA_ID = (import.meta.env["VITE_GA_ID"] as string | undefined)?.trim() || undefined;

let loaded = false;
let enabled = false;

/** Loads GA4 (once). Call only after the visitor has consented. */
export function enableAnalytics() {
  if (!GA_ID || typeof window === "undefined") return;
  enabled = true;
  (window as unknown as Record<string, unknown>)[`ga-disable-${GA_ID}`] = false;
  if (loaded) {
    window.gtag?.("consent", "update", { analytics_storage: "granted" });
    return;
  }
  loaded = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // GA expects the `arguments` object itself
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag("consent", "default", {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  window.gtag("js", new Date());
  // Page views are sent manually on each client-side navigation
  window.gtag("config", GA_ID, { send_page_view: false });

  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`;
  document.head.appendChild(s);
}

/** Stops tracking and removes GA cookies after consent is withdrawn. */
export function disableAnalytics() {
  enabled = false;
  if (!GA_ID || typeof window === "undefined") return;
  (window as unknown as Record<string, unknown>)[`ga-disable-${GA_ID}`] = true;
  window.gtag?.("consent", "update", { analytics_storage: "denied" });
  const host = window.location.hostname;
  const domains = ["", host, `.${host}`, `.${host.split(".").slice(-3).join(".")}`];
  document.cookie
    .split(";")
    .map((c) => c.split("=")[0]!.trim())
    .filter((name) => name === "_ga" || name.startsWith("_ga_") || name === "_gid")
    .forEach((name) =>
      domains.forEach((d) => {
        document.cookie = `${name}=; Max-Age=0; path=/${d ? `; domain=${d}` : ""}`;
      }),
    );
}

export function trackPageView(path: string) {
  if (!enabled || !window.gtag) return;
  window.gtag("event", "page_view", {
    page_path: path,
    page_location: window.location.href,
    page_title: document.title,
  });
}

export function trackEvent(name: string, params: Record<string, unknown> = {}) {
  if (!enabled || typeof window === "undefined" || !window.gtag) return;
  window.gtag("event", name, params);
}

/** Standard event for any call-to-action click */
export function trackCta(label: string, location: string) {
  trackEvent("cta_click", { cta_label: label, cta_location: location });
}
