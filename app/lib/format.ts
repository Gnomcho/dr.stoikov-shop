type Money = { amount: string };

/** Official fixed euro conversion rate for the Bulgarian lev. */
const BGN_PER_EUR = 1.95583;

/** Bulgarian style, „56,99 €“, with a no-break space. Built by hand so server and browser render the same text. */
export const formatMoney = ({ amount }: Money) => `${Number(amount).toFixed(2).replace(".", ",")}\u00a0€`;

export const formatBgn = ({ amount }: Money) =>
  `${(Number(amount) * BGN_PER_EUR).toFixed(2).replace(".", ",")}\u00a0лв.`;

/** Shopify reports an unset compare-at price as null or, on price ranges, as 0. */
export const isOnSale = (price: Money, compareAtPrice?: Money | null) =>
  compareAtPrice != null && Number(compareAtPrice.amount) > Number(price.amount);
