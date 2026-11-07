import { useEffect } from "react";
import { publishCartViewed } from "~/components/analytics-trackers";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "~/components/ui/sheet";
import { useCart } from "~/lib/cart";
import { CartContents } from "./cart-contents";
import { useCartDrawer } from "./cart-drawer-context";

export function CartDrawer() {
  const { isOpen, setOpen } = useCartDrawer();
  const cart = useCart((state) => state.data);

  // Shopify's own actions (e.g. from installed apps) open this drawer rather than /cart.
  useEffect(() => {
    window.Shopify?.actions?.openCart?.configure({ handler: async () => setOpen(true) });
  }, [setOpen]);

  useEffect(() => {
    if (isOpen) publishCartViewed(cart);
  }, [isOpen, cart]);

  return (
    <Sheet open={isOpen} onOpenChange={setOpen}>
      <SheetContent className="gap-0 data-[side=right]:w-[90%] *:data-[slot=sheet-close]:top-4 *:data-[slot=sheet-close]:text-white *:data-[slot=sheet-close]:focus-visible:outline-gold data-[side=right]:sm:max-w-100">
        <SheetHeader className="bg-black p-5">
          <SheetTitle className="font-sans text-base font-semibold tracking-[0.12em] text-gold uppercase">
            Количка
          </SheetTitle>
        </SheetHeader>
        <CartContents onNavigate={() => setOpen(false)} />
      </SheetContent>
    </Sheet>
  );
}
