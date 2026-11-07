import type { Route } from "./+types/robots";

export function loader({ request }: Route.LoaderArgs) {
  const origin = new URL(request.url).origin;
  const body = [
    "User-agent: *",
    // Carts, checkout and the cart API are per visitor and have nothing to index.
    "Disallow: /cart",
    "Disallow: /checkout",
    "Disallow: /api/",
    "Disallow: /buy-now",
    "",
    `Sitemap: ${origin}/sitemap.xml`,
    "",
  ].join("\n");

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=86400" },
  });
}
