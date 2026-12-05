import { cn } from "cn";
import { formatMoney, isOnSale } from "~/lib/format";

type Money = { amount: string };

interface PriceProps {
  price: Money;
  compareAtPrice?: Money | null;
  className?: string;
}

/** The price in euros, with the compare-at price struck through and muted when there is one. The price stays ink. */
export function Price({ price, compareAtPrice, className }: PriceProps) {
  const onSale = isOnSale(price, compareAtPrice);
  return (
    <p className={cn("flex flex-wrap items-baseline gap-x-2", className)}>
      {onSale && compareAtPrice && (
        <s className="text-[0.85em] text-muted-foreground">
          <span className="sr-only">Стара цена: </span>
          {formatMoney(compareAtPrice)}
        </s>
      )}
      <span className="tabular-nums">{formatMoney(price)}</span>
    </p>
  );
}
