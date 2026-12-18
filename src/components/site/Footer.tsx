import { Link } from "@tanstack/react-router";
import { GA_ID, trackEvent } from "@/lib/analytics";
import { openConsentSettings } from "@/lib/consent";
import { Mail, MapPin, Phone } from "lucide-react";
import { company, servicePages } from "@/content/site";
import logo from "/logo.png";

const companyLinks = [
  { to: "/about", label: "About us" },
  { to: "/case-studies", label: "Work" },
  { to: "/industries", label: "Industries" },
  { to: "/engagement-models", label: "Engagement models" },
  { to: "/careers", label: "Careers" },
  { to: "/contact", label: "Contact" },
] as const;

export function Footer() {
  return (
    <footer className="theme-dark relative overflow-hidden border-t border-border">
      <div className="container-x relative grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.1fr] lg:py-20">
        <div>
          <img
            src={logo}
            alt="Dzeno Tech"
            loading="lazy"
            width={681}
            height={214}
            className="h-10 w-auto"
          />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted-foreground">
            Websites, custom software and mobile apps for startups and growing businesses. From idea
            to production.
          </p>
          <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-sm">
            {company.socials.map((s) => (
              <li key={s.name}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  {s.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <FooterColumn title="Services">
          {servicePages.map((p) => (
            <li key={p.slug}>
              <Link
                to="/services/$slug"
                params={{ slug: p.slug }}
                className="text-muted-foreground transition-colors hover:text-foreground"
              >
                {p.name}
              </Link>
            </li>
          ))}
        </FooterColumn>

        <FooterColumn title="Company">
          {companyLinks.map((l) => (
            <li key={l.to}>
              <Link
                to={l.to}
                className="text-muted-foreground transition-colors hover:text-foreground"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </FooterColumn>

        <FooterColumn title="Contact">
          {[company.infoEmail, company.email].map((address) => (
            <li key={address}>
              <a
                href={`mailto:${address}`}
                onClick={() => trackEvent("email_click", { location: "footer" })}
                className="inline-flex items-start gap-2.5 break-all text-muted-foreground transition-colors hover:text-foreground"
              >
                <Mail className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                {address}
              </a>
            </li>
          ))}
          <li>
            <a
              href={company.phoneHref}
              onClick={() => trackEvent("phone_click", { location: "footer" })}
              className="inline-flex items-start gap-2.5 text-muted-foreground transition-colors hover:text-foreground"
            >
              <Phone className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              {company.phone}
            </a>
          </li>
          <li className="inline-flex items-start gap-2.5 text-muted-foreground">
            <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            <span>
              {company.location}
              <br />
              <span className="text-xs">Working with clients worldwide</span>
            </span>
          </li>
        </FooterColumn>
      </div>

      <div className="border-t border-border">
        <div className="container-x flex flex-col gap-3 py-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:pr-28">
          <p>
            © {new Date().getFullYear()} {company.legalName}. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link to="/privacy" className="transition-colors hover:text-foreground">
              Privacy policy
            </Link>
            <Link to="/terms" className="transition-colors hover:text-foreground">
              Terms
            </Link>
            {GA_ID && (
              <button
                type="button"
                onClick={openConsentSettings}
                className="transition-colors hover:text-foreground"
              >
                Cookie settings
              </button>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="text-sm font-medium text-foreground">{title}</h2>
      <ul className="mt-5 space-y-3 text-sm">{children}</ul>
    </div>
  );
}
