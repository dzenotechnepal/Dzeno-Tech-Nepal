import type { PointerEvent } from "react";

/**
 * Pointer handler for `.spotlight-card` elements: writes the cursor position
 * into --mx / --my so the CSS border glow follows the pointer.
 */
export function trackSpotlight(e: PointerEvent<HTMLElement>) {
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
  el.style.setProperty("--my", `${e.clientY - rect.top}px`);
}
