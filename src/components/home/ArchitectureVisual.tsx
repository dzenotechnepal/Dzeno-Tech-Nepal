/**
 * Hero visual: a live system diagram. Connections draw in on load, nodes pop
 * in, then data packets travel between clients, the API, AI and data layers.
 * Pure SVG + CSS (SMIL for the packets) — no animation library, no images.
 * Decorative: hidden from assistive technology.
 */

type Node = {
  id: string;
  x: number;
  y: number;
  w: number;
  label: string;
  sub: string;
  tone: "client" | "core" | "service";
};

const H = 58;

const nodes: Node[] = [
  { id: "web", x: 16, y: 34, w: 150, label: "Web app", sub: "React / Next.js", tone: "client" },
  {
    id: "mobile",
    x: 16,
    y: 156,
    w: 150,
    label: "Mobile app",
    sub: "iOS and Android",
    tone: "client",
  },
  {
    id: "partners",
    x: 16,
    y: 278,
    w: 150,
    label: "Integrations",
    sub: "Webhooks, partners",
    tone: "client",
  },
  {
    id: "api",
    x: 204,
    y: 146,
    w: 152,
    label: "API service",
    sub: "Auth, business logic",
    tone: "core",
  },
  { id: "ai", x: 394, y: 34, w: 150, label: "AI agent", sub: "LLM with RAG", tone: "service" },
  { id: "db", x: 394, y: 156, w: 150, label: "PostgreSQL", sub: "Primary data", tone: "service" },
  {
    id: "jobs",
    x: 394,
    y: 278,
    w: 150,
    label: "Automation",
    sub: "Queues, workflows",
    tone: "service",
  },
];

const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));
const api = byId["api"]!;
const apiH = H + 20;

function link(fromId: string, toLeft: boolean) {
  const n = byId[fromId]!;
  const ny = n.y + H / 2;
  const ay = api.y + apiH / 2;
  if (toLeft) {
    const x1 = n.x + n.w;
    const x2 = api.x;
    const mx = (x1 + x2) / 2;
    return `M${x1} ${ny} C${mx} ${ny}, ${mx} ${ay}, ${x2} ${ay}`;
  }
  const x1 = api.x + api.w;
  const x2 = n.x;
  const mx = (x1 + x2) / 2;
  return `M${x1} ${ay} C${mx} ${ay}, ${mx} ${ny}, ${x2} ${ny}`;
}

const links = [
  { id: "l-web", d: link("web", true), dur: 2.6, begin: 1.9 },
  { id: "l-mobile", d: link("mobile", true), dur: 2.2, begin: 2.3 },
  { id: "l-partners", d: link("partners", true), dur: 2.9, begin: 2.7 },
  { id: "l-ai", d: link("ai", false), dur: 2.4, begin: 2.1 },
  { id: "l-db", d: link("db", false), dur: 2.0, begin: 2.5 },
  { id: "l-jobs", d: link("jobs", false), dur: 2.8, begin: 2.9 },
];

const pipeline = ["Commit", "Test", "Build", "Deploy"];

