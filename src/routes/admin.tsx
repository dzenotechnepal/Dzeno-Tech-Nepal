import { createFileRoute, redirect } from "@tanstack/react-router";
import { ADMIN_URL } from "@/content/site";

/**
 * The company admin lives in its own app. Send any old /admin links there.
 */
export const Route = createFileRoute("/admin")({
  beforeLoad: () => {
    throw redirect({ href: ADMIN_URL, statusCode: 301 });
  },
});
