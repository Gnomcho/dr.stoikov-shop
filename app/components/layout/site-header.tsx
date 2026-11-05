import { Menu, ShoppingCart } from "lucide-react";
import { type MouseEvent, useState } from "react";
import { Link, NavLink } from "react-router";
import { useCartDrawer } from "~/components/cart/cart-drawer-context";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "~/components/ui/sheet";
import { useCart } from "~/lib/cart";
import { formatMoney } from "~/lib/format";
import { storeFile } from "~/lib/images";
import { paths } from "~/lib/paths";

const LEFT_NAV = [
  { to: paths.catalog, label: "Продукти" },
  { to: paths.formula, label: "Наука зад формулата" },
];

const RIGHT_NAV = [
  { to: paths.mission, label: "Философия зад бранда" },
  { to: paths.blog, label: "Новини" },
  { to: paths.contact, label: "Контакти" },
];

function DesktopNavLink({ to, label }: { to: string; label: string }) {
  return (
    <NavLink
      to={to}
      className="relative text-sm tracking-[1.5px] whitespace-nowrap text-white/80 uppercase transition-colors after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-full after:origin-right after:scale-x-0 after:bg-linear-to-r after:from-gold after:to-gold-dark after:transition-transform after:duration-300 hover:text-gold hover:after:origin-left hover:after:scale-x-100"
    >
      {label}
    </NavLink>
  );
}

/** A real link to /cart, so it works before hydration; once interactive it opens the drawer. */
function CartLink() {
  const itemCount = useCart((state) => state.data.totalQuantity);
  const total = useCart((state) => state.data.cost.totalAmount);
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
      className="flex items-center gap-3 font-semibold transition-opacity hover:opacity-70"
    >
      <span className="sr-only">Количка, артикули:</span>
      <span className="relative">
        <ShoppingCart aria-hidden className="size-5" />
        <span className="absolute -top-1 -right-2 flex size-3.75 items-center justify-center rounded-full bg-black text-[10px] font-bold text-gold">
          {itemCount}
        </span>
      </span>
      <span className="font-sans text-xs">{formatMoney(total)}</span>
    </Link>
  );
}

function MobileMenu() {
  const [open, setOpen] = useState(false);
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger aria-label="Отвори менюто" className="text-white min-[1100px]:hidden">
        <Menu aria-hidden className="size-6" />
      </SheetTrigger>
      <SheetContent side="left" className="dark bg-black pt-16">
        <SheetTitle className="sr-only">Меню</SheetTitle>
        <nav aria-label="Мобилна навигация" className="px-6">
          <ul>
            {[{ to: paths.home, label: "Начало" }, ...LEFT_NAV, ...RIGHT_NAV].map(({ to, label }) => (
              <li key={to} className="border-b border-white/15">
                <Link
                  to={to}
                  onClick={() => setOpen(false)}
                  className="block py-5 text-sm tracking-[1px] text-white uppercase"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </SheetContent>
    </Sheet>
  );
}

export function SiteHeader() {
  return (
    <header className="dark sticky top-0 z-40">
      <div className="bg-gold text-black">
        <div className="mx-auto flex h-9 max-w-[1600px] items-center justify-between gap-4 px-5 min-[1100px]:px-10">
          <p className="truncate text-[9px] font-medium tracking-[0.5px] uppercase sm:text-[10px] sm:tracking-[1px]">
            Безплатна доставка за поръчки над 100.00€
          </p>
          <CartLink />
        </div>
      </div>
      <div className="border-b border-gold/20 bg-black shadow-[0_4px_12px_rgb(0_0_0/0.5)]">
        <div className="mx-auto grid h-22.5 max-w-[1600px] grid-cols-[1fr_auto_1fr] items-center px-5 min-[1100px]:px-10">
          <div className="flex items-center">
            <MobileMenu />
            <nav aria-label="Основна навигация" className="hidden gap-7.5 min-[1100px]:flex">
              {LEFT_NAV.map((item) => (
                <DesktopNavLink key={item.to} {...item} />
              ))}
            </nav>
          </div>
          <Link to={paths.home} className="block">
            <img
              src={storeFile("logo.jpg", 400)}
              alt="Dr. Stoykov Plastic Surgery"
              className="h-17.5 w-auto mix-blend-screen contrast-110"
            />
          </Link>
          <nav aria-label="Допълнителна навигация" className="hidden justify-end gap-7.5 min-[1100px]:flex">
            {RIGHT_NAV.map((item) => (
              <DesktopNavLink key={item.to} {...item} />
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