export function ArchitectureVisual() {
  return (
    <div aria-hidden="true" className="relative">
      <div
        className="pop-in relative overflow-hidden rounded-2xl border border-border bg-card/60 shadow-[0_40px_120px_-50px_rgb(37_99_235/0.55)] backdrop-blur-sm"
        style={{ ["--d" as string]: "250ms" }}
      >
        {/* Window chrome */}
        <div className="flex items-center justify-between border-b border-border px-4 py-3">
          <div className="flex items-center gap-1.5">
            <span className="size-2.5 rounded-full bg-muted" />
            <span className="size-2.5 rounded-full bg-muted" />
            <span className="size-2.5 rounded-full bg-muted" />
          </div>
          <span className="font-mono text-[11px] text-muted-foreground">system overview</span>
          <span className="inline-flex items-center gap-2 text-[11px] text-muted-foreground">
            <span className="dot-pulse" />
            healthy
          </span>
        </div>

        <svg viewBox="0 0 560 360" className="block w-full" role="presentation">
          <defs>
            <linearGradient id="core-stroke" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#60a5fa" />
              <stop offset="100%" stopColor="#818cf8" />
            </linearGradient>
            <radialGradient id="packet-glow">
              <stop offset="0%" stopColor="#5ad1fc" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#5ad1fc" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Connections */}
          {links.map((l, i) => (
            <g key={l.id}>
              <path
                id={l.id}
                d={l.d}
                fill="none"
                stroke="rgb(148 163 184 / 0.22)"
                strokeWidth="1.5"
              />
              <path
                d={l.d}
                pathLength={1}
                fill="none"
                stroke="url(#core-stroke)"
                strokeWidth="1.5"
                strokeLinecap="round"
                className="draw-path"
                style={{ ["--d" as string]: `${700 + i * 120}ms` }}
              />
            </g>
          ))}

          {/* Packets travelling along each connection */}
          {links.map((l) => (
            <g key={`p-${l.id}`} className="motion-packet" opacity="0">
              <set attributeName="opacity" to="1" begin={`${l.begin}s`} />
              <circle r="9" fill="url(#packet-glow)">
                <animateMotion
                  dur={`${l.dur}s`}
                  begin={`${l.begin}s`}
                  repeatCount="indefinite"
                  keyPoints="0;1"
                  keyTimes="0;1"
                  calcMode="spline"
                  keySplines="0.4 0 0.2 1"
                >
                  <mpath href={`#${l.id}`} />
                </animateMotion>
              </circle>
              <circle r="2.6" fill="#e0f7ff">
                <animateMotion
                  dur={`${l.dur}s`}
                  begin={`${l.begin}s`}
                  repeatCount="indefinite"
                  keyPoints="0;1"
                  keyTimes="0;1"
                  calcMode="spline"
                  keySplines="0.4 0 0.2 1"
                >
                  <mpath href={`#${l.id}`} />
                </animateMotion>
              </circle>
            </g>
          ))}

          {/* Nodes */}
          {nodes.map((n, i) => {
            const isCore = n.tone === "core";
            const h = isCore ? apiH : H;
            return (
              <g key={n.id} className="pop-in" style={{ ["--d" as string]: `${450 + i * 90}ms` }}>
                {isCore && (
                  <rect
                    x={n.x - 6}
                    y={n.y - 6}
                    width={n.w + 12}
                    height={h + 12}
                    rx="16"
                    fill="none"
                    stroke="rgb(96 165 250 / 0.25)"
                  >
                    <animate
                      attributeName="opacity"
                      values="0.3;1;0.3"
                      dur="3.2s"
                      repeatCount="indefinite"
                    />
                  </rect>
                )}
                <rect
                  x={n.x}
                  y={n.y}
                  width={n.w}
                  height={h}
                  rx="12"
                  fill="#111827"
                  stroke={isCore ? "url(#core-stroke)" : "rgb(148 163 184 / 0.22)"}
                  strokeWidth={isCore ? 1.5 : 1}
                />
                <circle
                  cx={n.x + 18}
                  cy={n.y + h / 2}
                  r="4"
                  fill={n.tone === "client" ? "#5ad1fc" : n.tone === "core" ? "#60a5fa" : "#818cf8"}
                />
                <text
                  x={n.x + 32}
                  y={n.y + h / 2 - 3}
                  fill="#f8fafc"
                  fontSize="14"
                  fontWeight="500"
                >
                  {n.label}
                </text>
                <text x={n.x + 32} y={n.y + h / 2 + 14} fill="#94a3b8" fontSize="11.5">
                  {n.sub}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Delivery pipeline */}
        <div className="border-t border-border px-4 py-3.5">
          <div className="flex items-center gap-2">
            {pipeline.map((step, i) => (
              <div key={step} className="flex flex-1 items-center gap-2">
                <span
                  className="size-2 shrink-0 rounded-full bg-muted"
                  style={{ animation: `pipeline-step 6s ${2 + i * 0.8}s infinite` }}
                />
                <span className="text-[11px] text-muted-foreground">{step}</span>
                {i < pipeline.length - 1 && (
                  <span className="relative h-px flex-1 overflow-hidden bg-border">
                    <span
                      className="absolute inset-0 origin-left bg-[#60a5fa]"
                      style={{
                        animation: `pipeline-bar 6s ${2.2 + i * 0.8}s infinite`,
                        transform: "scaleX(0)",
                      }}
                    />
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
