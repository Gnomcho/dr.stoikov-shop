import { cn } from "cn";
import type { ReactNode } from "react";

interface SectionHeadingProps {
  title: ReactNode;
  intro?: ReactNode;
  id?: string;
  className?: string;
}

/** A section's H2, on the page's left line. No label above it: the heading says what the section is. */
export function SectionHeading({ title, intro, id, className }: SectionHeadingProps) {
  return (
    <header className={cn("mb-10 max-w-200 min-[900px]:mb-12", className)}>
      <h2 id={id} className="text-[clamp(34px,4.2vw,56px)] leading-[1.05] tracking-[-0.01em] text-balance">
        {title}
      </h2>
      {intro && <p className="mt-4 max-w-170 text-[17px]/relaxed text-muted-foreground">{intro}</p>}
    </header>
  );
}
