import { useState } from "react";
import { Link } from "react-router";
import { useCartDrawer } from "~/components/cart/cart-drawer-context";
import { buttonVariants } from "~/components/ui/button";
import { useCartActions } from "~/lib/cart";
import { formatMoney } from "~/lib/format";
import { FREE_SHIPPING_THRESHOLD } from "~/lib/paths";
import { PROTOCOLS } from "~/lib/protocols";
import type { ProtocolCardData } from "./protocols-section";

/**
 * Adds the three products in one request. A cart form posts a single line, so this sends the cart endpoint the JSON
 * form, which takes several, then reloads the cart and opens it. On failure it says so without claiming any were added:
 * the drawer shows what the cart holds.
 */
function AddAllThree({ variantIds }: { variantIds: string[] }) {
  const { refresh } = useCartActions();
  const { setOpen } = useCartDrawer();
  const [state, setState] = useState<"idle" | "adding" | "failed">("idle");

  const add = async () => {
    setState("adding");
    try {
      const response = await fetch("/api/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ lines: variantIds.map((merchandiseId) => ({ merchandiseId, quantity: 1 })) }),
      });
      const result = (await response.json().catch(() => null)) as { errors?: unknown[] } | null;
      if (!response.ok || result?.errors?.length) throw new Error("cart");
      setState("idle");
    } catch {
      setState("failed");
    } finally {
      await refresh();
      setOpen(true);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={add}
        disabled={state === "adding"}
        className={buttonVariants({ variant: "ink", size: "cta-sm", className: "mt-6 w-full" })}
      >
        {state === "adding" ? "Добавят се…" : "Добавете трите в количката"}
      </button>
      {state === "failed" && (
        <p role="alert" className="mt-3 text-sm/relaxed text-destructive">
          Не успяхме да добавим трите продукта. Проверете количката и опитайте отново.
        </p>
      )}
    </>
  );
}

/**
 * „Цялостен пакет“: the three products in one order, at the sum of their prices, with each one's intake and the rule
 * that DEFLAMAX and SKIN PROTOCOL aren't taken on the same day. Never a saving or a struck total: there's no bundle
 * discount. Shown only when all three can be added as they are (`PACKAGE_PUBLISHED` decides whether at all).
 */
export function PackageBand({ cards }: { cards: ProtocolCardData[] }) {
  const variantIds = cards.flatMap(({ quickAddVariantId }) => (quickAddVariantId ? [quickAddVariantId] : []));
  if (cards.length !== PROTOCOLS.length || variantIds.length !== cards.length) return null;

  const total = { amount: String(cards.reduce((sum, { price }) => sum + Number(price.amount), 0)) };

  return (
    <section
      id="paket"
      aria-labelledby="package-heading"
      className="mt-14 grid scroll-mt-20 gap-10 border-t-2 border-t-gold bg-ivory-deep p-6 min-[900px]:grid-cols-[minmax(0,1fr)_18rem] min-[900px]:p-10 dark:bg-[#111]"
    >
      <div>
        <h3 id="package-heading" className="text-[34px] leading-none min-[900px]:text-[40px]">
          Цялостен пакет
        </h3>
        <p className="mt-3 text-[17px]">Тяло, Кожа и Дълголетие — трите хранителни добавки в една поръчка.</p>
        <ul className="mt-6 border-t text-[15px]/relaxed">
          {cards.map(({ key, url, price }) => {
            const { pillar, name, dose } = PROTOCOLS.find((protocol) => protocol.key === key)!;
            return (
              <li key={key} className="grid grid-cols-[6.5rem_minmax(0,1fr)_auto] gap-x-4 border-b py-3">
                <span className="text-muted-foreground">{pillar}</span>
                <span>
                  <Link to={url} className="font-medium underline-offset-4 hover:underline">
                    {name}
                  </Link>
                  , {dose.toLowerCase()}
                </span>
                <span className="tabular-nums">{formatMoney(price)}</span>
              </li>
            );
          })}
        </ul>
        <p className="mt-5 text-[17px]/relaxed">
          DEFLAMAX и SKIN PROTOCOL съдържат астаксантин, затова не ги приемайте в един и същ ден. Преди прием прочетете
          предупрежденията на всеки продукт.
        </p>
      </div>
      <div className="min-[900px]:pt-1">
        <p className="text-sm text-muted-foreground">Обща цена на трите продукта</p>
        <p className="mt-1 text-[32px] leading-none font-medium tabular-nums">{formatMoney(total)}</p>
        {Number(total.amount) >= FREE_SHIPPING_THRESHOLD && (
          <p className="mt-2 text-sm text-muted-foreground">Безплатна доставка</p>
        )}
        <AddAllThree variantIds={variantIds} />
      </div>
    </section>
  );
}
