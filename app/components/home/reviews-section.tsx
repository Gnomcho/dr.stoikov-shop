import { Link } from 'react-router'
import { buttonVariants } from '~/components/ui/button'
import { paths } from '~/lib/paths'

const REVIEWS = [
  {
    title: 'Възпаленията изчезнаха напълно',
    body: 'Боря се с хронични възпаления и зачервявания от години. Опитах всичко – от скъпи кремове до диети. Deflamax е първият продукт, който не просто замаскира проблема, а го реши отвътре. След втория месец кожата ми е чиста, успокоена и най-важното – не усещам онзи постоянен опъващ дискомфорт. Препоръча ми го дерматолог и съм безкрайно благодарна.',
    author: 'Марияна Георгиева',
  },
  {
    title: 'Чисто нова текстура',
    body: 'Текстурата на лицето ми беше неравна и груба. Сега е гладка като стъкло. Дори гримьорът ми попита какво съм направила с кожата си.',
    author: 'Елена Петрова',
  },
  {
    title: 'Енергия и Сияние',
    body: 'Освен че лицето ми сияе, чувствам прилив на енергия през целия ден. Това е цялостен рестарт за организма, не просто витамини.',
    author: 'Виктория Д.',
  },
  {
    title: 'Д-р Стойков е класа',
    body: 'Доверявам се напълно на формулата. Видимо избледняване на пигментните петна само за 4 седмици. Вече поръчах трета опаковка.',
    author: 'Гергана Т.',
  },
  {
    title: 'Задължителна грижа',
    body: 'Това е моята тайна за anti-aging. Фините линии около очите ми се загладиха. Deflamax е инвестиция, която си заслужава.',
    author: 'Радостина К.',
  },
]

export function ReviewsSection() {
  return (
    <section className="dark relative overflow-hidden bg-black bg-[radial-gradient(120%_60%_at_50%_100%,rgb(197_160_89/0.08)_0%,transparent_70%)] py-[100px] text-[#eaeaea]">
      <div className="mx-auto max-w-[1200px] px-5">
        <h2 className="mb-[60px] text-center text-[clamp(24px,3.5vw,42px)] font-normal tracking-[0.5px] text-gold">
          Резултати, които говорят сами
        </h2>
        <ul className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-5 [scrollbar-width:none] min-[900px]:grid min-[900px]:grid-cols-3 min-[900px]:gap-[30px] min-[900px]:overflow-visible min-[900px]:pb-0">
          {REVIEWS.map(({ title, body, author }) => (
            <li
              key={author}
              className="flex min-w-[85vw] snap-center flex-col rounded-[4px] border border-gold bg-[#141414]/70 p-8 shadow-[0_10px_40px_rgb(0_0_0/0.5)] backdrop-blur-[10px] transition duration-400 min-[900px]:min-w-0 min-[900px]:first:col-span-2 min-[900px]:first:bg-[#1e1e1e]/80 min-[900px]:hover:-translate-y-[5px] min-[900px]:hover:shadow-[0_15px_40px_rgb(197_160_89/0.15)]"
            >
              <div className="mb-4 flex items-center justify-between gap-3">
                <span role="img" aria-label="5 от 5 звезди" className="text-sm tracking-[2px] text-gold">
                  ★★★★★
                </span>
                <span className="text-[10px] tracking-[1px] text-gold uppercase">Потвърден клиент</span>
              </div>
              <h3 className="mb-3 text-base font-medium text-white">"{title}"</h3>
              <p className="mb-6 grow text-[clamp(14px,1.1vw,16px)] leading-relaxed font-light text-muted-foreground">
                "{body}"
              </p>
              <p className="mt-auto text-sm font-medium text-white">{author}</p>
            </li>
          ))}
        </ul>
        <div className="mt-20 text-center">
          <figure className="mx-auto mb-[50px] max-w-[800px] px-5">
            <blockquote className="mb-4 text-base leading-normal text-white italic">
              "Горд съм с резултатите на нашите клиенти. Това е силата на чистата наука."
            </blockquote>
            <figcaption className="text-xs tracking-[2px] text-gold uppercase">– Д-р Стойков</figcaption>
          </figure>
          <Link
            to={paths.deflamax}
            className={buttonVariants({
              variant: 'cta',
              size: 'cta',
              className: 'w-full bg-gold bg-none hover:bg-white min-[900px]:w-auto min-[900px]:min-w-[350px]',
            })}
          >
            Искам и аз такива резултати
          </Link>
        </div>
      </div>
    </section>
  )
}
