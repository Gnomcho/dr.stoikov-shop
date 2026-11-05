import { cn } from 'cn'
import type { ReactNode } from 'react'

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn('mb-5 block text-xs font-semibold tracking-[2px] text-gold uppercase', className)}
    >
      {children}
    </span>
  )
}
