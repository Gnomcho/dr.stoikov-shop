import { cn } from "cn";
import type { ReactNode } from "react";
import { Eyebrow } from "./eyebrow";

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "center" | "left";
  className?: string;
}

export function SectionHeading({ eyebrow, title, intro, align = "center", className }: SectionHeadingProps) {
  return (
    <header className={cn("mb-10 min-[900px]:mb-14", align === "center" && "mx-auto max-w-170 text-center", className)}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="text-[clamp(34px,4.2vw,56px)] leading-[1.05] tracking-[-0.01em] text-balance">{title}</h2>
      {intro && <p className="mt-5 text-[17px]/relaxed text-muted-foreground min-[900px]:text-lg/relaxed">{intro}</p>}
    </header>
  );
}
