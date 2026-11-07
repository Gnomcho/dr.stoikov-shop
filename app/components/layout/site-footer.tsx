import { Link } from "react-router";
import { Wordmark } from "~/components/brand/wordmark";
import { contact, paths } from "~/lib/paths";
import { PROTOCOLS } from "~/lib/protocols";

// The founder's own channels, where he publishes.
const SOCIAL_LINKS = [
  { href: "https://www.instagram.com/dr.martin_stoykov", label: "Instagram" },
  { href: "https://www.facebook.com/share/1ZnA5GhEW9/?mibextid=wwXIfr", label: "Facebook" },
  { href: "https://www.tiktok.com/@dr.stoykov", label: "TikTok" },
  { href: "https://youtube.com/@dr.stoykov", label: "YouTube" },
];

const COLUMNS = [
  {
    title: "Продукти",
    links: [
      ...PROTOCOLS.map(({ handle, name }) => ({ to: paths.product(handle), label: name })),
      { to: paths.catalog, label: "Всички продукти" },
    ],
  },
  {
    title: "Помощ",
    links: [
      { to: paths.shipping, label: "Доставка и плащане" },
      { to: paths.returns, label: "Връщане и отказ" },
      { to: paths.terms, label: "Общи условия" },
      { to: paths.privacy, label: "Поверителност" },
      { to: paths.faq, label: "Често задавани въпроси" },
      { to: paths.blog, label: "Блог" },
    ],
  },
];

const columnTitle = "mb-5 font-sans text-[13px] font-semibold tracking-[0.12em] text-gold uppercase";

export function SiteFooter() {
  return (
    <footer className="dark border-t border-white/10 bg-black px-5 pt-12 pb-8 text-white min-[1100px]:px-10">
      <div className="mx-auto grid max-w-300 grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-[1.4fr_1fr_1fr_1.2fr] md:gap-10">
        <div className="col-span-2 md:col-span-1">
          <Wordmark className="mb-5 h-4.5 w-auto text-ivory" />
          <p className="mb-6 max-w-75 text-[15px]/relaxed text-bone">
            Хранителни добавки, формулирани от пластичния хирург д-р Мартин Стойков.
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-[15px]">
            {SOCIAL_LINKS.map(({ href, label }) => (
              <li key={href}>
                <a href={href} target="_blank" rel="noreferrer" className="text-gold hover:underline">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {COLUMNS.map(({ title, links }) => (
          <nav key={title} aria-label={title}>
            <h2 className={columnTitle}>{title}</h2>
            <ul className="flex flex-col gap-2.5 text-[15px]">
              {links.map(({ to, label }) => (
                <li key={to}>
                  <Link to={to} className="text-bone transition-colors hover:text-gold">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div className="col-span-2 md:col-span-1">
          <h2 className={columnTitle}>Контакт</h2>
          <ul className="flex flex-col gap-2.5 text-[15px] md:mb-4">
            <li>
              <a href={`mailto:${contact.email}`} className="break-all text-gold hover:underline">
                {contact.email}
              </a>
            </li>
            <li>
              <a href={contact.phone.href} className="text-gold hover:underline">
                {contact.phone.label}
              </a>
            </li>
          </ul>
          <p className="text-sm/relaxed text-bone max-md:hidden">
            Отговаряме в работни дни до 48 часа. Плащане с карта или при доставка.
          </p>
        </div>
      </div>

      {/* The operator details the E-Commerce Act (ЗЕТ, чл. 4) requires, as in the terms. */}
      <div className="mx-auto mt-10 max-w-300 border-t border-white/10 pt-6 text-sm/relaxed text-[#a39d93]">
        <p>
          „Стойковмед“ ЕООД · ЕИК 208615035 · ДДС № BG208615035 · ул. „Хан Крум“ 13, ет. 3, ап. 9, 5800 Плевен ·{" "}
          <a href="https://kzp.bg" target="_blank" rel="noreferrer" className="underline underline-offset-2">
            Комисия за защита на потребителите
          </a>
        </p>
        <p className="mt-2">© {new Date().getFullYear()} „Стойковмед“ ЕООД. Всички права запазени.</p>
      </div>
    </footer>
  );
}
