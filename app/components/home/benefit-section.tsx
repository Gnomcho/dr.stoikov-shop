import { cn } from 'cn'
import { Link } from 'react-router'
import { paths } from '~/lib/paths'
import { Eyebrow } from './eyebrow'

interface BenefitSectionProps {
  eyebrow: string
  title: string
  description: string
  bullets: string[]
  image: string
  imageAlt: string
  /** Puts the image on the left on desktop. */
  reverse?: boolean
}

const linkClass =
  'border-b-2 border-gold/30 pb-1.5 text-xs font-semibold tracking-[1px] text-gold uppercase transition-all duration-300 hover:border-gold hover:pb-2.5 hover:text-white'

export function BenefitSection({
  eyebrow,
  title,
  description,
  bullets,
  image,
  imageAlt,
  reverse,
}: BenefitSectionProps) {
  return (
    <section className="dark overflow-hidden bg-black py-20 text-white">
      <div
        className={cn(
          'mx-auto flex max-w-[1200px] flex-col items-center gap-12 px-5 lg:flex-row lg:gap-20',
          reverse && 'lg:flex-row-reverse',
        )}
      >
        <div className="flex-1">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 className="mb-6 text-[clamp(32px,4.5vw,56px)] leading-[1.1] font-normal tracking-[-0.01em]">
            {title}
          </h2>
          <p className="mb-8 max-w-[90%] text-[clamp(16px,1.25vw,18px)] leading-relaxed font-light tracking-[-0.01em] text-muted-foreground">
            {description}
          </p>
          <ul className="mb-14 flex flex-col gap-4">
            {bullets.map((bullet) => (
              <li
                key={bullet}
                className="flex items-start gap-[15px] text-[clamp(14px,1.1vw,16px)] leading-relaxed text-[#e0e0e0]"
              >
                <span aria-hidden className="text-gold">
                  ✦
                </span>
                {bullet}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-8">
            <Link to={paths.deflamax} className={linkClass}>
              Виж продукта →
            </Link>
            <Link to={paths.formula} className={linkClass}>
              Наука зад формулата →
            </Link>
          </div>
        </div>
        <div className="flex flex-1 items-center justify-center">
          <img src={image} alt={imageAlt} loading="lazy" className="h-auto w-full" />
        </div>
      </div>
    </section>
  )
}
