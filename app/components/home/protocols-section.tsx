import { cn } from "cn";
import { Link } from "react-router";
import { useCartDrawer } from "~/components/cart/cart-drawer-context";
import { Price } from "~/components/product/price";
import { buttonVariants } from "~/components/ui/button";
import { useCartForm } from "~/lib/cart";
import { resizedImage } from "~/lib/images";
import { SectionHeading } from "./section-heading";

/** The home page's copy for each protocol, keyed by its alias in the home route's query. */
const PROTOCOLS = [
  {
    key: "deflamax",
    name: "DEFLAMAX",
    descriptor: "Протокол за ежедневен баланс",
    purpose:
      "9 активни съставки — куркума, босвелия, ресвератрол, астаксантин, витамини А и B2 и още — в една дневна доза.",
    accent: "border-t-gold",
  },
  {
    key: "skinProtocol",
    name: "SKIN PROTOCOL",
    descriptor: "Грижа за кожата отвътре",
    purpose:
      "Колагенови пептиди, хиалуронова киселина и витамин C, който допринася за нормалното образуване на колаген за нормалната функция на кожата.",
    accent: "border-t-[#d8a79b]",
  },
  {
    key: "burn",
    name: "BURN",
    descriptor: "Метаболизъм и енергия",
    purpose: "Берберин, зелен чай, гуарана, глицин и капсаицин — за хора, които вече следват режим и движение.",
    accent: "border-t-[#c8692c]",
  },
] as const;

type ProtocolKey = (typeof PROTOCOLS)[number]["key"];

interface ProtocolProduct {
  handle: string;
  availableForSale: boolean;
  featuredImage?: { url: string; altText?: string | null } | null;
  priceRange: { minVariantPrice: { amount: string } };
  variants: { nodes: { id: string; availableForSale: boolean }[] };
}

/** Pairs each protocol's copy with its live product data. A protocol missing from the store is left out. */
export function toProtocolCards(products: Record<ProtocolKey, ProtocolProduct | null | undefined>) {
  return PROTOCOLS.flatMap((protocol) => {
    const product = products[protocol.key];
    if (!product) return [];

    const [variant, ...otherVariants] = product.variants.nodes;
    return [
      {
        ...protocol,
        url: `/products/${product.handle}`,
        image: product.featuredImage ?? null,
        price: product.priceRange.minVariantPrice,
        availableForSale: product.availableForSale,
        // Adding from here only makes sense when there's no option to choose.
        quickAddVariantId: otherVariants.length === 0 && variant?.availableForSale ? variant.id : null,
      },
    ];
  });
}

export type ProtocolCardData = ReturnType<typeof toProtocolCards>[number];

function QuickAdd({ variantId, name }: { variantId: string; name: string }) {
  const { formProps, register } = useCartForm();
  const { setOpen } = useCartDrawer();

  return (
    <form {...formProps({ afterSubmit: () => setOpen(true) })} className="flex-1">
      <input type="hidden" {...register("merchandiseId", { value: variantId })} />
      <input type="hidden" {...register("quantity", { value: 1 })} />
      <button
        type="submit"
        {...register("add")}
        className={buttonVariants({ variant: "cta", size: "cta-sm", className: "w-full px-4 shadow-none" })}
      >
        Добави<span className="sr-only"> {name} в количката</span>
      </button>
    </form>
  );
}

function ProtocolCard({ protocol }: { protocol: ProtocolCardData }) {
  const { name, descriptor, purpose, accent, url, image, price, availableForSale, quickAddVariantId } = protocol;

  return (
    <li className={cn("flex flex-col border border-t-2 border-white/10 bg-[#0d0d0d]", accent)}>
      <Link to={url} tabIndex={-1} aria-hidden className="group block overflow-hidden bg-[#f4f1ec]">
        {image && (
          <img
            src={resizedImage(image.url, 800)}
            srcSet={`${resizedImage(image.url, 400)} 400w, ${resizedImage(image.url, 800)} 800w`}
            sizes="(min-width: 900px) 33vw, 100vw"
            alt=""
            loading="lazy"
            className="aspect-4/3 w-full object-cover transition duration-500 group-hover:scale-[1.03] min-[900px]:aspect-square"
          />
        )}
      </Link>
      <div className="flex flex-1 flex-col p-7">
        <p className="mb-2 text-[11px] tracking-[2px] text-muted-foreground uppercase">{descriptor}</p>
        <h3 className="mb-4 text-2xl tracking-[2px]">
          <Link to={url} className="transition-colors hover:text-gold">
            {name}
          </Link>
        </h3>
        <p className="mb-6 grow text-sm/relaxed font-light text-[#bbb]">{purpose}</p>
        <Price price={price} className="mb-6 font-sans text-lg text-white" />
        <div className="flex gap-3">
          <Link
            to={url}
            className={buttonVariants({ variant: "gold-outline", size: "cta-sm", className: "flex-1 px-4" })}
          >
            Виж протокола<span className="sr-only"> {name}</span>
          </Link>
          {quickAddVariantId ? (
            <QuickAdd variantId={quickAddVariantId} name={name} />
          ) : (
            !availableForSale && (
              <span className="flex flex-1 items-center justify-center border border-white/15 text-xs tracking-[1px] text-muted-foreground uppercase">
                Изчерпано
              </span>
            )
          )}
        </div>
      </div>
    </li>
  );
}

export function ProtocolsSection({ protocols }: { protocols: ProtocolCardData[] }) {
  if (protocols.length === 0) return null;

  return (
    <section id="protocols" className="dark scroll-mt-32 bg-black py-20 text-white min-[900px]:py-28">
      <div className="mx-auto max-w-300 px-5">
        <SectionHeading
          eyebrow="Протоколите"
          title="Три формули. Всяка с ясна цел."
          intro="Всеки протокол е създаден за конкретна роля в ежедневието ви — без излишни съставки и без обещания за чудеса."
        />
        <ul className="grid gap-6 min-[900px]:grid-cols-3 min-[900px]:gap-7.5">
          {protocols.map((protocol) => (
            <ProtocolCard key={protocol.key} protocol={protocol} />
          ))}
        </ul>
      </div>
    </section>
  );
}
