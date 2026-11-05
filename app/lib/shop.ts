import type { ShopAnalytics, ShopifyScriptsShop } from "@shopify/hydrogen";

export const SHOP_NAME = "Dr. Stoykov";

export const storefrontConfig = {
  storeDomain: "6kd1ae-88.myshopify.com",
  i18n: { country: "BG", language: "BG" },
} as const;

// The site's customers are in the EU, so tracking waits for consent. This shows the
// banner configured under Customer Privacy in the Shopify admin.
export const analyticsConsent = {
  mode: "default-banner",
  ...storefrontConfig.i18n,
} as const;

export function getStoreDomain(env: Pick<Env, "PUBLIC_STORE_DOMAIN">) {
  return env.PUBLIC_STORE_DOMAIN || storefrontConfig.storeDomain;
}

export type ShopIdentity = {
  scriptShop: ShopifyScriptsShop;
  analyticsShop: ShopAnalytics;
  shopifyAnalytics: boolean;
};

/** Shopify Analytics only loads for a linked storefront; otherwise events stay local. */
export function resolveShopIdentity(
  env: Pick<Env, "PUBLIC_STORE_DOMAIN" | "PUBLIC_STOREFRONT_ID">,
  shopId: string,
): ShopIdentity {
  const storefrontId = env.PUBLIC_STOREFRONT_ID ?? "";
  return {
    scriptShop: { shopId, storefrontId, myshopifyDomain: getStoreDomain(env) },
    analyticsShop: storefrontId ? { shopId, channel: "hydrogen", storefrontId } : { shopId, channel: "headless" },
    shopifyAnalytics: storefrontId !== "",
  };
}

const BUYER_IP_HEADERS = ["oxygen-buyer-ip", "cf-connecting-ip", "x-forwarded-for"] as const;

/** Shopify uses the buyer's IP for bot and abuse signals on private-token requests. */
export function getBuyerIp(headers: Pick<Headers, "get">) {
  for (const header of BUYER_IP_HEADERS) {
    const ip = headers.get(header)?.split(",")[0]?.trim();
    if (ip) return ip;
  }
  if (process.env.NODE_ENV !== "production") return "127.0.0.1";
  throw new Error(`${BUYER_IP_HEADERS.join(", ")} is required for private Storefront API clients`);
}
