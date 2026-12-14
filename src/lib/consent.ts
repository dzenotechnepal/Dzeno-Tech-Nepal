/**
 * Cookie consent, stored in localStorage. Only analytics is optional;
 * nothing that needs consent runs until the visitor accepts.
 */

export type Consent = { analytics: boolean; version: number; updatedAt: string };

const KEY = "dzeno-consent";
/** Bump to ask everyone again (e.g. when new tracking is added) */
const VERSION = 1;
const OPEN_EVENT = "dzeno:open-consent";
const CHANGE_EVENT = "dzeno:consent-change";

export function getConsent(): Consent | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Consent;
    return parsed.version === VERSION ? parsed : null;
  } catch {
    return null;
  }
}

export function setConsent(analytics: boolean) {
  const value: Consent = { analytics, version: VERSION, updatedAt: new Date().toISOString() };
  try {
    window.localStorage.setItem(KEY, JSON.stringify(value));
  } catch {
    // Storage unavailable (private mode): the choice still applies for this visit
  }
  window.dispatchEvent(new CustomEvent<Consent>(CHANGE_EVENT, { detail: value }));
}

export function onConsentChange(fn: (c: Consent) => void) {
  const handler = (e: Event) => fn((e as CustomEvent<Consent>).detail);
  window.addEventListener(CHANGE_EVENT, handler);
  return () => window.removeEventListener(CHANGE_EVENT, handler);
}

/** Re-opens the cookie banner, e.g. from a "Cookie settings" link */
export function openConsentSettings() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

export function onOpenConsentSettings(fn: () => void) {
  window.addEventListener(OPEN_EVENT, fn);
  return () => window.removeEventListener(OPEN_EVENT, fn);
}
