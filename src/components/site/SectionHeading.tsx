import type { ReactNode } from "react";
import { Reveal } from "./Reveal";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  as: Tag = "h2",
  className,
}: {
  eyebrow?: string | undefined;
  title: ReactNode;
  description?: ReactNode | undefined;
  align?: "left" | "center";
  as?: "h1" | "h2";
  className?: string | undefined;
}) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && (
        <Reveal>
          <p className="eyebrow">{eyebrow}</p>
        </Reveal>
      )}
      <Reveal delay={60}>
        <Tag className="text-h2 mt-3 text-foreground">{title}</Tag>
      </Reveal>
      {description && (
        <Reveal delay={120}>
          <p className="text-lede mt-5">{description}</p>
        </Reveal>
      )}
    </div>
  );
}
