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
    <header className={cn("mb-14", align === "center" && "mx-auto max-w-170 text-center", className)}>
      <Eyebrow className="tracking-[3px]">{eyebrow}</Eyebrow>
      <h2 className="text-[clamp(30px,4vw,48px)] leading-[1.1] font-normal tracking-[-0.01em]">{title}</h2>
      {intro && (
        <p className="mt-5 text-[clamp(16px,1.2vw,18px)] leading-relaxed font-light text-muted-foreground">{intro}</p>
      )}
    </header>
  );
}
