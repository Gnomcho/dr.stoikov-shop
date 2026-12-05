import { cn } from "cn";
import { Menu, ShoppingBag } from "lucide-react";
import { type MouseEvent, useState } from "react";
import { Link, NavLink } from "react-router";
import { Wordmark } from "~/components/brand/wordmark";
import { useCartDrawer } from "~/components/cart/cart-drawer-context";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "~/components/ui/sheet";
import { useCart } from "~/lib/cart";
import { SCIENCE_PUBLISHED } from "~/lib/launch";
import { CONTAINER } from "~/lib/layout";
import { contact, paths } from "~/lib/paths";
import { PROTOCOLS } from "~/lib/protocols";

// „Наука“ joins once д-р Стойков has reviewed the page; coaching and interventions wait for defined services.
const NAV = [
  { to: paths.catalog, label: "Продукти" },
  { to: paths.pregled, label: "Преглед" },
  ...(SCIENCE_PUBLISHED ? [{ to: paths.nauka, label: "Наука" }] : []),
  { to: paths.blog, label: "Блог" },
  { to: paths.founder, label: "Д-р Стойков" },
];

// Sentence case; the current page is underlined in gold, the one gold mark in the bar besides the cart count.
const navLinkClass =
  "block py-2 text-[15px] font-medium whitespace-nowrap text-white/85 decoration-gold decoration-2 underline-offset-8 transition-colors duration-150 hover:text-white aria-[current=page]:text-white aria-[current=page]:underline";

const articles = (count: number) => (count === 1 ? "1 артикул" : `${count} артикула`);

/** A real link to /cart, so it works before hydration; once interactive it opens the drawer. */
function CartLink() {
  const itemCount = useCart((state) => state.data.totalQuantity);
  const { setOpen } = useCartDrawer();

  const openDrawer = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    setOpen(true);
  };

  return (
    <Link
      to="/cart"
      onClick={openDrawer}
      aria-label={itemCount > 0 ? `Количка, ${articles(itemCount)}` : "Количка, празна"}
      className="relative -mr-3 flex size-11 items-center justify-center text-white transition-colors duration-150 hover:text-bone"
    >
      <ShoppingBag aria-hidden className="size-6" strokeWidth={1.5} />
      {itemCount > 0 && (
        <span
          aria-hidden
          className="absolute top-1 right-0 flex h-5 min-w-5 items-center justify-center rounded-full bg-gold px-1 text-xs font-medium text-black tabular-nums"
        >
          {itemCount}
        </span>
      )}
    </Link>
  );
}

function MobileMenu() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        aria-label="Меню"
        className="-ml-3 flex size-11 items-center justify-center text-white min-[1100px]:hidden"
      >
        <Menu aria-hidden className="size-6" strokeWidth={1.5} />
      </SheetTrigger>
      <SheetContent side="left" className="dark w-85 max-w-[88%] overflow-y-auto bg-black pt-14">
        <SheetTitle className="sr-only">Меню</SheetTitle>
        <nav aria-label="Мобилна навигация" className="px-5 pb-8">
          <ul className="mb-6 flex flex-col gap-2">
            {PROTOCOLS.map(({ handle, name, pillar, Jar }) => (
              <li key={handle}>
                <Link to={paths.product(handle)} onClick={close} className="flex items-center gap-4 py-2">
                  <span className="flex size-14 shrink-0 items-end justify-center bg-ivory pt-2">
                    <Jar alt="" sizes="28px" className="h-12 w-auto" />
                  </span>
                  <span>
                    {/* The space keeps the link's text „Тяло BURN“; between blocks it doesn't show. */}
                    <span className="block font-serif text-2xl/none text-white">{pillar}</span>{" "}
                    <span className="mt-1 block text-sm tracking-[0.03em] text-bone">{name}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <ul className="border-t border-white/15">
            {[
              { to: paths.catalog, label: "Всички продукти" },
              { to: paths.pregled, label: "Преглед" },
              ...(SCIENCE_PUBLISHED ? [{ to: paths.nauka, label: "Наука" }] : []),
              { to: paths.blog, label: "Блог" },
              { to: paths.founder, label: "Д-р Стойков" },
              { to: paths.faq, label: "Въпроси" },
              { to: paths.shipping, label: "Доставка и плащане" },
            ].map(({ to, label }) => (
              <li key={to} className="border-b border-white/15">
                <Link to={to} onClick={close} className="block py-4 text-base text-white">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-2 text-base">
            <a href={contact.phone.href} className="text-white underline-offset-4 hover:underline">
              {contact.phone.label}
            </a>
            <a href={`mailto:${contact.email}`} className="break-all text-white underline-offset-4 hover:underline">
              {contact.email}
            </a>
            <p className="mt-2 text-sm text-bone">Плащане при доставка или с карта.</p>
          </div>
        </nav>
      </SheetContent>
    </Sheet>
  );
}

export function SiteHeader() {
  return (
    <header className="dark sticky top-0 z-40 border-b border-white/10 bg-black text-white">
      <div
        className={cn(
          CONTAINER,
          "grid h-14 grid-cols-[1fr_auto_1fr] items-center min-[1100px]:flex min-[1100px]:h-16 min-[1100px]:justify-between min-[1100px]:gap-8",
        )}
      >
        <MobileMenu />
        <Link to={paths.home} aria-label="STOYKOVMED, начало" className="block py-2 text-ivory">
          <Wordmark aria-hidden className="h-4 w-auto min-[1100px]:h-4.5" />
        </Link>
        <nav aria-label="Основна навигация" className="hidden min-[1100px]:block">
          <ul className="flex gap-6">
            {NAV.map(({ to, label }) => (
              <li key={to}>
                {/* A NavLink would mark the home page's section links as the current page. The blog link stays
                      current on its articles. */}
                {to.includes("#") ? (
                  <Link to={to} className={navLinkClass}>
                    {label}
                  </Link>
                ) : (
                  <NavLink to={to} end={to !== paths.blog} className={navLinkClass}>
                    {label}
                  </NavLink>
                )}
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex justify-end">
          <CartLink />
        </div>
      </div>
    </header>
  );
}
