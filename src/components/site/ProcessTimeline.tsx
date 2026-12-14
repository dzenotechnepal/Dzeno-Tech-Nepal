import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export const deliverySteps = [
  { title: "Discover", copy: "Goals, users, constraints and what success looks like." },
  { title: "Plan", copy: "Scope, architecture, milestones and a realistic estimate." },
  { title: "Design", copy: "User flows, interface design and technical design." },
  { title: "Develop", copy: "Short iterations with a working demo every sprint." },
  { title: "Test", copy: "Automated tests, QA passes and security checks." },
  { title: "Deploy", copy: "CI/CD to production, with monitoring from day one." },
  { title: "Support", copy: "Maintenance, improvements and scaling after launch." },
];

/**
 * Seven-step delivery timeline. The connecting line draws across as the
 * section scrolls into view and each step lights up in sequence.
 */
const colsClass: Record<number, string> = {
  4: "lg:grid-cols-4 lg:gap-8",
  7: "lg:grid-cols-7 lg:gap-4",
};

export function ProcessTimeline({
  steps = deliverySteps,
}: {
  steps?: { title: string; copy: string }[];
}) {
  const ref = useRef<HTMLOListElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <ol
      ref={ref}
      className={cn("relative mt-14 grid gap-8", colsClass[steps.length] ?? "lg:grid-cols-4")}
    >
      {/* Track + animated fill (vertical on mobile, horizontal on desktop) */}
      <span
        className="absolute left-[0.6875rem] top-2 h-[calc(100%-1rem)] w-px bg-border lg:left-0 lg:right-0 lg:top-[0.6875rem] lg:h-px lg:w-full"
        aria-hidden="true"
      >
        <span
          className={cn(
            "absolute inset-0 origin-top bg-gradient-accent transition-transform duration-[2200ms] ease-[cubic-bezier(0.65,0,0.35,1)] lg:origin-left",
            shown ? "scale-100" : "scale-y-0 lg:scale-x-0 lg:scale-y-100",
          )}
        />
      </span>
      {steps.map((step, i) => (
        <li key={step.title} className="relative pl-10 lg:pl-0">
          <span
            className={cn(
              "absolute left-0 top-0 flex size-[1.375rem] items-center justify-center rounded-full border bg-background transition-all duration-500 lg:relative",
              shown ? "border-primary" : "border-border",
            )}
            style={{ transitionDelay: `${300 + i * 280}ms` }}
            aria-hidden="true"
          >
            <span
              className={cn(
                "size-2 rounded-full bg-primary transition-transform duration-500",
                shown ? "scale-100" : "scale-0",
              )}
              style={{ transitionDelay: `${300 + i * 280}ms` }}
            />
          </span>
          <div
            className={cn(
              "transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] lg:mt-6",
              shown ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0",
            )}
            style={{ transitionDelay: `${380 + i * 280}ms` }}
          >
            <p className="text-xs font-medium text-muted-foreground">Step {i + 1}</p>
            <h3 className="mt-1 text-lg font-semibold tracking-tight text-foreground">
              {step.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.copy}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
