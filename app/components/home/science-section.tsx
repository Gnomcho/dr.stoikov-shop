import { Link } from 'react-router'
import { paths } from '~/lib/paths'
import { Eyebrow } from './eyebrow'

const INGREDIENTS = [
  {
    icon: '🌿',
    name: 'Куркумин',
    latin: 'Curcuma longa • 95% curcuminoids',
    description:
      'Инхибира NF-κB — молекулярния превключвател на хроничното възпаление. Действа директно на клетъчно ниво, блокирайки провъзпалителните сигнални каскади, водещи до тъканно увреждане и ускорено стареене.',
  },
  {
    icon: '🌳',
    name: 'Босвелия',
    latin: 'Boswellia serrata • 65% boswellic acids',
    description:
      'Специфичен инхибитор на 5-липоксигеназата — ензимът, синтезиращ провъзпалителни левкотриени. Намалява тъканното възпаление без стомашното дразнене, характерно за класическите НСПВС.',
  },
  {
    icon: '🍋',
    name: 'Кверцетин',
    latin: 'Quercetin dihydrate',
    description:
      'Флавоноид с антихистаминни и имуномодулиращи свойства. Стабилизира мастоцитите и намалява алергичния имунен отговор, като едновременно засилва антивирусния потенциал на организма.',
  },
  {
    icon: '🍇',
    name: 'Ресвератрол',
    latin: 'trans-Resveratrol • 98% purity',
    description:
      'Активира SIRT1 — протеинът на дълголетието. Имитира ефекта на калорийно ограничение на клетъчно ниво, забавя биологичното стареене и стимулира ДНК репаративните механизми в клетката.',
  },
  {
    icon: '🦐',
    name: 'Астаксантин',
    latin: 'Haematococcus pluvialis',
    description:
      'Най-мощният природен антиоксидант — 6 000× по-силен от витамин C. Пресича кръвно-мозъчната бариера и защитава нервната система, кожата и ретината от оксидативен стрес.',
  },
  {
    icon: '✦',
    name: 'Витамин A + B2',
    latin: 'Retinol + Riboflavin',
    description:
      'Витамин A регулира диференциацията на имунните клетки и поддържа целостта на епителните тъкани. Рибофлавин (B2) е кофактор в глутатионовата антиоксидантна верига — основния клетъчен щит срещу свободни радикали.',
  },
]

export function ScienceSection() {
  return (
    <section className="dark bg-[#080808] py-[60px] text-white min-[600px]:py-[100px]">
      <div className="mx-auto max-w-[1200px] px-5">
        <header className="mb-16 text-center">
          <Eyebrow className="mb-3.5 tracking-[3px]">Клинична формула</Eyebrow>
          <h2 className="mb-[18px] text-[clamp(22px,4vw,34px)] font-normal">Науката зад Deflamax</h2>
          <p className="mx-auto max-w-[580px] text-base leading-[1.7] font-light text-muted-foreground">
            Всяка съставка е избрана с клинична прецизност — не по маркетингови съображения, а заради
            доказан биохимичен механизъм на действие.
          </p>
        </header>
        <ul className="grid gap-0.5 min-[600px]:grid-cols-2 min-[900px]:grid-cols-3">
          {INGREDIENTS.map(({ icon, name, latin, description }) => (
            <li
              key={name}
              className="relative overflow-hidden border border-[#1a1a1a] bg-[#0d0d0d] px-8 py-10 transition-colors duration-300 after:absolute after:top-0 after:left-0 after:h-0 after:w-[3px] after:bg-gold after:transition-[height] after:duration-400 hover:border-gold/20 hover:bg-[#111] hover:after:h-full"
            >
              <span aria-hidden className="mb-3.5 block text-xl leading-none">
                {icon}
              </span>
              <h3 className="mb-1 text-sm font-bold tracking-[1.5px] text-gold uppercase">{name}</h3>
              <p className="mb-3.5 text-xs tracking-[0.5px] text-muted-foreground italic">{latin}</p>
              <p className="mb-[18px] text-sm leading-[1.8] font-light text-[#aaa]">{description}</p>
              <Link
                to={paths.formula}
                className="inline-flex items-center gap-1.5 border-b border-[#333] pb-0.5 text-[11px] tracking-[1px] text-muted-foreground uppercase transition-colors hover:border-gold hover:text-gold"
              >
                → Изследване<span className="sr-only">: {name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
