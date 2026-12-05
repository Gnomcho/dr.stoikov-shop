import { cn } from "cn";
import { Link } from "react-router";
import { Wordmark } from "~/components/brand/wordmark";
import { SCIENCE_PUBLISHED } from "~/lib/launch";
import { CONTAINER } from "~/lib/layout";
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
      ...PROTOCOLS.map(({ handle, name, pillar }) => ({ to: paths.product(handle), label: `${pillar}: ${name}` })),
      { to: paths.catalog, label: "Всички продукти" },
    ],
  },
  {
    title: "STOYKOVMED",
    links: [
      { to: paths.pregled, label: "Преглед" },
      ...(SCIENCE_PUBLISHED ? [{ to: paths.nauka, label: "Наука" }] : []),
      { to: paths.blog, label: "Блог" },
      { to: paths.founder, label: "Д-р Стойков" },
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
    ],
  },
];

const columnTitle = "mb-4 font-sans text-[15px] font-medium text-white";
const linkClass = "text-bone underline-offset-4 transition-colors duration-150 hover:text-white hover:underline";

export function SiteFooter() {
  return (
    <footer className="dark border-t border-white/10 bg-black pt-12 pb-8 text-white">
      <div
        className={cn(CONTAINER, "grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-[1.2fr_1fr_0.8fr_1fr_1.5fr] lg:gap-10")}
      >
        <div className="col-span-2 lg:col-span-1">
          <Wordmark className="mb-5 h-5 w-auto text-ivory" />
          <p className="font-serif text-2xl text-ivory">Прецизност отвътре.</p>
          <p className="mt-2 mb-6 max-w-75 text-[15px]/relaxed text-bone">
            Хранителни добавки и преглед при д-р Мартин Стойков.
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-[15px]">
            {SOCIAL_LINKS.map(({ href, label }) => (
              <li key={href}>
                <a href={href} target="_blank" rel="noreferrer" className={linkClass}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {COLUMNS.map(({ title, links }) => (
          <nav key={title} aria-label={title}>
            <h2 className={columnTitle}>{title}</h2>
            <ul className="flex flex-col gap-3 text-[15px]">
              {links.map(({ to, label }) => (
                <li key={to}>
                  <Link to={to} className={linkClass}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div className="col-span-2 lg:col-span-1">
          <h2 className={columnTitle}>Контакт</h2>
          <ul className="flex flex-col gap-3 text-[15px] lg:mb-4">
            <li>
              <a href={`mailto:${contact.email}`} className={cn(linkClass, "break-all")}>
                {contact.email}
              </a>
            </li>
            <li>
              <a href={contact.phone.href} className={linkClass}>
                {contact.phone.label}
              </a>
            </li>
          </ul>
          <p className="text-sm/relaxed text-bone max-lg:hidden">
            Отговаряме в работни дни до 48 часа. Плащане с карта или при доставка.
          </p>
        </div>
      </div>

      {/* The operator details the E-Commerce Act (ЗЕТ, чл. 4) requires, as in the terms. */}
      <div className={cn(CONTAINER, "mt-10 text-sm/normal text-[#a39d93]")}>
        <div className="border-t border-white/10 pt-6">
          <p>
            „Стойковмед“ ЕООД · ЕИК 208615035 · ДДС № BG208615035 · ул. „Хан Крум“ 13, ет. 3, ап. 9, 5800 Плевен ·{" "}
            <a href="https://kzp.bg" target="_blank" rel="noreferrer" className="underline underline-offset-2">
              Комисия за защита на потребителите
            </a>
          </p>
          <p className="mt-2">© {new Date().getFullYear()} „Стойковмед“ ЕООД. Всички права запазени.</p>
        </div>
      </div>
    </footer>
  );
}
