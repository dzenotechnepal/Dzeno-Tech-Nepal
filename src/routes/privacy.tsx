import { createFileRoute } from "@tanstack/react-router";
import { breadcrumbJsonLd, jsonLd, seo } from "@/lib/seo";
import { LegalPage, type LegalSection } from "@/components/site/LegalPage";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    ...seo({
      title: "Privacy Policy | Dzeno Tech Nepal",
      description:
        "How Dzeno Tech Nepal Pvt. Ltd. collects, uses and protects personal information submitted through this website.",
      path: "/privacy",
    }),
    scripts: [
      jsonLd(
        breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Privacy policy", path: "/privacy" },
        ]),
      ),
    ],
  }),
  component: Privacy,
});

const sections: LegalSection[] = [
  {
    id: "collect",
    title: "Information we collect",
    body: [
      "Through our project inquiry form we collect the details you submit: name, email, company, country, phone number (if you ask us to call), the service you're interested in, your budget range, your preferred way to be contacted and your message. We also record the page the form was sent from.",
      "If you apply for a role, we collect your name, email, phone number, portfolio or LinkedIn link, the position and application type, and the message you send us.",
    ],
  },
  {
    id: "use",
    title: "How we use it",
    body: [
      "Your information is used to respond to your inquiry or application, prepare proposals, and keep a record of our correspondence. We do not sell or rent it.",
    ],
  },
  {
    id: "cookies",
    title: "Cookies and analytics",
    body: [
      'If you accept analytics cookies, we use Google Analytics to understand how visitors use this site, such as which pages are viewed and which buttons are clicked. Google Analytics is not loaded unless you accept, and we don\'t use advertising cookies. You can change your choice at any time using "Cookie settings" in the footer.',
      "The live chat widget, provided by tawk.to, sets its own cookies so that your conversation continues between pages.",
    ],
  },
  {
    id: "sharing",
    title: "Sharing",
    body: [
      "Information is shared only with team members involved in your inquiry, application or engagement, with service providers that host or deliver our systems on our behalf (such as hosting, database and email providers), or where required by applicable law.",
    ],
  },
  {
    id: "retention",
    title: "Retention and security",
    body: [
      "We keep inquiry and application records for as long as needed for business and legal purposes, protected by reasonable technical and organisational safeguards.",
    ],
  },
  {
    id: "choices",
    title: "Your choices",
    body: [
      "You may request access to, correction of, or deletion of the information you have shared with us at any time by emailing us.",
    ],
  },
];

function Privacy() {
  return (
    <LegalPage
      title="Privacy policy"
      path="/privacy"
      intro="What we collect through this website, why, and the choices you have."
      sections={sections}
    />
  );
}
