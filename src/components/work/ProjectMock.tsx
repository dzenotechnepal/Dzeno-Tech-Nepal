import type { MockKind } from "@/content/work";

/**
 * Lightweight, decorative UI illustrations for projects (not screenshots).
 * Built from HTML/CSS so they stay sharp and weigh nothing.
 */
export function ProjectMock({ kind }: { kind: MockKind }) {
  if (kind === "chat") return <ChatMock />;
  if (kind === "dashboard") return <DashboardMock />;
  if (kind === "mobile") return <MobileMock />;
  if (kind === "marketplace") return <MarketplaceMock />;
  if (kind === "travel") return <TravelMock />;
  return <DocumentsMock />;
}

function ChatMock() {
  return (
    <div
      aria-hidden="true"
      className="mx-auto mt-6 max-w-md rounded-xl border border-border bg-card p-4 shadow-[var(--shadow-elevated)]"
    >
      <div className="ml-auto w-fit max-w-[75%] rounded-2xl rounded-br-sm bg-primary px-3.5 py-2 text-xs text-primary-foreground">
        How do I export invoices to CSV?
      </div>
      <div className="mt-3 max-w-[85%] rounded-2xl rounded-bl-sm bg-secondary px-3.5 py-2.5 text-xs leading-relaxed text-secondary-foreground">
        Go to Billing, open Invoices, then choose Export. You can filter by date first.
        <span className="mt-2 flex gap-1.5">
          <span className="rounded bg-card px-1.5 py-0.5 text-[11px] text-muted-foreground">
            Source: Billing guide
          </span>
        </span>
      </div>
      <div className="mt-3 flex items-center gap-1 pl-1">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="size-1.5 rounded-full bg-muted-foreground/50"
            style={{ animation: `float-y 1.2s ease-in-out ${i * 0.15}s infinite` }}
          />
        ))}
      </div>
    </div>
  );
}

function DashboardMock() {
  const bars = [42, 58, 35, 71, 64, 82, 55, 90, 68, 76];
  return (
    <div
      aria-hidden="true"
      className="mx-auto mt-6 max-w-md rounded-xl border border-border bg-card p-4 shadow-[var(--shadow-elevated)]"
    >
      <div className="grid grid-cols-3 gap-2">
        {[
          ["On time", "bg-success"],
          ["At risk", "bg-amber-500"],
          ["Delayed", "bg-destructive"],
        ].map(([label, color]) => (
          <div key={label} className="rounded-lg border border-border p-2.5">
            <span className={`block h-1 w-6 rounded-full ${color}`} />
            <span className="mt-2 block text-[11px] text-muted-foreground">{label}</span>
            <span className="mt-1 block h-2 w-10 rounded bg-secondary" />
          </div>
        ))}
      </div>
      <div className="mt-3 flex h-24 items-end gap-1.5 rounded-lg border border-border p-2.5">
        {bars.map((h, i) => (
          <span
            key={i}
            className="flex-1 origin-bottom rounded-sm bg-primary/80 transition-transform duration-700 group-hover:scale-y-110"
            style={{ height: `${h}%`, transitionDelay: `${i * 30}ms` }}
          />
        ))}
      </div>
    </div>
  );
}

function MobileMock() {
  const jobs = [
    ["Boiler service", "09:30", "bg-success"],
    ["Air-con repair", "11:00", "bg-primary"],
    ["Safety inspection", "14:15", "bg-muted-foreground/40"],
  ];
  return (
    <div
      aria-hidden="true"
      className="mx-auto mt-6 w-44 rounded-[1.75rem] border-4 border-foreground/85 bg-card p-2.5 shadow-[var(--shadow-elevated)]"
    >
      <div className="mx-auto h-1.5 w-12 rounded-full bg-foreground/80" />
      <p className="mt-3 px-1 text-[11px] font-semibold text-foreground">Today's jobs</p>
      <ul className="mt-2 space-y-1.5">
        {jobs.map(([name, time, color], i) => (
          <li
            key={name}
            className="flex items-center gap-2 rounded-lg border border-border px-2 py-1.5 transition-transform duration-500 group-hover:translate-x-0.5"
            style={{ transitionDelay: `${i * 60}ms` }}
          >
            <span className={`size-1.5 shrink-0 rounded-full ${color}`} />
            <span className="flex-1 truncate text-[11px] text-foreground">{name}</span>
            <span className="text-[11px] text-muted-foreground">{time}</span>
          </li>
        ))}
      </ul>
      <div className="mt-2 rounded-lg bg-primary py-1.5 text-center text-[11px] font-medium text-primary-foreground">
        Start job
      </div>
    </div>
  );
}

