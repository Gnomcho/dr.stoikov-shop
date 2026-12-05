import { cn } from "cn";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { useCartDrawer } from "~/components/cart/cart-drawer-context";
import { buttonVariants } from "~/components/ui/button";
import { useCart, useCartForm } from "~/lib/cart";
import { formatMoney } from "~/lib/format";
import { PACKAGE_PUBLISHED } from "~/lib/launch";
import { CONTAINER } from "~/lib/layout";
import { FREE_SHIPPING_FROM, paths } from "~/lib/paths";
import { type ProtocolKey, PROTOCOLS } from "~/lib/protocols";
import { PackageBand } from "./package-band";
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
export function toProtocolCards(products: Partial<Record<ProtocolKey, ProtocolProduct | null | undefined>>) {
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
    // Above the card's stretched link, so it stays its own target.
    <form {...formProps({ afterSubmit: () => setOpen(true) })} className="relative z-10">
      <input type="hidden" {...register("merchandiseId", { value: variantId })} />
      <input type="hidden" {...register("quantity", { value: 1 })} />
      <button
        type="submit"
        {...register("add")}
        disabled={busy}
        className={buttonVariants({
          variant: "ink",
          size: "cta-sm",
          className: "w-full px-4 dark:bg-gold dark:text-black dark:hover:bg-[#d6b56f]",
        })}
      >
        {/* One inline run: as loose text in the flex button, „ в количката“ would lose its leading space. */}
        {busy ? (
          <span>
            Добавя се<span className="sr-only"> {name}</span>…
          </span>
        ) : (
          <span>
            Добавете<span className="sr-only"> {name}</span> в количката
          </span>
        )}
      </button>
    </form>
  );
}

/**
 * One protocol under its pillar: the jar, the pillar and the product, for whom, what's in it, how it's taken, its
 * authorised claims, its price and one action. The card's id is the pillar's anchor, which `/kozha` and the like open.
 */
export function ProtocolCard({
  card,
  headingLevel: Heading = "h3",
  compact = false,
}: {
  card: ProtocolCardData;
  headingLevel?: "h2" | "h3";
  /** For the home page, where a row per product follows with the composition and intake: those are left out here. */
  compact?: boolean;
}) {
  const { url, price, availableForSale, quickAddVariantId } = card;
  const protocol = PROTOCOLS.find(({ key }) => key === card.key)!;
  const { name, pillar, anchor, descriptor, forWhom, ingredients, dose, supply, accent, Jar } = protocol;
  // The pillar is a label, so its product's authorised claims travel with it (Reg. 1924/2006, art. 10(3)).
  const claims = [protocol.pillarClaim, protocol.claim].filter((claim) => claim !== null);

  return (
    // On phones the jar sits beside the name, so all three fit in little more than two screens.
    <li
      id={anchor}
      className="group relative grid scroll-mt-20 grid-cols-[7rem_minmax(0,1fr)] min-[900px]:flex min-[900px]:flex-col dark:border dark:border-t-2 dark:border-gold/15 dark:border-t-gold/70 dark:bg-[#080808] dark:p-4 min-[900px]:dark:p-0"
    >
      <div
        className={cn(
          "relative flex items-end justify-center border-t-2 bg-ivory-deep max-[899px]:min-h-40 min-[900px]:h-72",
          accent,
          // On the dark page: one gold edge for all three, and a pool of warm light for the jar to stand in.
          "dark:border-t-0 dark:bg-[#0d0c0b] dark:bg-[radial-gradient(ellipse_at_50%_80%,rgb(197_160_89/0.2),transparent_62%)] max-[899px]:dark:h-34 max-[899px]:dark:min-h-0 max-[899px]:dark:self-start min-[900px]:dark:h-60",
        )}
      >
        <span
          aria-hidden
          className="absolute bottom-[9%] left-1/2 h-3 w-[56%] -translate-x-1/2 rounded-[50%] bg-[#3b2f1f]/30 blur-sm min-[900px]:h-5 min-[900px]:w-[44%] min-[900px]:blur-md dark:bg-black/70"
        />
        <Jar
          alt=""
          sizes="(min-width: 900px) 150px, 70px"
          className="relative mb-[10%] h-[72%] w-auto transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-safe:group-hover:-translate-y-1 min-[900px]:h-[74%] dark:brightness-[0.94] dark:contrast-[1.04]"
        />
      </div>

      <div className="pl-5 min-[900px]:pt-6 min-[900px]:pl-0 min-[900px]:dark:px-6">
        <Heading className="text-[34px] leading-none min-[900px]:text-[40px]">
          {/* The pillar is the card's one link; it stretches over the whole card and names the product too. */}
          <Link
            to={url}
            aria-label={`${pillar}: ${name}`}
            className="decoration-1 underline-offset-4 group-hover:underline after:absolute after:inset-0"
          >
            {pillar}
          </Link>
        </Heading>
        <p className="mt-2 text-[15px]">
          <span className="font-medium tracking-[0.03em]">{name}</span>
          <span className="text-muted-foreground">, хранителна добавка</span>
        </p>
        <p className="mt-2 text-[17px] dark:text-[15px] dark:font-medium dark:tracking-[0.04em] dark:text-gold">
          {descriptor}
        </p>
        <p className={cn("mt-2 flex flex-wrap items-baseline gap-x-2 min-[900px]:hidden", compact && "hidden")}>
          <span className="text-xl font-medium tabular-nums">{formatMoney(price)}</span>
          <span className="text-sm text-muted-foreground">{supply}</span>
        </p>
      </div>

      <div className="col-span-2 flex flex-1 flex-col pt-4 min-[900px]:pt-0 min-[900px]:dark:px-6 min-[900px]:dark:pb-6">
        {/* Three lines held on desktop, so the rule below lines up across the cards. */}
        <p className="text-[17px]/relaxed min-[900px]:mt-4 min-[900px]:min-h-[3lh] dark:text-[15px]/relaxed dark:text-bone">
          {forWhom}
        </p>
        {!compact && (
          <dl className="mt-4 flex flex-col gap-3 border-t pt-4 text-[15px]/relaxed">
            <div>
              <dt className="font-medium">Състав</dt>
              <dd className="text-muted-foreground">{ingredients}</dd>
            </div>
            <div>
              <dt className="font-medium">Прием</dt>
              <dd className="text-muted-foreground">{dose}</dd>
            </div>
          </dl>
        )}
        {claims.map((claim) => (
          <p key={claim} className="mt-3 text-sm/relaxed text-muted-foreground first:mt-4">
            {claim}*
          </p>
        ))}

        <div className="mt-auto pt-6 dark:mt-auto dark:pt-0">
          <div aria-hidden className="hidden dark:mt-6 dark:mb-5 dark:block dark:border-t dark:border-gold/15" />
          <p className={cn("mb-4 flex items-baseline gap-3", !compact && "max-[899px]:hidden")}>
            <span className="text-2xl font-medium tabular-nums">{formatMoney(price)}</span>
            <span className="text-sm text-muted-foreground">{supply}</span>
          </p>
          {quickAddVariantId ? (
            <QuickAdd variantId={quickAddVariantId} name={name} />
          ) : (
            !availableForSale && (
              <p className="flex h-12 items-center justify-center border text-[15px] text-muted-foreground">
                Изчерпано
              </p>
            )
          )}
        </div>
      </div>
    </li>
  );
}

