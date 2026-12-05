import { Minus, Plus } from "lucide-react";
import { Link } from "react-router";
import { buttonVariants } from "~/components/ui/button";
import { type CartData, useCart, useCartForm } from "~/lib/cart";
import { formatMoney } from "~/lib/format";
import { resizedImage } from "~/lib/images";
import { FREE_SHIPPING_THRESHOLD, paths } from "~/lib/paths";
import { protocolByHandle } from "~/lib/protocols";

type CartLine = CartData["lines"]["nodes"][number];

/** Checkout applies the real shipping rule; this only tells the shopper how close they are to it. */
function FreeShippingNote({ total }: { total: number }) {
  const remaining = FREE_SHIPPING_THRESHOLD - total;
  return (
    <p className="mb-4 text-center text-sm text-muted-foreground">
      {remaining > 0
        ? `Остават ${formatMoney({ amount: String(remaining) })} до безплатна доставка`
        : "Доставката е безплатна"}
    </p>
  );
}

function CartLineItem({ line, onNavigate }: { line: CartLine; onNavigate?: () => void }) {
  const { formProps, register } = useCartForm();
  const isPending = useCart((state) => state.pending.lines.has(line.id));
  const lineError = useCart((state) => state.errors.lines.get(line.id))?.userErrors[0];
  const { merchandise } = line;
  const product = merchandise?.product;
  // The protocols go by their own names, not the Shopify titles („Dеflamax by Dr. Stoykov“).
  const protocol = product?.handle ? protocolByHandle(product.handle) : undefined;
  const title = protocol?.name ?? product?.title ?? merchandise?.title ?? "Продукт";
  const options = merchandise?.selectedOptions
    ?.filter(({ value }) => value !== "Default Title")
    .map(({ value }) => value)
    .join(" / ");

  return (
    <li className="mb-5 flex gap-4 border-b pb-5" aria-busy={isPending || undefined}>
      {protocol ? (
        <span className="flex size-22 shrink-0 items-end justify-center bg-ivory-deep pt-2">
          <protocol.Jar alt="" sizes="44px" className="h-18 w-auto" />
        </span>
      ) : (
        merchandise?.image && (
          <img src={resizedImage(merchandise.image.url, 180)} alt="" className="size-22 object-cover" />
        )
      )}
      <div className="min-w-0 flex-1">
        {product?.handle ? (
          <Link
            to={`/products/${product.handle}`}
            onClick={onNavigate}
            className="mb-1 block text-base font-medium tracking-[0.03em] underline-offset-4 hover:underline"
          >
            {title}
          </Link>
        ) : (
          <p className="mb-1 text-base font-medium">{title}</p>
        )}
        {protocol && (
          <p className="mb-2 text-[13px] text-muted-foreground">
            {protocol.pillar}, {protocol.supply}
          </p>
        )}
        {options && <p className="mb-2 text-[13px] text-muted-foreground">{options}</p>}
        <form {...formProps()} className="mt-2">
          {/* Lets Enter in the quantity input submit the "set" intent. */}
          <button {...register("set")} />
          <input type="hidden" {...register("lineId", { value: line.id })} />
          <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
            <div className="flex items-center border">
              <button
                type="submit"
                {...register("decrease")}
                aria-label={`Намалете количеството на ${title}`}
                className="flex size-11 items-center justify-center bg-muted disabled:opacity-50"
              >
                <Minus aria-hidden className="size-3.5" />
              </button>
              <input
                {...register("quantity", { value: line.quantity, interactive: true })}
                aria-label={`Количество на ${title}`}
                className="size-11 bg-transparent text-center text-sm"
              />
              <button
                type="submit"
                {...register("increase")}
                aria-label={`Увеличете количеството на ${title}`}
                className="flex size-11 items-center justify-center bg-muted disabled:opacity-50"
              >
                <Plus aria-hidden className="size-3.5" />
              </button>
            </div>
            <span className="text-base font-medium tabular-nums">{formatMoney(line.cost.totalAmount)}</span>
          </div>
          <button
            type="submit"
            {...register("remove")}
            className="mt-2 text-[13px] text-muted-foreground underline disabled:opacity-50"
          >
            Премахнете
          </button>
        </form>
        {lineError && (
          <p role="alert" className="mt-2 text-[13px] text-destructive">
            {lineError.message}
          </p>
        )}
      </div>
    </li>
  );
}

/** The cart itself, shared by the drawer and the /cart page. */
export function CartContents({ onNavigate }: { onNavigate?: () => void }) {
  const cart = useCart((state) => state.data);
  const isLoading = useCart((state) => state.loading);
  const networkError = useCart((state) => state.errors.network)[0];
  // The first add to an empty cart has no optimistic line to show until Shopify answers.
  const isUpdating = useCart((state) => Boolean(state.pending.cost));
  const lines = cart.lines.nodes;

  if (isLoading) return <p className="p-10 text-center text-muted-foreground">Зареждане…</p>;

  if (lines.length === 0 && isUpdating) {
    return (
      <p role="status" className="p-10 text-center text-muted-foreground">
        Добавяме продукта…
      </p>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="flex flex-1 flex-col items-center gap-6 p-10 text-center">
        {networkError ? (
          <p role="alert" className="text-destructive">
            Продуктът не беше добавен. Опитайте отново.
          </p>
        ) : (
          <p>Количката е празна.</p>
        )}
        <Link to={paths.catalog} onClick={onNavigate} className={buttonVariants({ variant: "ink", size: "cta-sm" })}>
          Към продуктите
        </Link>
      </div>
    );
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col font-sans">
      <ul className="flex-1 overflow-y-auto p-5">
        {lines.map((line) => (
          <CartLineItem key={line.id} line={line} onNavigate={onNavigate} />
        ))}
      </ul>
      <div className="border-t bg-muted p-5">
        {networkError && (
          <p role="alert" className="mb-3 text-center text-[13px] text-destructive">
            Количката не беше обновена. Опитайте отново.
          </p>
        )}
        <p className="mb-3 flex justify-between text-lg font-medium tabular-nums">
          <span>Общо:</span>
          <span>{formatMoney(cart.cost.totalAmount)}</span>
        </p>
        <FreeShippingNote total={Number(cart.cost.totalAmount.amount)} />
        {cart.checkoutUrl && (
          <a
            href={cart.checkoutUrl}
            className={buttonVariants({ variant: "ink", size: "cta-sm", className: "w-full" })}
          >
            Завършете поръчката
          </a>
        )}
      </div>
    </div>
  );
}