function DocumentsMock() {
  const fields = [
    ["Supplier", "w-20", "98%"],
    ["Invoice no.", "w-12", "99%"],
    ["Total", "w-10", "97%"],
    ["PO match", "w-14", "Review"],
  ];
  return (
    <div aria-hidden="true" className="mx-auto mt-6 flex max-w-md items-center gap-3">
      <div className="w-28 shrink-0 rotate-[-3deg] rounded-lg border border-border bg-card p-3 shadow-[var(--shadow-elevated)] transition-transform duration-700 group-hover:rotate-0">
        <span className="block h-2 w-12 rounded bg-foreground/70" />
        {[0, 1, 2, 3, 4].map((i) => (
          <span
            key={i}
            className="mt-2 block h-1.5 rounded bg-secondary"
            style={{ width: `${90 - i * 12}%` }}
          />
        ))}
        <span className="mt-3 block h-2 w-10 rounded bg-primary/70" />
      </div>
      <div className="h-px w-6 shrink-0 bg-gradient-accent" />
      <div className="flex-1 rounded-xl border border-border bg-card p-3 shadow-[var(--shadow-elevated)]">
        {fields.map(([label, w, conf]) => (
          <div
            key={label}
            className="flex items-center justify-between gap-2 border-b border-border py-1.5 last:border-0"
          >
            <span className="text-[11px] text-muted-foreground">{label}</span>
            <span className={`h-1.5 rounded bg-secondary ${w}`} />
            <span
              className={`rounded px-1.5 py-0.5 text-[11px] ${conf === "Review" ? "bg-amber-100 text-amber-800" : "bg-green-50 text-green-700"}`}
            >
              {conf}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function MarketplaceMock() {
  const venues = [
    ["Harbour Grill", "Seafood", "Gold", "bg-amber-400"],
    ["Little Saigon", "Vietnamese", "Silver", "bg-slate-300"],
    ["Trattoria 21", "Italian", "Bronze", "bg-orange-300"],
  ];
  const slots = ["6:00", "6:30", "7:00", "7:30"];
  return (
    <div aria-hidden="true" className="mx-auto mt-6 grid max-w-md grid-cols-[1.25fr_1fr] gap-3">
      <div className="rounded-xl border border-border bg-card p-3 shadow-[var(--shadow-elevated)]">
        <div className="flex items-center gap-2 rounded-lg bg-secondary px-2.5 py-1.5">
          <span className="size-2 rounded-full border border-muted-foreground/60" />
          <span className="text-[11px] text-muted-foreground">Restaurants near you</span>
        </div>
        <ul className="mt-2.5 space-y-1.5">
          {venues.map(([name, cuisine, tier, dot], i) => (
            <li
              key={name}
              className="flex items-center gap-2 rounded-lg border border-border px-2 py-1.5 transition-transform duration-500 group-hover:translate-x-0.5"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <span className="size-6 shrink-0 rounded-md bg-gradient-accent opacity-80" />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[11px] font-medium text-foreground">
                  {name}
                </span>
                <span className="block text-[10px] text-muted-foreground">{cuisine}</span>
              </span>
              <span className="inline-flex items-center gap-1 text-[10px] text-muted-foreground">
                <span className={`size-1.5 rounded-full ${dot}`} />
                {tier}
              </span>
            </li>
          ))}
        </ul>
      </div>
      <div className="rounded-xl border border-border bg-card p-3 shadow-[var(--shadow-elevated)]">
        <p className="text-[11px] font-medium text-foreground">Book a table</p>
        <p className="text-[10px] text-muted-foreground">Fri · 4 guests</p>
        <div className="mt-2.5 grid grid-cols-2 gap-1.5">
          {slots.map((t, i) => (
            <span
              key={t}
              className={`rounded-md border py-1 text-center text-[11px] ${i === 2 ? "border-primary bg-primary text-primary-foreground" : "border-border text-foreground"}`}
            >
              {t}
            </span>
          ))}
        </div>
        <div className="mt-2.5 rounded-md bg-primary py-1.5 text-center text-[11px] font-medium text-primary-foreground">
          Confirm booking
        </div>
      </div>
    </div>
  );
}

function TravelMock() {
  const platforms = [
    ["Instagram", true],
    ["Facebook", true],
    ["TikTok", true],
    ["YouTube", false],
  ] as const;
  return (
    <div
      aria-hidden="true"
      className="mx-auto mt-6 grid max-w-md grid-cols-[1fr_1.1fr] items-center gap-3"
    >
      <div className="overflow-hidden rounded-xl border border-border bg-card shadow-[var(--shadow-elevated)] transition-transform duration-700 group-hover:-rotate-1">
        <div className="relative h-20 bg-gradient-to-br from-sky-400 via-indigo-400 to-slate-700">
          <svg
            viewBox="0 0 100 40"
            className="absolute inset-x-0 bottom-0 h-10 w-full"
            preserveAspectRatio="none"
          >
            <path
              d="M0 40 L22 14 L34 26 L52 6 L70 28 L82 18 L100 34 L100 40 Z"
              fill="white"
              opacity="0.85"
            />
          </svg>
        </div>
        <div className="p-2.5">
          <p className="text-[11px] font-medium text-foreground">Kailash Mansarovar tour</p>
          <p className="text-[10px] text-muted-foreground">Itinerary · Pricing · FAQ</p>
          <div className="mt-2 rounded-md bg-primary py-1 text-center text-[10px] font-medium text-primary-foreground">
            Enquire now
          </div>
        </div>
      </div>
      <div className="rounded-xl border border-border bg-card p-3 shadow-[var(--shadow-elevated)]">
        <p className="text-[11px] font-medium text-foreground">Social composer</p>
        <span className="mt-2 block h-1.5 w-full rounded bg-secondary" />
        <span className="mt-1.5 block h-1.5 w-3/4 rounded bg-secondary" />
        <ul className="mt-2.5 space-y-1">
          {platforms.map(([name, on]) => (
            <li
              key={name}
              className="flex items-center justify-between text-[10px] text-muted-foreground"
            >
              {name}
              <span
                className={`flex h-3 w-5 items-center rounded-full px-0.5 ${on ? "justify-end bg-primary" : "bg-border"}`}
              >
                <span className="size-2 rounded-full bg-white" />
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-2.5 rounded-md bg-foreground py-1 text-center text-[10px] font-medium text-background">
          Publish to 3 channels
        </div>
      </div>
    </div>
  );
}
