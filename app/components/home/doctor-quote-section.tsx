import { Link } from 'react-router'
import { buttonVariants } from '~/components/ui/button'
import { storeFile } from '~/lib/images'
import { paths } from '~/lib/paths'
import { Eyebrow } from './eyebrow'

export function DoctorQuoteSection() {
  return (
    <section className="dark overflow-x-hidden bg-[radial-gradient(circle_at_top_right,#1a160e_0%,#000_60%)] pb-20 text-white min-[900px]:pt-20">
      <div className="mx-auto grid max-w-[1200px] items-center gap-10 px-5 text-center min-[900px]:grid-cols-2 min-[900px]:gap-[60px] min-[900px]:text-left">
        <div className="max-w-[550px] max-[899px]:mx-auto">
          <Eyebrow>Препоръка от специалист</Eyebrow>
          <h2 className="mb-[30px] text-[clamp(32px,4.5vw,56px)] leading-[1.1] font-normal tracking-[-0.01em] text-[#f5f5f5]">
            "Истинската младост започва от клетката."
          </h2>
          <blockquote className="mb-9 border-l-4 border-gold bg-linear-to-r from-gold/5 to-transparent py-5 pl-[30px] text-left text-[clamp(16px,1.25vw,18px)] leading-relaxed font-light tracking-[-0.01em] text-muted-foreground">
            <p className="mb-5">
              "В моята практика виждам пациенти, които търсят външна промяна, но забравят най-важното:{' '}
              <strong className="font-semibold text-white">основата</strong>. Без здрава клетъчна
              структура, скъпите процедури са просто временен ремонт."
            </p>
            <p>
              "Разработих Deflamax с клинична точност – за да възстановим баланса, който стресът отнема.
              Това е 'тайното оръжие', което изписвам преди всяка естетична интервенция."
            </p>
          </blockquote>
          <div className="flex flex-wrap justify-center gap-4 min-[900px]:justify-start">
            <Link
              to={paths.deflamax}
              className={buttonVariants({ variant: 'gold-outline', size: 'cta-sm' })}
            >
              Купи Deflamax
            </Link>
            <Link
              to={paths.formula}
              className={buttonVariants({ variant: 'gold-outline', size: 'cta-sm' })}
            >
              Наука зад формулата
            </Link>
          </div>
        </div>
        <div className="-order-1 -mx-5 border-gold/20 min-[900px]:order-none min-[900px]:mx-0 min-[900px]:border">
          <img
            src={storeFile('Dr_Botox-3.jpg', 1200)}
            alt="Д-р Стойков"
            loading="lazy"
            className="block h-auto w-full grayscale-20"
          />
        </div>
      </div>
    </section>
  )
}