/** The heading level follows the page: h3 under a section heading, h2 straight under a page title. */
export function ProtocolGrid({
  cards,
  headingLevel,
  compact,
}: {
  cards: ProtocolCardData[];
  headingLevel?: "h2" | "h3";
  compact?: boolean;
}) {
  return (
    <ul
      className={cn("grid min-[900px]:grid-cols-3", compact ? "gap-5 min-[900px]:gap-6" : "gap-12 min-[900px]:gap-8")}
    >
      {cards.map((card) => (
        <ProtocolCard key={card.key} card={card} headingLevel={headingLevel} compact={compact} />
      ))}
    </ul>
  );
}

export function ProtocolsSection({ protocols }: { protocols: ProtocolCardData[] }) {
  if (protocols.length === 0) return null;

  return (
    <section
      id="protocols"
      className="scroll-mt-16 border-t border-gold/15 bg-background py-14 text-foreground min-[900px]:py-20"
    >
      <div className={CONTAINER}>
        <SectionHeading
          title="Тяло. Кожа. Дълголетие."
          intro="Три хранителни добавки, всяка с публикуван състав и прием."
        />
        <ProtocolGrid cards={protocols} compact />
        {PACKAGE_PUBLISHED && <PackageBand cards={protocols} />}
        <p className="mt-10 max-w-170 text-[15px]/relaxed">
          Доставка за 1–3 работни дни, безплатна над {FREE_SHIPPING_FROM}. Плащане при доставка или с карта. 14 дни
          право на отказ.
        </p>
        <div className="mt-6 flex flex-col gap-5 min-[900px]:flex-row min-[900px]:items-start min-[900px]:justify-between">
          <p className="max-w-170 text-sm/relaxed text-muted-foreground">
            * Разрешена здравна претенция за посочената съставка. Хранителните добавки не заместват разнообразното и
            балансирано хранене и здравословния начин на живот.
          </p>
          <Link
            to={paths.catalog}
            className="inline-flex min-h-11 shrink-0 items-center gap-2 text-[15px] font-medium underline-offset-4 hover:underline"
          >
            Всички продукти
            <ArrowRight aria-hidden className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
