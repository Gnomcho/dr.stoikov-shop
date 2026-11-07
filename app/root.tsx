import { handleShopifyRedirects, handleShopifyRoutes } from "@shopify/hydrogen";
import { ShopifyScripts } from "@shopify/hydrogen/react";
import type { ReactNode } from "react";
import {
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useNavigate,
  useNavigation,
  useRouteLoaderData,
} from "react-router";
import { CartAnalyticsTracker, PageViewedTracker } from "~/components/analytics-trackers";
import { CartDrawer } from "~/components/cart/cart-drawer";
import { CartDrawerProvider } from "~/components/cart/cart-drawer-context";
import { SiteFooter } from "~/components/layout/site-footer";
import { SiteHeader } from "~/components/layout/site-header";
import { CartProvider } from "~/lib/cart";
import { cartHandlers } from "~/lib/cart-handlers";
import { envContext } from "~/lib/env";
import { storeFile } from "~/lib/images";
import { pageTitle } from "~/lib/meta";
import { loadRootLayout } from "~/lib/root-layout";
import { routeTemplates } from "~/lib/route-templates";
import { analyticsConsent, resolveShopIdentity, storefrontConfig } from "~/lib/shop";
import { createRequestStorefrontClient, storefrontClientContext } from "~/lib/storefront";
import type { Route } from "./+types/root";
import faviconHref from "./assets/favicon.svg?url";
import cormorantHref from "./assets/fonts/cormorant-garamond.woff2?url";
import sofiaSansHref from "./assets/fonts/sofia-sans.woff2?url";
import appStylesHref from "./styles/globals.css?url";

// Every page sets text in both on first paint. The home page also preloads the italic its H1 uses.
const FONTS = [cormorantHref, sofiaSansHref];

export const links: Route.LinksFunction = () => [
  ...FONTS.map((href) => ({ rel: "preload", href, as: "font", type: "font/woff2", crossOrigin: "anonymous" as const })),
  { rel: "stylesheet", href: appStylesHref },
  { rel: "icon", href: faviconHref, type: "image/svg+xml" },
  { rel: "icon", href: storeFile("unnamed.jpg", 32), sizes: "32x32" },
];

export const middleware: Route.MiddlewareFunction[] = [
  async ({ context, request }, next) => {
    const env = context.get(envContext);
    const storefrontClient = createRequestStorefrontClient(request, env, context.cache, context.waitUntil);
    const { requestContext } = storefrontClient;

    // Hydrogen answers its own routes here: the cart API, /checkout and cart permalinks.
    const shopifyRoute = handleShopifyRoutes({
      request,
      requestContext,
      storefrontClient,
      routeTemplates,
      handlers: [cartHandlers],
    });
    if (shopifyRoute) return shopifyRoute;

    context.set(storefrontClientContext, storefrontClient);

    const response = await next();

    // Honours the URL redirects configured in the Shopify admin.
    if (response.status === 404) {
      const redirect = await handleShopifyRedirects({ request, storefrontClient, routeTemplates });
      if (redirect) return redirect;
    }

    requestContext.applyResponseHeaders(response.headers);
    return response;
  },
];

export async function loader({ context, request }: Route.LoaderArgs) {
  const env = context.get(envContext);
  const storefrontClient = context.get(storefrontClientContext);
  const [cartResult, layout] = await Promise.all([
    cartHandlers.get({ storefrontClient, request }),
    loadRootLayout(storefrontClient),
  ]);

  return {
    cartData: cartResult.data,
    shopIdentity: resolveShopIdentity(env, layout.shopId),
    currency: layout.currency,
  };
}

export function Layout({ children }: { children: ReactNode }) {
  const navigate = useNavigate();
  // Absent when the root loader failed (error page only).
  const rootData = useRouteLoaderData<typeof loader>("root");

  return (
    <html lang="bg">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#000000" />
        {rootData && (
          <ShopifyScripts
            i18n={{ ...storefrontConfig.i18n, currency: rootData.currency }}
            shop={rootData.shopIdentity.scriptShop}
            analytics={{ channel: rootData.shopIdentity.analyticsShop.channel }}
            shopifyAnalytics={rootData.shopIdentity.shopifyAnalytics}
            consent={analyticsConsent}
            navigate={navigate}
            routes={routeTemplates}
          />
        )}
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App({ loaderData }: Route.ComponentProps) {
  const { state } = useNavigation();

  return (
    <CartProvider initialData={loaderData.cartData}>
      <CartDrawerProvider>
        <PageViewedTracker />
        <CartAnalyticsTracker />
        <div className="flex min-h-svh flex-col">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-white focus:p-3 focus:text-black"
          >
            Преминаване към съдържанието
          </a>
          {state === "loading" && (
            <div aria-hidden className="fixed inset-x-0 top-0 z-50 h-0.5 animate-pulse bg-black" />
          )}
          <SiteHeader />
          <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
            <Outlet />
          </main>
          <SiteFooter />
        </div>
        <CartDrawer />
      </CartDrawerProvider>
    </CartProvider>
  );
}

/** Last resort for when the root loader itself fails, e.g. Shopify is unreachable. */
export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  console.error(error);
  return (
    <main className="px-5 py-15 text-center">
      <title>{pageTitle("Възникна грешка")}</title>
      <h1 className="mb-4 text-3xl uppercase">Възникна грешка</h1>
      <p className="text-muted-foreground">Моля, опитайте отново след малко.</p>
    </main>
  );
}
