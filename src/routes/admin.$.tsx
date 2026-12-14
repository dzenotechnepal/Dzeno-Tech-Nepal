import { createFileRoute } from "@tanstack/react-router";

/**
 * Matches old deep links such as /admin/login so they resolve instead of
 * 404ing; the parent /admin route redirects them to the admin app.
 */
export const Route = createFileRoute("/admin/$")({});
