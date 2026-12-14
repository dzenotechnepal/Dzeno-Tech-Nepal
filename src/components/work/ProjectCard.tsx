import type { Project } from "@/content/work";
import { ProjectMock } from "./ProjectMock";
import { ProjectScreenshot, hasScreenshot } from "./ProjectScreenshot";

/** Compact project card used on the homepage. */
export function ProjectCard({ project: p }: { project: Project }) {
  return (
    <article className="card-surface group flex h-full flex-col overflow-hidden rounded-2xl">
      <div className="relative overflow-hidden border-b border-border bg-surface p-6 md:p-8">
        <ProjectBadge project={p} className="absolute left-4 top-4 z-10" />
        {hasScreenshot(p) ? (
          <div className="pt-8">
            <ProjectScreenshot project={p} />
          </div>
        ) : (
          <div className="transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1 group-hover:scale-[1.015]">
            <ProjectMock kind={p.mock} />
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-7 md:p-8">
        <p className="text-sm text-primary">{p.industry}</p>
        <h3 className="mt-1.5 text-xl font-semibold tracking-tight text-foreground">{p.title}</h3>
        <dl className="mt-5 space-y-4 text-sm leading-relaxed">
          <div>
            <dt className="font-medium text-foreground">The problem</dt>
            <dd className="mt-1 text-muted-foreground">{p.problem}</dd>
          </div>
          <div>
            <dt className="font-medium text-foreground">
              {p.demo ? "Our approach" : "What we built"}
            </dt>
            <dd className="mt-1 text-muted-foreground">{p.solution}</dd>
          </div>
        </dl>
        <StackList stack={p.stack} limit={6} />
      </div>
    </article>
  );
}

/** Distinguishes real client work from demonstration projects. */
export function ProjectBadge({
  project,
  className = "",
}: {
  project: Project;
  className?: string;
}) {
  if (!project.demo) {
    return (
      <span
        className={`inline-flex items-center gap-1.5 rounded-full border border-primary/25 bg-card px-2.5 py-1 text-xs font-medium text-primary ${className}`}
      >
        <span className="size-1.5 rounded-full bg-success" aria-hidden="true" />
        Client project
      </span>
    );
  }
  return (
    <span
      className={`rounded-full border border-border bg-card px-2.5 py-1 text-xs font-medium text-muted-foreground ${className}`}
      title="Illustrative project created to show our approach. Not client work."
    >
      Demonstration project
    </span>
  );
}

export function StackList({ stack, limit }: { stack: string[]; limit?: number }) {
  const shown = limit ? stack.slice(0, limit) : stack;
  const more = stack.length - shown.length;
  return (
    <ul className="mt-6 flex flex-wrap gap-2 pt-1" aria-label="Technologies">
      {shown.map((t) => (
        <li
          key={t}
          className="rounded-md bg-secondary px-2.5 py-1 text-xs text-secondary-foreground"
        >
          {t}
        </li>
      ))}
      {more > 0 && (
        <li className="rounded-md px-1.5 py-1 text-xs text-muted-foreground">+{more} more</li>
      )}
    </ul>
  );
}
