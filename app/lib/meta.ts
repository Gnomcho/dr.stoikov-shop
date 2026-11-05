import { SHOP_NAME } from "./shop";

export const pageTitle = (title?: string | null) => {
  if (!title) return SHOP_NAME;
  return title.includes(SHOP_NAME) ? title : `${title} – ${SHOP_NAME}`;
};
