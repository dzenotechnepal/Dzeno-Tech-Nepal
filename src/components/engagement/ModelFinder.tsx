import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";
import { trackCta, trackEvent } from "@/lib/analytics";

type Answer = { label: string; hint: string; next?: string; result?: string };
type Question = { id: string; prompt: string; answers: Answer[] };

const questions: Record<string, Question> = {
  stage: {
    id: "stage",
    prompt: "Where is your project today?",
    answers: [
      {
        label: "Starting something new",
        hint: "An MVP, app or system with a defined goal",
        next: "scope",
      },
      { label: "Actively building a product", hint: "The roadmap keeps evolving", next: "team" },
      {
        label: "Already live",
        hint: "It needs maintenance and improvements",
        result: "partnership",
      },
    ],
  },
  scope: {
    id: "scope",
    prompt: "How well defined are the requirements?",
    answers: [
      {
        label: "Clear and fairly stable",
        hint: "We know what the first release includes",
        result: "fixed",
      },
      { label: "Still taking shape", hint: "We expect to learn and adjust", result: "team" },
    ],
  },
  team: {
    id: "team",
    prompt: "Do you have engineers in-house?",
    answers: [
      {
        label: "Yes, we need more capacity",
        hint: "Developers to join our team",
        result: "developers",
      },
      { label: "No, we need a whole team", hint: "A team that owns delivery", result: "team" },
    ],
  },
};

const results: Record<string, { name: string; copy: string; anchor: string }> = {
  fixed: {
    name: "Fixed-scope project",
    copy: "Your requirements are clear enough to agree scope, timeline and cost up front, with milestone-based delivery.",
    anchor: "fixed-scope",
  },
  developers: {
    name: "Dedicated developers",
    copy: "Add experienced developers who work inside your team and process, with capacity you can adjust month to month.",
    anchor: "dedicated",
  },
  team: {
    name: "Dedicated team",
    copy: "A team with a tech lead owns delivery and adapts as priorities change, without you needing to manage day-to-day engineering.",
    anchor: "dedicated",
  },
  partnership: {
    name: "Ongoing partnership",
    copy: "Keep your product secure, stable and improving with a team that maintains and develops it month after month.",
    anchor: "partnership",
  },
};

/**
 * Two-step guided chooser. Each answer animates the next question in;
 * the recommendation links to the matching model further down the page.
 */
export function ModelFinder() {
  const [path, setPath] = useState<string[]>(["stage"]);
  const [result, setResult] = useState<string | null>(null);
  const current = questions[path[path.length - 1]!]!;

  const choose = (a: Answer) => {
    if (a.result) {
      setResult(a.result);
      trackEvent("model_finder_result", { result: a.result });
    } else if (a.next) setPath((p) => [...p, a.next!]);
  };
  const reset = () => {
    setPath(["stage"]);
    setResult(null);
  };

  const r = result ? results[result]! : null;

  return (
    <div className="card-surface overflow-hidden rounded-2xl">
      <div className="flex items-center justify-between border-b border-border px-6 py-4 md:px-8">
        <p className="text-sm font-medium text-foreground">Find your model</p>
        <div className="flex items-center gap-1.5" aria-hidden="true">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className={cn(
                "h-1.5 rounded-full transition-all duration-500",
                i <= (r ? 2 : path.length - 1) ? "w-6 bg-primary" : "w-1.5 bg-border",
              )}
            />
          ))}
        </div>
      </div>

      <div className="p-6 md:p-8" aria-live="polite">
        {!r ? (
          <div key={current.id} style={{ animation: "panel-in 0.4s var(--ease-out)" }}>
            <h3 className="text-xl font-semibold tracking-tight text-foreground">
              {current.prompt}
            </h3>
            <div className="mt-6 grid gap-3">
              {current.answers.map((a, i) => (
                <button
                  key={a.label}
                  type="button"
                  onClick={() => choose(a)}
                  className="group flex items-center justify-between gap-4 rounded-xl border border-border px-5 py-4 text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-primary hover:bg-accent"
                  style={{ animation: `panel-in 0.4s var(--ease-out) ${80 + i * 60}ms both` }}
                >
                  <span>
                    <span className="block font-medium text-foreground">{a.label}</span>
                    <span className="mt-0.5 block text-sm text-muted-foreground">{a.hint}</span>
                  </span>
                  <ArrowRight
                    className="size-4 shrink-0 text-muted-foreground transition-all duration-300 group-hover:translate-x-1 group-hover:text-primary"
                    aria-hidden="true"
                  />
                </button>
              ))}
            </div>
            {path.length > 1 && (
              <button
                type="button"
                onClick={() => setPath((p) => p.slice(0, -1))}
                className="mt-5 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                Back
              </button>
            )}
          </div>
        ) : (
          <div key="result" style={{ animation: "panel-in 0.45s var(--ease-out)" }}>
            <p className="text-sm text-primary">Our recommendation</p>
            <h3 className="mt-2 text-2xl font-semibold tracking-tight text-foreground">{r.name}</h3>
            <p className="mt-3 leading-relaxed text-muted-foreground">{r.copy}</p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                to="/contact"
                onClick={() => trackCta("Discuss your project", `model_finder_${result}`)}
                className="btn-primary group inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
              >
                Discuss your project
                <ArrowRight
                  className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
              <a
                href={`#${r.anchor}`}
                className="btn-ghost inline-flex items-center rounded-full px-6 py-3 text-sm font-medium"
              >
                Read the details
              </a>
              <button
                type="button"
                onClick={reset}
                className="inline-flex items-center gap-1.5 px-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                <RotateCcw className="size-3.5" aria-hidden="true" />
                Start again
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
