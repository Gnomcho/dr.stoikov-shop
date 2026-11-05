import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router'
import { buttonVariants } from '~/components/ui/button'
import { storeFile } from '~/lib/images'
import { paths } from '~/lib/paths'

const BENEFITS = [
  'Спира хроничните възпаления',
  'Мощен имунен бустер',
  'Дълбока тъканна регенерация',
  'Максимална бионаличност (3х по-бързо)',
]

export function HeroSection() {
  return (
    <section className="dark relative overflow-hidden bg-black text-white">
      <img
        src={storeFile('product-hero.png', 2000)}
        alt=""
        fetchPriority="high"
        className="absolute inset-0 size-full origin-top scale-105 object-cover object-[77%_top] lg:object-[53%_top]"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-black/35 lg:bg-transparent lg:bg-linear-to-r lg:from-black/60 lg:via-black/30 lg:to-black/5"
      />
      <div className="relative mx-auto flex max-w-[1400px] flex-col items-center px-5 pt-10 pb-10 text-center lg:min-h-[85vh] lg:items-start lg:pb-20 lg:text-left">
        <div className="animate-in duration-700 fade-in slide-in-from-bottom-5 lg:max-w-[800px]">
          <h1 className="mb-6 text-[clamp(30px,4.5vw,48px)] leading-[1.1] font-normal tracking-[-0.01em]">
            Клетъчна регенерация и имунен щит
            <br />
            <span className="text-gold italic">от ново поколение.</span>
          </h1>
          <p className="mb-8 text-[clamp(18px,1.3vw,20px)] leading-relaxed font-light text-[#e0e0e0] lg:max-w-[90%]">
            Клинично формулиран протокол за възстановяване на кожата, контрол на възпаленията и
            дълголетие.
          </p>
          <ul className="mx-auto mb-[260px] flex w-fit flex-col gap-3 text-left lg:mx-0 lg:mb-10">
            {BENEFITS.map((benefit) => (
              <li key={benefit} className="flex items-center gap-3 text-lg font-light">
                <span className="flex size-[30px] shrink-0 items-center justify-center rounded-full bg-gold text-black">
                  <ChevronRight aria-hidden className="size-4" />
                </span>
                {benefit}
              </li>
            ))}
          </ul>
          <Link
            to={paths.deflamax}
            className={buttonVariants({ variant: 'cta', size: 'cta', className: 'lg:mt-[50px]' })}
          >
            Поръчай Deflamax сега
          </Link>
          <div className="mt-5 flex items-center justify-center gap-3 lg:justify-start">
            {/* Filled to 84%, i.e. 4.2 of the 5 stars' width, as on the live site. */}
            <span
              aria-hidden
              className="bg-[linear-gradient(90deg,var(--gold)_84%,rgb(255_255_255/0.3)_84%)] bg-clip-text font-sans text-sm tracking-[2px] text-transparent"
            >
              ★★★★★
            </span>
            <span className="font-sans text-xs text-[#e0e0e0]">4.8/5 (127 доволни пациенти)</span>
          </div>
        </div>
      </div>
    </section>
  )
}
