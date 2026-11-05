type Money = { amount: string };

/** Official fixed euro conversion rate for the Bulgarian lev. */
const BGN_PER_EUR = 1.95583;

export const formatMoney = ({ amount }: Money) => `€${Number(amount).toFixed(2).replace(".", ",")}`;

export const formatBgn = ({ amount }: Money) => `${(Number(amount) * BGN_PER_EUR).toFixed(2)} лв.`;

/** Shopify reports an unset compare-at price as null or, on price ranges, as 0. */
export const isOnSale = (price: Money, compareAtPrice?: Money | null) =>
  compareAtPrice != null && Number(compareAtPrice.amount) > Number(price.amount);
