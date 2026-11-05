import { Link } from 'react-router'
import { storeFile } from '~/lib/images'
import { paths } from '~/lib/paths'

const SOCIAL_LINKS = [
  { href: 'https://www.instagram.com/dr.martin_stoykov', label: 'Instagram' },
  { href: 'https://www.facebook.com/share/1ZnA5GhEW9/?mibextid=wwXIfr', label: 'Facebook' },
  { href: 'https://www.tiktok.com/@dr.stoykov', label: 'TikTok' },
  { href: 'https://youtube.com/@dr.stoykov', label: 'YouTube' },
  { href: 'https://superdoc.bg/klinika/dkts-2-medika', label: 'SuperDoc' },
  { href: 'https://www.healee.com/bg/274533', label: 'Healee' },
]

const PHONES = [
  { href: 'tel:082502430', label: '082 502 430' },
  { href: 'tel:082502480', label: '082 502 480' },
  { href: 'tel:0884517551', label: '0884 517 551' },
]

const QUICK_LINKS = [
  { to: paths.home, label: 'Начало' },
  { to: paths.catalog, label: 'Продукти' },
  { to: paths.blog, label: 'Новини' },
  { to: paths.mission, label: 'Философия зад бранда' },
  { to: paths.contact, label: 'Контакти' },
  { to: paths.terms, label: 'Общи условия' },
]

const columnTitle = 'mb-8 font-serif text-sm font-medium tracking-[2px] text-gold uppercase'

export function SiteFooter() {
  return (
    <footer className="dark border-t border-white/10 bg-black px-5 pt-20 pb-5 font-sans text-white">
      <div className="mx-auto mb-14 grid max-w-[1400px] gap-12 md:grid-cols-3 md:gap-20">
        <div>
          <img
            src={storeFile('logo.jpg', 400)}
            alt="Dr. Stoykov Plastic Surgery"
            loading="lazy"
            className="mb-6 w-full max-w-[180px] mix-blend-screen brightness-90 contrast-125"
          />
          <p className="mb-8 max-w-[90%] text-sm leading-relaxed text-muted-foreground">
            Премиум грижа и естетична медицина от ново поколение. Доверете се на опита на д-р Стойков
            за постигане на хармония и здраве.
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {SOCIAL_LINKS.map(({ href, label }) => (
              <li key={href}>
                <a href={href} target="_blank" rel="noreferrer" className="text-gold hover:underline">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className={columnTitle}>Работно време</h2>
          <dl className="mb-8 text-sm text-muted-foreground">
            <div className="flex justify-between border-b border-white/10 pb-3">
              <dt>Понеделник - Петък</dt>
              <dd>09:00 - 18:00</dd>
            </div>
            <div className="flex justify-between pt-3">
              <dt>Събота - Неделя</dt>
              <dd>Почивен ден</dd>
            </div>
          </dl>
          <ul className="mb-4 flex flex-col gap-2 text-sm">
            {PHONES.map(({ href, label }) => (
              <li key={href}>
                <a href={href} className="text-gold hover:underline">
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <address className="text-sm text-muted-foreground not-italic">
            Ул. Академик Михаил Андреев 21
            <br />
            София, България
          </address>
        </div>

        <div>
          <h2 className={columnTitle}>Бързи връзки</h2>
          <ul className="flex flex-col gap-3 text-sm">
            {QUICK_LINKS.map(({ to, label }) => (
              <li key={to}>
                <Link to={to} className="text-muted-foreground transition-colors hover:text-gold">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="border-t border-white/10 pt-5 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Dr. Stoykov. Всички права запазени.
      </p>
    </footer>
  )
}
