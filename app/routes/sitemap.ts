import { ARTICLES } from "~/lib/blog.server";
import { SCIENCE_PUBLISHED } from "~/lib/launch";
import { paths } from "~/lib/paths";
import { PROTOCOLS } from "~/lib/protocols";
import { latestShopifyArticles } from "~/lib/shopify-blog.server";
import { storefrontClientContext } from "~/lib/storefront";
import type { Route } from "./+types/sitemap";

// The policies the footer links to; Shopify serves their content.
const POLICIES = [paths.shipping, paths.returns, paths.privacy, paths.terms];

export async function loader({ request, context }: Route.LoaderArgs) {
  const origin = new URL(request.url).origin;
  const published = await latestShopifyArticles(context.get(storefrontClientContext));
  const entries: { path: string; lastmod?: string }[] = [
    { path: paths.home },
    { path: paths.catalog },
    ...PROTOCOLS.map(({ handle }) => ({ path: paths.product(handle) })),
    { path: paths.pregled },
    ...(SCIENCE_PUBLISHED ? [{ path: paths.nauka }] : []),
    { path: paths.blog, lastmod: ARTICLES[0]?.dateModified ?? ARTICLES[0]?.datePublished },
    { path: paths.editorial, lastmod: "2026-11-08" },
    ...ARTICLES.map(({ slug, datePublished, dateModified }) => ({
      path: paths.article(slug),
      lastmod: dateModified ?? datePublished,
    })),
    // From the Shopify admin; a repo article with the same slug is already listed.
    ...published
      .filter(({ handle }) => !ARTICLES.some(({ slug }) => slug === handle))
      .map(({ handle, publishedAt }) => ({ path: paths.article(handle), lastmod: publishedAt.slice(0, 10) })),
    ...POLICIES.map((path) => ({ path })),
  ];

  const urls = entries
    .map(({ path, lastmod }) => {
      const loc = new URL(path, origin).href;
      return `  <url><loc>${loc}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ""}</url>`;
    })
    .join("\n");

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=3600" } },
  );
}
