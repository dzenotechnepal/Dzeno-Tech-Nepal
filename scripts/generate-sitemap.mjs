// Generates public/sitemap.xml from the site's content, so new service
// pages are included automatically. Runs before every build (npm "prebuild").
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { SITE_URL, servicePages } from "../src/content/site.ts";

const paths = [
  "/",
  "/services",
  ...servicePages.map((s) => `/services/${s.slug}`),
  "/industries",
  "/case-studies",
  "/engagement-models",
  "/about",
  "/contact",
  "/careers",
  "/privacy",
  "/terms",
];

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((p) => `  <url><loc>${SITE_URL}${p}</loc></url>`).join("\n")}
</urlset>
`;

const out = fileURLToPath(new URL("../public/sitemap.xml", import.meta.url));
writeFileSync(out, xml);
console.log(`sitemap.xml: ${paths.length} URLs`);
