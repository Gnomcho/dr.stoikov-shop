import { cn } from "cn";
import type { ReactNode } from "react";

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn("mb-4 block font-sans text-[13px] font-semibold tracking-[0.14em] text-brand uppercase", className)}
    >
      {children}
    </span>
  );
}
