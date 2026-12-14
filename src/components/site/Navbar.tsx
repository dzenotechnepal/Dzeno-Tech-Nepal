import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Menu, X, ArrowRight, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { mainNav, servicePages, serviceCategories } from "@/content/site";
import { trackCta } from "@/lib/analytics";
import logo from "/logo.png";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const closeTimer = useRef<number | undefined>(undefined);
  const menuRef = useRef<HTMLLIElement>(null);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  // Close any open menu when the route changes
  useEffect(() => {
    setMobileOpen(false);
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen && !mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setMobileOpen(false);
      }
    };
    const onClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onClick);
    };
  }, [menuOpen, mobileOpen]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const openMenu = () => {
    window.clearTimeout(closeTimer.current);
    setMenuOpen(true);
  };
  const scheduleClose = () => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setMenuOpen(false), 140);
  };

  return (
    <header
      className={cn(
        "theme-dark fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-500",
        scrolled || menuOpen || mobileOpen
          ? "border-border bg-background/85 backdrop-blur-xl"
          : "border-transparent bg-transparent",
      )}
    >
      <a
        href="#main"
        className="sr-only rounded-md bg-primary px-4 py-2 text-sm text-primary-foreground focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-[60]"
      >
        Skip to content
      </a>
      <nav
        aria-label="Main"
        className="container-x flex h-16 items-center justify-between md:h-[4.5rem]"
      >
        <Link to="/" className="flex items-center" aria-label="Dzeno Tech Nepal home">
          <img
            src={logo}
            alt="Dzeno Tech"
            width={681}
            height={214}
            className="h-9 w-auto md:h-10"
          />
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {mainNav.map((item) =>
            item.to === "/services" ? (
              <li
                key={item.to}
                ref={menuRef}
                className="relative"
                onMouseEnter={openMenu}
                onMouseLeave={scheduleClose}
              >
                <button
                  type="button"
                  aria-expanded={menuOpen}
                  aria-controls="services-menu"
                  onClick={() => setMenuOpen((v) => !v)}
                  className={cn(
                    "inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-sm transition-colors",
                    menuOpen || pathname.startsWith("/services")
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  Services
                  <ChevronDown
                    className={cn(
                      "size-3.5 transition-transform duration-300",
                      menuOpen && "rotate-180",
                    )}
                    aria-hidden="true"
                  />
                </button>
                {menuOpen && <ServicesMenu onNavigate={() => setMenuOpen(false)} />}
              </li>
            ) : (
              <li key={item.to}>
                <Link
                  to={item.to}
                  activeProps={{ className: "text-foreground" }}
                  inactiveProps={{ className: "text-muted-foreground hover:text-foreground" }}
                  className="block rounded-full px-3.5 py-2 text-sm transition-colors"
                >
                  {item.label}
                </Link>
              </li>
            ),
          )}
        </ul>

        <div className="flex items-center gap-2">
          <Link
            to="/contact"
            onClick={() => trackCta("Discuss your project", "navbar")}
            className="btn-primary hidden items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold sm:inline-flex"
          >
            Discuss your project
          </Link>
          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex size-10 items-center justify-center rounded-full text-foreground transition-colors hover:bg-secondary lg:hidden"
          >
            {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      {mobileOpen && <MobileMenu />}
    </header>
  );
}

function ServicesMenu({ onNavigate }: { onNavigate: () => void }) {
  return (
    <div
      id="services-menu"
      className="absolute left-1/2 top-full w-[min(56rem,calc(100vw-3rem))] -translate-x-[38%] pt-3"
    >
      <div
        className="grid grid-cols-[1fr_1fr_1fr_15rem] overflow-hidden rounded-2xl border border-border bg-card shadow-[0_30px_80px_-30px_rgb(0_0_0/0.7)]"
        style={{ animation: "panel-in 0.28s var(--ease-out)" }}
      >
        {serviceCategories.map((cat, ci) => (
          <div key={cat.id} className="p-5">
            <p className="px-3 text-xs font-medium text-muted-foreground">{cat.name}</p>
            <ul className="mt-3 space-y-0.5">
              {servicePages
                .filter((p) => p.category === cat.id)
                .map((p, i) => (
                  <li
                    key={p.slug}
                    style={{
                      animation: `panel-in 0.4s var(--ease-out) ${60 + ci * 50 + i * 40}ms both`,
                    }}
                  >
                    <Link
                      to="/services/$slug"
                      params={{ slug: p.slug }}
                      onClick={onNavigate}
                      className="group block rounded-xl px-3 py-2.5 transition-colors hover:bg-secondary"
                    >
                      <span className="flex items-center justify-between text-sm font-medium text-foreground">
                        {p.name}
                        <ArrowRight className="size-3.5 -translate-x-1 text-cyan opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
                      </span>
                      <span className="mt-0.5 block text-xs text-muted-foreground">{p.blurb}</span>
                    </Link>
                  </li>
                ))}
            </ul>
          </div>
        ))}
        <div className="flex flex-col justify-between border-l border-border bg-secondary/40 p-6">
          <div>
            <p className="text-sm font-medium text-foreground">Not sure where to start?</p>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
              Book a technical consultation. We'll review your goals and recommend the right
              approach.
            </p>
          </div>
          <div className="mt-6 space-y-2">
            <Link
              to="/contact"
              onClick={() => {
                trackCta("Book a technical consultation", "services_menu");
                onNavigate();
              }}
              className="btn-primary flex items-center justify-center rounded-full px-4 py-2.5 text-xs font-semibold"
            >
              Book a consultation
            </Link>
            <Link
              to="/services"
              onClick={onNavigate}
              className="block text-center text-xs text-muted-foreground transition-colors hover:text-foreground"
            >
              View all services
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

function MobileMenu() {
  return (
    <div
      id="mobile-menu"
      className="h-[calc(100dvh-4rem)] overflow-y-auto border-t border-border bg-background lg:hidden"
      style={{ animation: "panel-in 0.3s var(--ease-out)" }}
    >
      <div className="container-x py-6">
        <p className="text-xs font-medium text-muted-foreground">Services</p>
        <ul className="mt-3 grid gap-1 sm:grid-cols-2">
          {servicePages.map((p, i) => (
            <li
              key={p.slug}
              style={{ animation: `panel-in 0.4s var(--ease-out) ${i * 30}ms both` }}
            >
              <Link
                to="/services/$slug"
                params={{ slug: p.slug }}
                className="block rounded-xl px-3 py-2.5 text-base text-foreground transition-colors hover:bg-secondary"
              >
                {p.name}
              </Link>
            </li>
          ))}
        </ul>
        <ul className="mt-6 border-t border-border pt-4">
          {[
            { to: "/services", label: "All services" },
            ...mainNav.filter((n) => n.to !== "/services"),
            { to: "/careers", label: "Careers" },
          ].map((item) => (
            <li key={item.to}>
              <Link
                to={item.to}
                activeProps={{ className: "text-foreground" }}
                inactiveProps={{ className: "text-muted-foreground" }}
                className="block py-3 text-lg tracking-tight transition-colors hover:text-foreground"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <Link
          to="/contact"
          onClick={() => trackCta("Discuss your project", "mobile_menu")}
          className="btn-primary mt-6 flex items-center justify-center gap-2 rounded-full px-5 py-3.5 text-sm font-semibold"
        >
          Discuss your project <ArrowRight className="size-4" />
        </Link>
      </div>
    </div>
  );
}
