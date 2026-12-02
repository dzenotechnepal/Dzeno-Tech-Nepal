import { Link } from "@tanstack/react-router";
import { Linkedin, Facebook, Github, Mail } from "lucide-react";
// import logo from "@/assets/logo.png";
import logo from "/logo.png";

export function Footer() {
  return (
    <footer className="relative mt-24 overflow-hidden border-t border-border bg-background">
      <div
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan/70 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[48rem] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl"
        aria-hidden="true"
      />
      <div className="container-x relative grid gap-12 py-16 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="">
            <img
              src={logo}
              alt="Dzeno Tech logo"
              loading="lazy"
              width={681}
              height={214}
              className="h-14 w-auto"
            />
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
            We Build Technology That Moves Businesses Forward.
          </p>
          <div className="mt-6 flex gap-3">
            {[
              { Icon: Linkedin, label: "LinkedIn" },
              { Icon: Facebook, label: "Facebook" },
              { Icon: Github, label: "GitHub" },
              { Icon: Mail, label: "Email" },
            ].map(({ Icon, label }) => (
              <a
                key={label}
                href="#"
                aria-label={`${label} (placeholder link)`}
                className="inline-flex size-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-all duration-300 hover:-translate-y-1 hover:border-cyan/60 hover:bg-primary/10 hover:text-cyan"
              >
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-xs uppercase tracking-[0.2em] text-cyan">Company</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {[
              { to: "/about", label: "About Us" },
              // { to: "/team", label: "Team" },
              { to: "/careers", label: "Careers" },
              { to: "/contact", label: "Contact" },
            ].map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  className="inline-block text-muted-foreground transition-all duration-300 hover:translate-x-1 hover:text-foreground"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs uppercase tracking-[0.2em] text-cyan">Services</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {["Software Development", "IT Services", "IT Training"].map((s) => (
              <li key={s}>
                <Link
                  to="/services"
                  className="inline-block text-muted-foreground transition-all duration-300 hover:translate-x-1 hover:text-foreground"
                >
                  {s}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="hairline-top relative">
        <div className="container-x flex flex-col gap-4 py-6 pb-24 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:pb-6 sm:pr-32">
          <p>© 2026 Dzeno Tech Nepal Pvt. Ltd. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/privacy" className="transition-colors hover:text-foreground">
              Privacy Policy
            </Link>
            <Link to="/terms" className="transition-colors hover:text-foreground">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
