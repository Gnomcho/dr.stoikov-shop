import { cn } from "cn";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { useCartDrawer } from "~/components/cart/cart-drawer-context";
import { buttonVariants } from "~/components/ui/button";
import { useCart, useCartForm } from "~/lib/cart";
import { formatMoney } from "~/lib/format";
import { paths } from "~/lib/paths";
import { type ProtocolKey, PROTOCOLS } from "~/lib/protocols";
import { SectionHeading } from "./section-heading";

interface ProtocolProduct {
  handle: string;
  availableForSale: boolean;
  priceRange: { minVariantPrice: { amount: string } };
  variants: { nodes: { id: string; availableForSale: boolean }[] };
}

/**
 * Each protocol's live product data, in the site's order. A protocol missing from the store is left out. Loaders
 * return this, so it holds only data; the cards take the copy and the jar image from `PROTOCOLS`.
 */
export function toProtocolCards(products: Record<ProtocolKey, ProtocolProduct | null | undefined>) {
  return PROTOCOLS.flatMap(({ key }) => {
    const product = products[key];
    if (!product) return [];

    const [variant, ...otherVariants] = product.variants.nodes;
    return [
      {
        key,
        url: paths.product(product.handle),
        price: product.priceRange.minVariantPrice,
        availableForSale: product.availableForSale,
        // Adding from here only makes sense when there's no option to choose.
        quickAddVariantId: otherVariants.length === 0 && variant?.availableForSale ? variant.id : null,
      },
    ];
  });
}

export type ProtocolCardData = ReturnType<typeof toProtocolCards>[number];

/**
 * A plain form post to the cart, so it works before hydration; once interactive it opens the drawer, which shows the
 * line, its price and any error. While a cart change is in flight the button waits, so a double tap can't add twice.
 */
function QuickAdd({ variantId, name }: { variantId: string; name: string }) {
  const { formProps, register } = useCartForm();
  const { setOpen } = useCartDrawer();
  const busy = useCart((state) => Boolean(state.pending.cost) || state.pending.lines.size > 0);

  return (
    <form {...formProps({ afterSubmit: () => setOpen(true) })} className="min-w-32 flex-1">
      <input type="hidden" {...register("merchandiseId", { value: variantId })} />
      <input type="hidden" {...register("quantity", { value: 1 })} />
      <button
        type="submit"
        {...register("add")}
        disabled={busy}
        className={buttonVariants({ variant: "ink", size: "cta-sm", className: "w-full px-4" })}
      >
        {busy ? "Добавя се…" : "Добавете"}
        <span className="sr-only"> {name} в количката</span>
      </button>
    </form>
  );
}

