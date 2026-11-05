import {
  type CacheInstance,
  createShopifyRequestContext,
  createStorefrontClient,
  type PublicStorefrontClient,
  type RequestScopedPrivateStorefrontClient,
} from "@shopify/hydrogen";
import { createContext } from "react-router";
import type { Env } from "~/lib/env";
import { getBuyerIp, getStoreDomain, storefrontConfig } from "~/lib/shop";

export type RequestStorefrontClient = RequestScopedPrivateStorefrontClient | PublicStorefrontClient;

/** Oxygen injects a private token. Without one (local dev) the client runs tokenless. */
export function createRequestStorefrontClient(
  request: Request,
  env: Env,
  cache: CacheInstance,
  waitUntil: ExecutionContext["waitUntil"],
): RequestStorefrontClient {
  const { i18n } = storefrontConfig;
  const storeDomain = getStoreDomain(env);
  const privateStorefrontToken = env.PRIVATE_STOREFRONT_API_TOKEN;

  if (!privateStorefrontToken) {
    return createStorefrontClient({
      type: "public",
      requestContext: createShopifyRequestContext({ request, i18n }),
      config: { storeDomain, cache, waitUntil },
    });
  }

  return createStorefrontClient({
    type: "private",
    requestContext: createShopifyRequestContext({
      request,
      i18n,
      buyerIp: getBuyerIp(request.headers),
    }),
    config: {
      storeDomain,
      privateStorefrontToken,
      storefrontId: env.PUBLIC_STOREFRONT_ID,
      cache,
      waitUntil,
    },
  });
}

export const storefrontClientContext = createContext<RequestStorefrontClient>();
