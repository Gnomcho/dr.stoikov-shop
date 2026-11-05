import { cn } from "cn";
import { formatBgn, formatMoney, isOnSale } from "~/lib/format";

type Money = { amount: string };

interface PriceProps {
  price: Money;
  compareAtPrice?: Money | null;
  className?: string;
}

/** Shows EUR with the BGN equivalent next to it, matching the live store. */
export function Price({ price, compareAtPrice, className }: PriceProps) {
  const onSale = isOnSale(price, compareAtPrice);
  return (
    <p className={cn("flex flex-wrap items-baseline gap-x-2", className)}>
      {onSale && compareAtPrice && (
        <s className="text-[0.85em] opacity-70">
          <span className="sr-only">Стара цена: </span>
          {formatMoney(compareAtPrice)}
        </s>
      )}
      <span className={cn(onSale && "font-bold text-sale")}>{formatMoney(price)}</span>
      <span className="text-[0.75em] opacity-70">/ {formatBgn(price)}</span>
    </p>
  );
}
