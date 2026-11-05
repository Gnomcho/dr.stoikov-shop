import { Link } from 'react-router'
import drPortrait from '~/assets/dr-home.jpg'
import { buttonVariants } from '~/components/ui/button'
import { paths } from '~/lib/paths'

const DETAILS = [
  { label: 'Специалност', value: 'Пластична и естетична хирургия' },
  { label: 'Практика', value: 'УМБАЛ Света Марина — Плевен' },
  { label: 'Клинична употреба', value: 'Преди всяка естетична процедура' },
  { label: 'Формулирал', value: 'Deflamax Protocol™' },
]

export function DoctorAuthoritySection() {
  return (
    <section className="dark overflow-hidden bg-black text-white">
      <div className="mx-auto grid max-w-[1400px] items-stretch min-[900px]:min-h-[600px] min-[900px]:grid-cols-2">
        <div className="relative h-[340px] overflow-hidden min-[900px]:h-auto">
          <img
            src={drPortrait}
            alt="Д-р Стойков — Пластичен хирург"
            loading="lazy"
            className="block size-full object-cover object-[center_15%] grayscale-30 contrast-105"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-linear-to-b from-transparent from-45% to-black min-[900px]:bg-[linear-gradient(105deg,rgb(0_0_0/0.15)_0%,transparent_45%,#000_100%)]"
          />
        </div>
        <div className="flex flex-col justify-center px-6 pt-9 pb-14 min-[900px]:py-20 min-[900px]:pr-[70px] min-[900px]:pl-[50px]">
          <span className="mb-[30px] inline-flex w-fit items-center gap-2 border border-gold/35 bg-gold/8 px-4 py-[7px] text-[10px] tracking-[2px] text-gold uppercase">
            ⚕ Медицинско одобрение
          </span>
          <h2 className="mb-1.5 text-[clamp(28px,4.5vw,42px)] leading-[1.05] font-normal text-gold">
            Д-р Стойков
          </h2>
          <p className="mb-[30px] text-[10px] tracking-[2.5px] text-muted-foreground uppercase">
            Пластичен хирург · УМБАЛ Света Марина — Плевен
          </p>
          <div aria-hidden className="mb-[30px] h-0.5 w-[50px] bg-gold" />
          <blockquote className="mb-9 border-l-[3px] border-gold pl-6 text-base leading-[1.8] font-light text-[#bbb]">
            „Пластичен хирург с активна клинична практика в УМБАЛ Света Марина — Плевен. Използвам
            Deflamax <strong className="font-semibold text-white">при всеки пациент преди естетична процедура</strong> —
            за оптимална тъканна регенерация и минимален следоперативен имунен отговор."
          </blockquote>
          <dl className="mb-9 grid grid-cols-2 gap-x-8 gap-y-4">
            {DETAILS.map(({ label, value }) => (
              <div key={label}>
                <dt className="mb-1 text-[10px] tracking-[1.5px] text-muted-foreground uppercase">
                  {label}
                </dt>
                <dd className="text-sm text-gold">{value}</dd>
              </div>
            ))}
          </dl>
          <Link
            to={paths.deflamax}
            className={buttonVariants({
              variant: 'gold-outline',
              size: 'cta-sm',
              className: 'w-fit tracking-[2px]',
            })}
          >
            Поръчай Deflamax
          </Link>
        </div>
      </div>
    </section>
  )
}