function ProtocolCard({ card }: { card: ProtocolCardData }) {
  const { url, price, availableForSale, quickAddVariantId } = card;
  const protocol = PROTOCOLS.find(({ key }) => key === card.key)!;
  const { name, descriptor, forWhom, ingredients, dose, supply, claim, accent, Jar } = protocol;

  return (
    // On phones the jar sits beside the name, so all three cards fit in little more than two screens.
    <li
      className={cn(
        "grid grid-cols-[7rem_minmax(0,1fr)] border border-t-2 bg-card min-[900px]:flex min-[900px]:flex-col",
        accent,
      )}
    >
      <Link
        to={url}
        tabIndex={-1}
        aria-hidden
        className="group relative flex items-end justify-center overflow-hidden bg-ivory-deep min-[900px]:h-72"
      >
        <span
          aria-hidden
          className="absolute bottom-[9%] left-1/2 h-3 w-[56%] -translate-x-1/2 rounded-[50%] bg-[#3b2f1f]/30 blur-sm min-[900px]:h-5 min-[900px]:w-[44%] min-[900px]:blur-md"
        />
        <Jar
          alt=""
          sizes="(min-width: 900px) 150px, 70px"
          className="relative mb-[10%] h-[72%] w-auto transition-transform duration-500 group-hover:-translate-y-1.5 min-[900px]:h-[74%]"
        />
      </Link>

      <div className="px-5 pt-5 pb-4 min-[900px]:px-7 min-[900px]:pt-7 min-[900px]:pb-0">
        <p className="mb-2 text-[13px] font-medium tracking-[0.06em] text-muted-foreground uppercase min-[900px]:mb-3">
          Хранителна добавка<span className="max-[899px]:hidden"> · {supply}</span>
        </p>
        <h3 className="text-[28px] leading-none font-semibold tracking-[0.03em] min-[900px]:text-[32px]">
          <Link to={url} className="transition-colors hover:text-brand">
            {name}
          </Link>
        </h3>
        <p className="mt-2 text-[15px] font-semibold text-brand">{descriptor}</p>
        {/* On phones the price sits here, beside the jar, rather than above the buttons. */}
        <p className="mt-2 flex flex-wrap items-baseline gap-x-2 min-[900px]:hidden">
          <span className="text-xl font-semibold">{formatMoney(price)}</span>
          <span className="text-[13px] text-muted-foreground">{supply}</span>
        </p>
      </div>

      <div className="col-span-2 flex flex-1 flex-col px-5 pb-5 min-[900px]:px-7 min-[900px]:pb-7">
        <p className="mt-1 text-base/relaxed min-[900px]:mt-4">{forWhom}</p>

        <dl className="mt-4 flex flex-col gap-3 border-t pt-4 text-[15px]/relaxed min-[900px]:mt-5 min-[900px]:pt-5">
          <div>
            <dt className="font-semibold">Състав</dt>
            <dd className="text-muted-foreground">{ingredients}</dd>
          </div>
          <div>
            <dt className="font-semibold">Прием</dt>
            <dd className="text-muted-foreground">{dose}</dd>
          </div>
        </dl>
        {claim && <p className="mt-4 text-sm/relaxed text-muted-foreground">{claim}*</p>}

        <div className="mt-auto pt-5 min-[900px]:pt-6">
          <p className="mb-4 flex items-baseline gap-2 max-[899px]:hidden">
            <span className="text-2xl font-semibold">{formatMoney(price)}</span>
            <span className="text-sm text-muted-foreground">за 30 дни</span>
          </p>
          {/* Side by side, stacking only on the narrowest phones. */}
          <div className="flex flex-wrap gap-3">
            <Link
              to={url}
              className={buttonVariants({ variant: "ink-outline", size: "cta-sm", className: "min-w-32 flex-1 px-4" })}
            >
              Вижте<span className="sr-only"> {name}</span>
            </Link>
            {quickAddVariantId ? (
              <QuickAdd variantId={quickAddVariantId} name={name} />
            ) : (
              !availableForSale && (
                <span className="flex flex-1 items-center justify-center border text-sm font-semibold tracking-[0.08em] text-muted-foreground uppercase">
                  Изчерпано
                </span>
              )
            )}
          </div>
        </div>
      </div>
    </li>
  );
}

export function ProtocolsSection({ protocols }: { protocols: ProtocolCardData[] }) {
  if (protocols.length === 0) return null;

  return (
    <section
      id="protocols"
      className="ivory scroll-mt-14 bg-background py-12 text-foreground min-[900px]:scroll-mt-16 min-[900px]:py-20"
    >
      <div className="mx-auto max-w-300 px-5">
        <SectionHeading
          eyebrow="Протоколите"
          title={protocols.length === 3 ? "Три формули. Всяка с ясна цел." : "Формули с ясна цел."}
          intro="Всяка формула има конкретна роля в ежедневието ви. Сравнете състава и приема и изберете според целта си."
        />
        <ul className="grid gap-6 min-[900px]:grid-cols-3 min-[900px]:gap-7">
          {protocols.map((card) => (
            <ProtocolCard key={card.key} card={card} />
          ))}
        </ul>
        <div className="mt-8 flex flex-col gap-5 min-[900px]:flex-row min-[900px]:items-start min-[900px]:justify-between">
          <p className="max-w-170 text-sm/relaxed text-muted-foreground">
            * Разрешена здравна претенция за посочената съставка. Хранителните добавки не заместват разнообразното и
            балансирано хранене и здравословния начин на живот.
          </p>
          <Link
            to={paths.catalog}
            className="inline-flex min-h-11 shrink-0 items-center gap-2 text-[15px] font-semibold text-foreground hover:text-brand"
          >
            Всички продукти
            <ArrowRight aria-hidden className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
