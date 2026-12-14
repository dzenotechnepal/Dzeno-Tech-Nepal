import { useEffect, useRef, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { GA_ID, disableAnalytics, enableAnalytics, trackPageView } from "@/lib/analytics";
import { getConsent, onOpenConsentSettings, setConsent } from "@/lib/consent";

/**
 * Cookie banner and analytics bootstrap. Shown only when analytics is
 * configured (VITE_GA_ID) and the visitor hasn't chosen yet. Declining is
 * as easy as accepting, and the choice can be changed from the footer.
 */
export function CookieConsent() {
  const [open, setOpen] = useState(false);
  const [reopened, setReopened] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    if (!GA_ID) return;
    const c = getConsent();
    if (c?.analytics) enableAnalytics();
    if (!c) setOpen(true);
    return onOpenConsentSettings(() => {
      setReopened(true);
      setOpen(true);
    });
  }, []);

  // One page view per navigation. The new <title> is applied after the
  // route renders, so wait for it to change (up to 1s) before sending.
  const lastTitle = useRef<string | null>(null);
  useEffect(() => {
    const previous = lastTitle.current;
    let tries = 0;
    const id = window.setInterval(() => {
      tries += 1;
      if (previous === null || document.title !== previous || tries >= 20) {
        window.clearInterval(id);
        lastTitle.current = document.title;
        trackPageView(pathname);
      }
    }, 50);
    return () => window.clearInterval(id);
  }, [pathname]);

  useEffect(() => {
    if (open && reopened) headingRef.current?.focus();
  }, [open, reopened]);

  if (!open) return null;

  const choose = (analytics: boolean) => {
    setConsent(analytics);
    if (analytics) {
      enableAnalytics();
      trackPageView(window.location.pathname);
    } else {
      disableAnalytics();
    }
    setOpen(false);
    setReopened(false);
  };

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-title"
      aria-describedby="cookie-desc"
      className="fixed inset-x-3 bottom-3 z-[60] sm:inset-x-auto sm:bottom-5 sm:left-5 sm:max-w-sm"
      style={{ animation: "panel-in 0.45s var(--ease-out) both" }}
    >
      <div className="rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-elevated)]">
        <h2
          id="cookie-title"
          ref={headingRef}
          tabIndex={-1}
          className="text-[0.95rem] font-semibold text-foreground outline-none"
        >
          Can we use analytics cookies?
        </h2>
        <p id="cookie-desc" className="mt-2 text-sm leading-relaxed text-muted-foreground">
          They help us understand which pages are useful so we can improve the site. We don't use
          advertising cookies.{" "}
          <Link to="/privacy" hash="cookies" className="underline hover:text-foreground">
            Learn more
          </Link>
        </p>
        <div className="mt-4 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => choose(false)}
            className="btn-ghost rounded-full px-4 py-2.5 text-sm font-medium"
          >
            Decline
          </button>
          <button
            type="button"
            onClick={() => choose(true)}
            className="btn-primary rounded-full px-4 py-2.5 text-sm font-semibold"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
