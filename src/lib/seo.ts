import { SITE_URL, company } from "@/content/site";

/** 1200x630 social share image (regenerate with `npm run og-image`) */
const ORG_ID = `${SITE_URL}/#organization`;

export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.png`;

/**
 * Builds the per-route head: unique title, description, canonical URL and
 * matching Open Graph / Twitter tags. Use in every route's `head()`.
 */
export function seo({
  title,
  description,
  path,
  image = DEFAULT_OG_IMAGE,
  type = "website",
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article";
}) {
  const url = `${SITE_URL}${path === "/" ? "/" : path}`;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:type", content: type },
      { property: "og:site_name", content: company.name },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:image", content: image },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: `${company.name}: ${company.tagline}` },
      { property: "og:locale", content: "en_US" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: image },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}

export type Crumb = { name: string; path: string };

export function breadcrumbJsonLd(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: `${SITE_URL}${c.path}`,
    })),
  };
}

export function serviceJsonLd({
  name,
  serviceType,
  description,
  path,
}: {
  name: string;
  serviceType: string;
  description: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    serviceType,
    description,
    url: `${SITE_URL}${path}`,
    areaServed: "Worldwide",
    provider: { "@id": ORG_ID },
  };
}

/** Serialises structured data for a route's `head().scripts` */
export function jsonLd(data: unknown) {
  return { type: "application/ld+json", children: JSON.stringify(data) };
}

/**
 * Site-wide structured data: the company as an Organization and a
 * ProfessionalService, plus the WebSite. Rendered once in the root route.
 */
export function organizationJsonLd() {
  const sameAs = company.socials.map((s) => s.url);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "ProfessionalService"],
        "@id": ORG_ID,
        name: company.name,
        legalName: company.legalName,
        url: SITE_URL,
        logo: `${SITE_URL}/logo.png`,
        image: DEFAULT_OG_IMAGE,
        slogan: company.tagline,
        description:
          "Website, custom software and mobile app development company. We also build e-commerce stores and provide IT consultancy, digital marketing and SEO, and AI automation for startups and growing businesses worldwide.",
        email: company.infoEmail,
        telephone: company.phone,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Kathmandu",
          addressCountry: "NP",
        },
        areaServed: "Worldwide",
        knowsAbout: [
          "Custom software development",
          "SaaS development",
          "AI development",
          "Business process automation",
          "Mobile app development",
          "DevOps and cloud engineering",
        ],
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "sales",
          email: company.infoEmail,
          telephone: company.phone,
          availableLanguage: ["English", "Nepali"],
        },
        sameAs,
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: company.name,
        publisher: { "@id": ORG_ID },
        inLanguage: "en",
      },
    ],
  };
}
