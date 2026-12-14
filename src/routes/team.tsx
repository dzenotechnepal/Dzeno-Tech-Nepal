import { createFileRoute, redirect } from "@tanstack/react-router";

/** The former team page now lives on About; keep old links working. */
export const Route = createFileRoute("/team")({
  beforeLoad: () => {
    throw redirect({ to: "/about", statusCode: 301 });
  },
});
