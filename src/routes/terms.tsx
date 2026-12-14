import { createFileRoute } from "@tanstack/react-router";
import { breadcrumbJsonLd, jsonLd, seo } from "@/lib/seo";
import { LegalPage, type LegalSection } from "@/components/site/LegalPage";

export const Route = createFileRoute("/terms")({
  head: () => ({
    ...seo({
      title: "Terms of Use | Dzeno Tech Nepal",
      description: "The terms that apply when you use the Dzeno Tech Nepal Pvt. Ltd. website.",
      path: "/terms",
    }),
    scripts: [
      jsonLd(
        breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Terms of use", path: "/terms" },
        ]),
      ),
    ],
  }),
  component: Terms,
});

const sections: LegalSection[] = [
  {
    id: "use",
    title: "Use of this website",
    body: [
      "Content on this site is provided for general information about our services. You agree not to misuse the site or attempt to disrupt its operation.",
    ],
  },
  {
    id: "ip",
    title: "Intellectual property",
    body: [
      "All branding, text and visual material on this site belongs to Dzeno Tech Nepal Pvt. Ltd. unless stated otherwise. Client names and products are shown with reference to work we delivered and remain the property of their owners.",
    ],
  },
  {
    id: "inquiries",
    title: "Inquiries and proposals",
    body: [
      "Submitting an inquiry does not create a contract. Scope, timelines and fees are agreed in a separate written engagement.",
    ],
  },
  {
    id: "liability",
    title: "Limitation of liability",
    body: [
      "We aim to keep information accurate but make no warranty that the site is error-free or continuously available.",
    ],
  },
  {
    id: "changes",
    title: "Changes",
    body: [
      "These terms may be updated from time to time. Continued use of the site indicates acceptance of the current version.",
    ],
  },
];

function Terms() {
  return (
    <LegalPage
      title="Terms of use"
      path="/terms"
      intro="The terms that apply when you use this website."
      sections={sections}
    />
  );
}
