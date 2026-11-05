import { useEffect } from "react";
import { publishCartViewed } from "~/components/analytics-trackers";
import { CartContents } from "~/components/cart/cart-contents";
import { PageHeading } from "~/components/layout/page-heading";
import { useCart } from "~/lib/cart";
import { pageTitle } from "~/lib/meta";

export function meta() {
  return [{ title: pageTitle("Количка") }];
}

/** The drawer's fallback: where the header's cart link goes without JavaScript. */
export default function CartPage() {
  const cart = useCart((state) => state.data);

  useEffect(() => {
    publishCartViewed(cart);
  }, [cart]);

  return (
    <div className="mx-auto max-w-200 px-5 py-15">
      <PageHeading title="Количка" />
      <div className="flex flex-col border">
        <CartContents />
      </div>
    </div>
  );
}
