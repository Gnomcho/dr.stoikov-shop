import { Check } from 'lucide-react'
import { Link } from 'react-router'
import { buttonVariants } from '~/components/ui/button'
import { storeFile } from '~/lib/images'
import { paths } from '~/lib/paths'

const POINTS = [
  {
    title: 'Чист произход',
    text: 'Без пълнители, изкуствени оцветители или вредни консерванти. Само активни съставки.',
  },
  {
    title: 'Клинично дозирана формула',
    text: 'Всяка капсула съдържа точното количество активно вещество за максимален ефект.',
  },
  {
    title: 'Лична гаранция',
    text: 'Продукт, разработен и използван в клиничната практика на д-р Стойков.',
  },
]

export function TrustSection() {
  return (
    <section className="dark relative flex min-h-[500px] items-center overflow-hidden bg-[#111] py-[60px] text-white lg:py-[100px]">
      <img
        src={storeFile('Dr_Botox-2.jpg', 1800)}
        alt=""
        loading="lazy"
        className="absolute inset-0 size-full object-cover object-[80%_center] opacity-60 lg:object-right"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(90deg,#111_0%,rgb(17_17_17/0.95)_35%,rgb(17_17_17/0)_100%)]"
      />
      <div className="relative mx-auto w-full max-w-[1300px] px-6 lg:px-10">
        <div className="max-w-[700px]">
          <h2 className="mb-8 text-[clamp(24px,3.5vw,42px)] leading-[1.2] font-normal tracking-[-0.01em] text-[#f5f5f5]">
            Медицински стандарт.
            <br />
            Без компромиси.
          </h2>
          <p className="mb-12 max-w-[90%] text-[clamp(15px,1.1vw,17px)] leading-relaxed font-light tracking-[-0.01em] text-[#c0c0c0]">
            Повечето добавки разчитат на маркетингови обещания. Deflamax разчита на клинична прецизност
            и чисти съставки.
          </p>
          <ul className="mb-12 flex flex-col gap-8">
            {POINTS.map(({ title, text }) => (
              <li key={title} className="flex items-start gap-5">
                <span className="flex size-[60px] shrink-0 items-center justify-center rounded-full border border-gold bg-gold/10 text-gold shadow-[0_4px_15px_rgb(197_160_89/0.2)]">
                  <Check aria-hidden className="size-5" />
                </span>
                <div>
                  <h3 className="mb-2 text-[clamp(15px,1.2vw,18px)] font-semibold tracking-[0.5px] text-gold">
                    {title}
                  </h3>
                  <p className="text-[clamp(15px,1.1vw,17px)] leading-relaxed font-light tracking-[-0.01em] text-[#e0e0e0]">
                    {text}
                  </p>
                </div>
              </li>
            ))}
          </ul>
          <Link to={paths.deflamax} className={buttonVariants({ variant: 'cta', size: 'cta' })}>
            Купи Deflamax сега
          </Link>
        </div>
      </div>
    </section>
  )
}
